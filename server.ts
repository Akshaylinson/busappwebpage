import 'dotenv/config';
import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import express, { type Request, type Response } from 'express';
import { createServer as createViteServer } from 'vite';
import {
  sanitizeEnquiryRecord,
  validateEnquiryInput,
  type EnquiryFormInput,
  type SanitizedEnquiryRecord,
} from './src/lib/enquiryValidation.ts';
import { getSiteConfig } from './src/seo/siteConfig.ts';
import {
  getAllIndexableRoutes,
  isPrivateOrExcludedPath,
  resolveSeoRoute,
} from './src/seo/seoRoutes.ts';
import { escapeHtml, injectSeoIntoTemplate } from './src/seo/ssrHtml.ts';

const PORT = 3000;
const DATA_DIR = path.resolve(process.cwd(), 'data');
const ENQUIRIES_FILE = path.resolve(DATA_DIR, 'enquiries.json');

// Sliding window rate limiter per IP (max 8 requests per 10 minutes)
const RATE_WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS_PER_WINDOW = 8;
const rateBuckets = new Map<string, number[]>();

function isRateLimited(ip: string, now: number): boolean {
  const existing = rateBuckets.get(ip) ?? [];
  const recent = existing.filter((ts) => now - ts < RATE_WINDOW_MS);
  if (recent.length >= MAX_REQUESTS_PER_WINDOW) {
    rateBuckets.set(ip, recent);
    return true;
  }
  recent.push(now);
  rateBuckets.set(ip, recent);
  return false;
}

let writeQueue: Promise<void> = Promise.resolve();

async function persistEnquiry(record: SanitizedEnquiryRecord): Promise<void> {
  if (!ENQUIRIES_FILE.startsWith(DATA_DIR + path.sep)) {
    throw new Error('Invalid storage path configuration.');
  }

  writeQueue = writeQueue.then(async () => {
    await fs.mkdir(DATA_DIR, { recursive: true });
    let list: SanitizedEnquiryRecord[] = [];
    try {
      const existing = await fs.readFile(ENQUIRIES_FILE, 'utf8');
      const parsed = JSON.parse(existing);
      if (Array.isArray(parsed)) {
        list = parsed;
      }
    } catch {
      list = [];
    }
    list.push(record);
    await fs.writeFile(ENQUIRIES_FILE, JSON.stringify(list, null, 2), 'utf8');
  });

  await writeQueue;
}

function getRequestOrigin(req: Request): string {
  const protoHeader = req.headers['x-forwarded-proto'];
  const proto =
    typeof protoHeader === 'string' && protoHeader.length > 0
      ? protoHeader.split(',')[0].trim()
      : req.protocol || 'http';
  const host = req.get('host') || `localhost:${PORT}`;
  return `${proto}://${host}`;
}

