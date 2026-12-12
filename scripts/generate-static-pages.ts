/**
 * Post-build script: generates a pre-rendered index.html per SEO route in dist/.
 * Injects correct title, meta, OG, canonical, hreflang, and structured data
 * so GitHub Pages serves unique meta tags for every URL without a Node server.
 */
import 'dotenv/config';
import fs from 'node:fs/promises';
import path from 'node:path';
import { getAllIndexableRoutes } from '../src/seo/seoRoutes.ts';
import { getSiteConfig } from '../src/seo/siteConfig.ts';
import { injectSeoIntoTemplate } from '../src/seo/ssrHtml.ts';

const DIST = path.resolve(process.cwd(), 'dist');
const SITE_URL = process.env.VITE_SITE_URL || 'https://akshaylinson.github.io/busappwebpage';

async function run() {
  const baseTemplate = await fs.readFile(path.join(DIST, 'index.html'), 'utf8');
  const config = getSiteConfig(SITE_URL);
  const routes = getAllIndexableRoutes();

  for (const route of routes) {
    const html = injectSeoIntoTemplate(baseTemplate, route, config);
    const routePath = route.path === '/' ? '' : route.path;
    const outDir = path.join(DIST, routePath);
    await fs.mkdir(outDir, { recursive: true });
    await fs.writeFile(path.join(outDir, 'index.html'), html, 'utf8');
    console.log(`  ✓ ${route.path}`);
  }

  // 404 page for unknown routes
  const notFoundHtml = injectSeoIntoTemplate(baseTemplate, null, config);
  await fs.writeFile(path.join(DIST, '404.html'), notFoundHtml, 'utf8');
  console.log('  ✓ 404.html');

  console.log(`\nGenerated ${routes.length} static pages + 404.html`);
}

run().catch((err) => {
  console.error('Static page generation failed:', err);
  process.exit(1);
});
