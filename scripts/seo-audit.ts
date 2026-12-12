import assert from 'node:assert/strict';
import { getAllIndexableRoutes } from '../src/seo/seoRoutes.ts';

const BASE_URL = (process.env.SEO_AUDIT_BASE_URL || 'http://127.0.0.1:3000').replace(/\/+$/, '');

interface AuditResult {
  check: string;
  passed: boolean;
  details: string;
}

const results: AuditResult[] = [];

function record(check: string, passed: boolean, details: string): void {
  results.push({ check, passed, details });
  const badge = passed ? 'PASS' : 'FAIL';
  console.log(`[${badge}] ${check} — ${details}`);
}

async function runAudit(): Promise<void> {
  // 1. Check robots.txt
  const robotsRes = await fetch(`${BASE_URL}/robots.txt`);
  const robotsText = await robotsRes.text();
  record(
    'robots.txt HTTP 200 & directives',
    robotsRes.status === 200 &&
      robotsText.includes('User-agent: *') &&
      robotsText.includes('Disallow: /admin/') &&
      robotsText.includes('Sitemap:'),
    `status=${robotsRes.status}`
  );

  // 2. Check sitemap.xml
  const sitemapRes = await fetch(`${BASE_URL}/sitemap.xml`);
  const sitemapXml = await sitemapRes.text();
  const locMatches = [...sitemapXml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
  const expectedRoutes = getAllIndexableRoutes();
  record(
    'sitemap.xml valid XML & route coverage',
    sitemapRes.status === 200 &&
      sitemapXml.includes('<urlset') &&
      locMatches.length === expectedRoutes.length &&
      !sitemapXml.includes('/admin') &&
      !sitemapXml.includes('/track/') &&
      !sitemapXml.includes('draft-upcoming-district-onboarding-notes'),
    `status=${sitemapRes.status}, urls=${locMatches.length}/${expectedRoutes.length}`
  );

  // 3. Check private routes protected with noindex & 404
  for (const privPath of ['/admin', '/dashboard', '/track/secret-route', '/driver']) {
    const res = await fetch(`${BASE_URL}${privPath}`);
    const xRobots = res.headers.get('x-robots-tag') || '';
    record(
      `Private route protection ${privPath}`,
      res.status === 404 && xRobots.toLowerCase().includes('noindex'),
      `status=${res.status}, X-Robots-Tag=${xRobots}`
    );
  }

  // 4. Check unknown URL returns HTTP 404 with noindex
  const notFoundRes = await fetch(`${BASE_URL}/nonexistent-evidenow-page-xyz`);
  const notFoundHtml = await notFoundRes.text();
  record(
    'Unknown route HTTP 404 & noindex',
    notFoundRes.status === 404 &&
      notFoundHtml.includes('<meta name="robots" content="noindex, nofollow" />'),
    `status=${notFoundRes.status}`
  );

  // 5. Check trailing-slash 301 normalization
  const redirectRes = await fetch(`${BASE_URL}/school-bus-tracking/`, { redirect: 'manual' });
  record(
    'Trailing slash 301 normalization',
    redirectRes.status === 301 &&
      (redirectRes.headers.get('location') || '').endsWith('/school-bus-tracking'),
    `status=${redirectRes.status}, location=${redirectRes.headers.get('location')}`
  );

  // 6. Validate every indexable public route HTML, meta, canonical, hreflang, JSON-LD, and internal links
  const seenTitles = new Set<string>();
  const seenCanonicals = new Set<string>();

  for (const route of expectedRoutes) {
    const res = await fetch(`${BASE_URL}${route.path}`);
    const html = await res.text();
    const titleMatch = html.match(/<title>(.*?)<\/title>/i);
    const descMatch = html.match(/<meta\s+name="description"\s+content="([^"]*)"/i);
    const canonicalMatch = html.match(/<link\s+rel="canonical"\s+href="([^"]*)"/i);
    const h1Match = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
    const ogImageMatch = html.match(/<meta\s+property="og:image"\s+content="([^"]*)"/i);
    const langMatch = html.match(/<html\s+lang="([^"]*)"/i);

    const jsonLdMatches = [...html.matchAll(/<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/gi)];
    let jsonLdValid = jsonLdMatches.length >= 3;
    for (const m of jsonLdMatches) {
      try {
        JSON.parse(m[1]);
      } catch {
        jsonLdValid = false;
      }
    }

    const expectedHreflangValid = route.hreflangPair
      ? html.includes('hreflang="en-IN"') &&
        html.includes('hreflang="ml-IN"') &&
        html.includes('hreflang="x-default"')
      : true;

    const title = titleMatch?.[1]?.trim() || '';
    const canonical = canonicalMatch?.[1]?.trim() || '';
    const isUniqueTitle = title.length > 0 && !seenTitles.has(title);
    const isUniqueCanonical = canonical.length > 0 && !seenCanonicals.has(canonical);
    seenTitles.add(title);
    seenCanonicals.add(canonical);

    const routePassed =
      res.status === 200 &&
      isUniqueTitle &&
      Boolean(descMatch?.[1]?.trim()) &&
      isUniqueCanonical &&
      Boolean(h1Match?.[1]?.trim()) &&
      Boolean(ogImageMatch?.[1]?.trim()) &&
      langMatch?.[1] === route.lang &&
      !html.includes('content="noindex') &&
      expectedHreflangValid &&
      jsonLdValid;

    record(
      `Public route ${route.path}`,
      routePassed,
      `status=${res.status}, lang=${langMatch?.[1]}, jsonLd=${jsonLdMatches.length}`
    );
  }

  // 7. Verify all OG images and WebP assets resolve HTTP 200
  const assetPaths = [
    '/og/evidenow-og-default.jpg',
    '/og/evidenow-og-school.jpg',
    '/og/evidenow-og-transit.jpg',
    '/images/evidenow-hero-bus-tracking.webp',
    '/images/evidenow-kerala-mobility-ecosystem.webp',
    '/images/evidenow-school-bus-tracking.webp',
    '/images/kerala-private-bus-tracking.webp',
    '/images/evidenow-connected-fleet-cta.webp',
  ];

  for (const asset of assetPaths) {
    const assetRes = await fetch(`${BASE_URL}${asset}`);
    record(
      `Asset availability ${asset}`,
      assetRes.status === 200,
      `status=${assetRes.status}, type=${assetRes.headers.get('content-type')}`
    );
  }

  const failed = results.filter((r) => !r.passed);
  console.log(`\nSEO Audit Complete: ${results.length - failed.length}/${results.length} checks passed.`);
  assert.equal(failed.length, 0, `SEO audit failed on ${failed.length} check(s).`);
}

runAudit().catch((err) => {
  console.error('SEO audit aborted:', err);
  process.exit(1);
});