function isStaticAssetRequest(reqPath: string): boolean {
  if (
    reqPath.startsWith('/src/') ||
    reqPath.startsWith('/@') ||
    reqPath.startsWith('/node_modules/') ||
    reqPath.startsWith('/assets/') ||
    reqPath.startsWith('/images/') ||
    reqPath.startsWith('/og/')
  ) {
    return true;
  }
  return /\.(js|mjs|css|map|json|webp|jpg|jpeg|png|svg|ico|woff|woff2|ttf|txt|xml)$/i.test(
    reqPath
  );
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.disable('x-powered-by');
  app.use(express.json({ limit: '32kb' }));

  app.use('/api', (_req, res, next) => {
    res.setHeader('X-Robots-Tag', 'noindex, nofollow');
    next();
  });

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
  });

  app.post('/api/enquiries', async (req, res) => {
    const clientIp = req.ip || 'unknown';
    const now = Date.now();

    if (isRateLimited(clientIp, now)) {
      res.status(429).json({
        ok: false,
        message: 'Too many enquiries submitted recently. Please wait a few minutes before trying again.',
      });
      return;
    }

    const body = (req.body && typeof req.body === 'object' ? req.body : {}) as Partial<EnquiryFormInput>;
    const normalizedInput: EnquiryFormInput = {
      fullName: typeof body.fullName === 'string' ? body.fullName : '',
      organizationName: typeof body.organizationName === 'string' ? body.organizationName : '',
      phoneNumber: typeof body.phoneNumber === 'string' ? body.phoneNumber : '',
      email: typeof body.email === 'string' ? body.email : '',
      interestedIn: typeof body.interestedIn === 'string' ? body.interestedIn : '',
      busCount: typeof body.busCount === 'string' ? body.busCount : '',
      district: typeof body.district === 'string' ? body.district : '',
      message: typeof body.message === 'string' ? body.message : '',
      privacyConsent: body.privacyConsent === true,
      website: typeof body.website === 'string' ? body.website : '',
      formLoadedAt: typeof body.formLoadedAt === 'number' ? body.formLoadedAt : undefined,
    };

    const validation = validateEnquiryInput(normalizedInput, { nowMs: now, minFillTimeMs: 800 });

    if (validation.isSpam) {
      res.status(400).json({
        ok: false,
        message: 'Unable to verify your submission. Please complete the form naturally and try again.',
      });
      return;
    }

    if (!validation.valid) {
      res.status(422).json({
        ok: false,
        message: 'Please review the highlighted fields.',
        errors: validation.errors,
      });
      return;
    }

    const referenceId = `EVN-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
    const createdAt = new Date().toISOString();
    const record = sanitizeEnquiryRecord(normalizedInput, referenceId, createdAt);

    try {
      await persistEnquiry(record);
      res.status(201).json({
        ok: true,
        referenceId: record.id,
        interestedIn: record.interestedIn,
        submittedAt: record.createdAt,
        message: 'Your enquiry has been received. Our team will reach out shortly.',
      });
    } catch {
      res.status(500).json({
        ok: false,
        message: 'We could not save your enquiry right now. Please try again shortly.',
      });
    }
  });

  // Robots.txt (production & staging aware)
  app.get('/robots.txt', (req, res) => {
    const config = getSiteConfig(getRequestOrigin(req));
    res.type('text/plain; charset=utf-8');
    res.setHeader('Cache-Control', 'public, max-age=3600');

    if (!config.allowIndexing) {
      res.send(['User-agent: *', 'Disallow: /', ''].join('\n'));
      return;
    }

    res.send(
      [
        'User-agent: *',
        'Allow: /',
        'Disallow: /api/',
        'Disallow: /admin/',
        'Disallow: /dashboard/',
        'Disallow: /track/',
        'Disallow: /driver/',
        '',
        `Sitemap: ${config.siteUrl}/sitemap.xml`,
        '',
      ].join('\n')
    );
  });

  // Dynamic XML Sitemap (indexable canonical URLs only)
  app.get('/sitemap.xml', (req, res) => {
    const config = getSiteConfig(getRequestOrigin(req));
    const routes = getAllIndexableRoutes();

    const urlEntries = routes
      .map((route) => {
        const loc = `${config.siteUrl}${route.path === '/' ? '/' : route.path}`;
        const alternates = route.hreflangPair
          ? [
              `    <xhtml:link rel="alternate" hreflang="en-IN" href="${escapeHtml(
                `${config.siteUrl}${route.hreflangPair.enPath === '/' ? '/' : route.hreflangPair.enPath}`
              )}" />`,
              `    <xhtml:link rel="alternate" hreflang="ml-IN" href="${escapeHtml(
                `${config.siteUrl}${route.hreflangPair.mlPath}`
              )}" />`,
              `    <xhtml:link rel="alternate" hreflang="x-default" href="${escapeHtml(
                `${config.siteUrl}${route.hreflangPair.enPath === '/' ? '/' : route.hreflangPair.enPath}`
              )}" />`,
            ].join('\n')
          : '';

        return [
          '  <url>',
          `    <loc>${escapeHtml(loc)}</loc>`,
          `    <lastmod>${route.lastmod}</lastmod>`,
          `    <changefreq>${route.changefreq}</changefreq>`,
          `    <priority>${route.priority}</priority>`,
          alternates,
          '  </url>',
        ]
          .filter(Boolean)
          .join('\n');
      })
      .join('\n');

    const xml = [
      '<?xml version="1.0" encoding="UTF-8"?>',
      '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
      urlEntries,
      '</urlset>',
      '',
    ].join('\n');

    res.type('application/xml; charset=utf-8');
    res.setHeader('Cache-Control', 'public, max-age=3600');
    res.send(xml);
  });

  // Supplementary llms.txt documentation endpoint (truthful summary, optional experiment)
  app.get('/llms.txt', (req, res) => {
    const config = getSiteConfig(getRequestOrigin(req));
    res.type('text/plain; charset=utf-8');
    res.setHeader('Cache-Control', 'public, max-age=3600');
    res.send(
      [
        `# ${config.business.brandName} — ${config.business.tagline}`,
        '',
        `> Built by ${config.business.legalName} (${config.business.location}) for Kerala's school transportation and private stage-carriage bus sectors.`,
        '',
        '## Verticals',
        `- EvideNow School (${config.siteUrl}/school-bus-tracking): School bus live tracking via WhatsApp and mobile browser links for parents, paired with a centralized school fleet management dashboard.`,
        `- EvideNow Transit (${config.siteUrl}/private-bus-tracking): Live route and stop tracking for passengers across participating private buses in Kerala, paired with fleet scheduling and driver dispatch tools.`,
        '',
        '## Languages',
        `- English (${config.siteUrl}/)`,
        `- Malayalam (${config.siteUrl}/ml)`,
        '',
        '## Public Guides & Contact',
        `- Mobility Guides: ${config.siteUrl}/blog`,
        `- Contact & Demos: ${config.siteUrl}/contact (${config.business.email})`,
        '',
      ].join('\n')
    );
  });

  // Explicit protection for private application/tracking routes (no data exposure + strict noindex)
  app.use((req, res, next) => {
    if (isPrivateOrExcludedPath(req.path) && !req.path.startsWith('/api')) {
      res.status(404);
      res.setHeader('X-Robots-Tag', 'noindex, nofollow');
      res.setHeader('Cache-Control', 'no-store');
      res.type('text/plain; charset=utf-8').send('Not Found');
      return;
    }
    next();
  });

  // Consistent trailing-slash normalization (301 redirect for non-root paths ending with /)
  app.use((req, res, next) => {
    if (
      (req.method === 'GET' || req.method === 'HEAD') &&
      req.path.length > 1 &&
      req.path.endsWith('/') &&
      !isStaticAssetRequest(req.path)
    ) {
      const cleanPath = req.path.replace(/\/+$/, '') || '/';
      const queryIdx = req.originalUrl.indexOf('?');
      const queryPart = queryIdx >= 0 ? req.originalUrl.slice(queryIdx) : '';
      res.redirect(301, `${cleanPath}${queryPart}`);
      return;
    }
    next();
  });

  const isProd = process.env.NODE_ENV === 'production';

  if (!isProd) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'custom',
    });

    app.use(vite.middlewares);

    app.use(async (req: Request, res: Response, next) => {
      if ((req.method !== 'GET' && req.method !== 'HEAD') || isStaticAssetRequest(req.path)) {
        next();
        return;
      }

      try {
        const rawTemplate = await fs.readFile(path.resolve(process.cwd(), 'index.html'), 'utf8');
        const transformed = await vite.transformIndexHtml(req.originalUrl, rawTemplate);
        const config = getSiteConfig(getRequestOrigin(req));
        const route = resolveSeoRoute(req.path);
        const finalHtml = injectSeoIntoTemplate(transformed, route, config);

        if (!route) {
          res.status(404);
          res.setHeader('X-Robots-Tag', 'noindex, nofollow');
        } else if (!config.allowIndexing) {
          res.setHeader('X-Robots-Tag', 'noindex, nofollow');
        } else {
          res.setHeader('X-Robots-Tag', 'index, follow');
        }

        res.type('text/html; charset=utf-8').send(finalHtml);
      } catch (err) {
        vite.ssrFixStacktrace(err as Error);
        next(err);
      }
    });
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    const cachedTemplate = await fs.readFile(path.resolve(distDir, 'index.html'), 'utf8');

    app.use(
      express.static(distDir, {
        index: false,
        maxAge: '7d',
      })
    );

    app.use((req: Request, res: Response, next) => {
      if (req.method !== 'GET' && req.method !== 'HEAD') {
        next();
        return;
      }
      const config = getSiteConfig(getRequestOrigin(req));
      const route = resolveSeoRoute(req.path);
      const finalHtml = injectSeoIntoTemplate(cachedTemplate, route, config);

      if (!route) {
        res.status(404);
        res.setHeader('X-Robots-Tag', 'noindex, nofollow');
      } else if (!config.allowIndexing) {
        res.setHeader('X-Robots-Tag', 'noindex, nofollow');
      } else {
        res.setHeader('X-Robots-Tag', 'index, follow');
      }

      res.type('text/html; charset=utf-8').send(finalHtml);
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`EvideNow server listening on port ${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
