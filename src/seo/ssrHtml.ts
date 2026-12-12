import { getPublishedBlogPosts } from './blogPosts';
import type { SeoRouteMeta } from './seoRoutes';
import type { SiteConfig } from './siteConfig';
import { buildStructuredData } from './structuredData';

export function escapeHtml(input: string): string {
  return input
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function buildHeadTags(route: SeoRouteMeta | null, config: SiteConfig): string {
  if (!route) {
    return [
      '<title>Page Not Found | EvideNow</title>',
      '<meta name="description" content="The page you requested could not be found on EvideNow." />',
      '<meta name="robots" content="noindex, nofollow" />',
      `<meta property="og:title" content="Page Not Found | EvideNow" />`,
      `<meta property="og:site_name" content="${escapeHtml(config.business.brandName)}" />`,
    ].join('\n    ');
  }

  const canonicalUrl = `${config.siteUrl}${route.path === '/' ? '/' : route.path}`;
  const ogImageUrl = `${config.siteUrl}${route.ogImage}`;
  const robotsValue = config.allowIndexing
    ? 'index, follow, max-image-preview:large, max-snippet:-1'
    : 'noindex, nofollow';

  const tags: string[] = [
    `<title>${escapeHtml(route.title)}</title>`,
    `<meta name="description" content="${escapeHtml(route.description)}" />`,
    `<meta name="robots" content="${robotsValue}" />`,
    `<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`,
  ];

  if (route.hreflangPair) {
    const enUrl = `${config.siteUrl}${route.hreflangPair.enPath === '/' ? '/' : route.hreflangPair.enPath}`;
    const mlUrl = `${config.siteUrl}${route.hreflangPair.mlPath}`;
    tags.push(`<link rel="alternate" hreflang="en-IN" href="${escapeHtml(enUrl)}" />`);
    tags.push(`<link rel="alternate" hreflang="ml-IN" href="${escapeHtml(mlUrl)}" />`);
    tags.push(`<link rel="alternate" hreflang="x-default" href="${escapeHtml(enUrl)}" />`);
  }

  if (config.googleSiteVerification) {
    tags.push(
      `<meta name="google-site-verification" content="${escapeHtml(config.googleSiteVerification)}" />`
    );
  }
  if (config.bingSiteVerification) {
    tags.push(`<meta name="msvalidate.01" content="${escapeHtml(config.bingSiteVerification)}" />`);
  }

  tags.push(`<meta property="og:type" content="${route.ogType}" />`);
  tags.push(`<meta property="og:site_name" content="${escapeHtml(config.business.brandName)}" />`);
  tags.push(`<meta property="og:locale" content="${route.lang === 'ml-IN' ? 'ml_IN' : 'en_IN'}" />`);
  tags.push(`<meta property="og:title" content="${escapeHtml(route.title)}" />`);
  tags.push(`<meta property="og:description" content="${escapeHtml(route.description)}" />`);
  tags.push(`<meta property="og:url" content="${escapeHtml(canonicalUrl)}" />`);
  tags.push(`<meta property="og:image" content="${escapeHtml(ogImageUrl)}" />`);
  tags.push(`<meta property="og:image:width" content="1200" />`);
  tags.push(`<meta property="og:image:height" content="630" />`);
  tags.push(`<meta name="twitter:card" content="summary_large_image" />`);
  tags.push(`<meta name="twitter:title" content="${escapeHtml(route.title)}" />`);
  tags.push(`<meta name="twitter:description" content="${escapeHtml(route.description)}" />`);
  tags.push(`<meta name="twitter:image" content="${escapeHtml(ogImageUrl)}" />`);

  if (config.gaMeasurementId) {
    const gaId = escapeHtml(config.gaMeasurementId);
    tags.push(`<script async src="https://www.googletagmanager.com/gtag/js?id=${gaId}"></script>`);
    tags.push(
      `<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.__evidenowGaId="${gaId}";if(localStorage.getItem("evidenow_analytics_consent")!=="denied"){gtag("js",new Date());gtag("config","${gaId}",{anonymize_ip:true});}</script>`
    );
  }

  const schemas = buildStructuredData(route, config);
  for (const schema of schemas) {
    const json = JSON.stringify(schema).replace(/</g, '\\u003c');
    tags.push(`<script type="application/ld+json">${json}</script>`);
  }

  return tags.join('\n    ');
}

function buildSsrBodyHtml(route: SeoRouteMeta | null, config: SiteConfig): string {
  const navHtml = `
    <header>
      <nav aria-label="Primary navigation">
        <a href="/">EvideNow.</a>
        <a href="/school-bus-tracking">EvideNow School</a>
        <a href="/private-bus-tracking">EvideNow Transit</a>
        <a href="/about">About</a>
        <a href="/blog">Blog</a>
        <a href="/contact">Contact</a>
        <a href="/ml">മലയാളം</a>
      </nav>
    </header>
  `;

  const footerHtml = `
    <footer>
      <p>${escapeHtml(config.business.brandName)} — ${escapeHtml(config.business.tagline)}</p>
      <p>A product by ${escapeHtml(config.business.legalName)} · ${escapeHtml(config.business.location)}</p>
      <nav aria-label="Footer links">
        <a href="/school-bus-tracking">School Bus Tracking</a>
        <a href="/school-transport-management">School Transport Management</a>
        <a href="/school-bus-tracking-for-parents">For Parents</a>
        <a href="/private-bus-tracking">Private Bus Tracking</a>
        <a href="/bus-fleet-management">Bus Fleet Management</a>
        <a href="/passengers">Passengers</a>
        <a href="/locations/kochi">Kochi</a>
        <a href="/locations/thrissur">Thrissur</a>
        <a href="/locations/kozhikode">Kozhikode</a>
        <a href="/privacy">Privacy Policy</a>
        <a href="/terms">Terms of Service</a>
      </nav>
    </footer>
  `;

  if (!route) {
    return `${navHtml}<main><h1>Page Not Found</h1><p>The requested EvideNow page does not exist. Explore our school and private bus tracking solutions in Kerala.</p><p><a href="/">Return to EvideNow Homepage</a></p></main>${footerHtml}`;
  }

  const breadcrumbHtml =
    route.breadcrumbs.length > 1
      ? `<nav aria-label="Breadcrumb"><ol>${route.breadcrumbs
          .map((b) => `<li><a href="${escapeHtml(b.path)}">${escapeHtml(b.name)}</a></li>`)
          .join('')}</ol></nav>`
      : '';

  const paragraphsHtml = route.summaryParagraphs
    .map((text) => `<p>${escapeHtml(text)}</p>`)
    .join('\n');

  const internalLinksHtml =
    route.internalLinks.length > 0
      ? `<ul>${route.internalLinks
          .map((link) => `<li><a href="${escapeHtml(link.href)}">${escapeHtml(link.label)}</a></li>`)
          .join('')}</ul>`
      : '';

  const blogListHtml =
    route.id === 'blog'
      ? `<section><h2>Published Articles</h2><ul>${getPublishedBlogPosts()
          .map(
            (post) =>
              `<li><a href="/blog/${escapeHtml(post.slug)}">${escapeHtml(post.title)}</a> — ${escapeHtml(post.summary)}</li>`
          )
          .join('')}</ul></section>`
      : '';

  const homeHeadingsHtml =
    route.id === 'home'
      ? `
        <section>
          <h2>Smarter School Bus Tracking for Parents and Schools</h2>
          <p>EvideNow School gives parents live school bus locations, estimated arrivals, browser tracking links, and WhatsApp trip alerts while giving school teams one fleet management dashboard.</p>
        </section>
        <section>
          <h2>Live Private Bus Tracking for Everyday Travel</h2>
          <p>EvideNow Transit helps Kerala commuters find participating private buses, review scheduled stops, and track live journeys while helping bus operators organize vehicles, schedules, and drivers.</p>
        </section>
      `
      : '';

  return `${navHtml}<main>${breadcrumbHtml}<h1>${escapeHtml(route.h1)}</h1>${paragraphsHtml}${homeHeadingsHtml}${blogListHtml}<section><h2>Explore Related Pages</h2>${internalLinksHtml}</section></main>${footerHtml}`;
}

export function injectSeoIntoTemplate(
  baseTemplate: string,
  route: SeoRouteMeta | null,
  config: SiteConfig
): string {
  const htmlLang = route?.lang ?? 'en-IN';
  const headTags = buildHeadTags(route, config);
  const ssrBody = buildSsrBodyHtml(route, config);

  let html = baseTemplate.replace(/<html\s+lang="[^"]*"/i, `<html lang="${htmlLang}"`);

  // Strip default static SEO tags so route-specific head tags are authoritative without duplicates
  html = html
    .replace(/<title>[\s\S]*?<\/title>/i, '')
    .replace(/<meta\s+name="description"[\s\S]*?\/>/i, '')
    .replace(/<meta\s+property="og:title"[\s\S]*?\/>/gi, '')
    .replace(/<meta\s+property="og:description"[\s\S]*?\/>/gi, '')
    .replace(/<meta\s+property="og:type"[\s\S]*?\/>/gi, '')
    .replace(/<meta\s+property="og:image"[\s\S]*?\/>/gi, '')
    .replace(/<meta\s+name="twitter:card"[\s\S]*?\/>/gi, '');

  html = html.replace('</head>', `    ${headTags}\n  </head>`);
  html = html.replace('<div id="root"></div>', `<div id="root">${ssrBody}</div>`);

  return html;
}
