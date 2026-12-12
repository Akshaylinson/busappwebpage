# EvideNow — Post-SEO Verification & Implementation Report (`SEO_AUDIT_AFTER.md`)

**Brand:** EvideNow (`EvideNow.`) — A product by Codeless Technologies  
**Primary Market:** Kerala, India  
**Languages:** English (`en-IN`), Malayalam (`ml-IN`)  
**Verification Date:** December 2026  

---

## 1. Before vs. After Architecture Summary

| Dimension | Before SEO | After SEO (Observed & Verified) |
|---|---|---|
| **Indexable Public Routes** | `1` URL (`/`, section anchors only) | **`23` indexable canonical routes** (`18` core/vertical/regional/legal/Malayalam routes + `5` published `/blog/:slug` articles), with `1` draft article (`status: 'draft'`) excluded from index & sitemap |
| **Pre-JS Crawlable HTML** | Empty `<div id="root"></div>` in static `index.html` | **Server-injected semantic HTML (`ssrHtml.ts`)** on both dev & production responses: `<header>`, `<main><h1>...</h1>...</main>`, `<footer>`, internal links, and breadcrumb hierarchy |
| **Canonical & Duplicate URLs** | None; trailing slashes & case variants served duplicate HTML | Self-referencing `<link rel="canonical">` on all `23` routes + Express `301` trailing-slash normalization (`/school-bus-tracking/` -> `/school-bus-tracking`) |
| **Multilingual / `hreflang`** | Hardcoded `<html lang="en">` with client-only toggle | Dynamic `<html lang="en-IN">` / `<html lang="ml-IN">` + reciprocal `hreflang="en-IN"`, `hreflang="ml-IN"`, and `hreflang="x-default"` pairs across `/`, `/school-bus-tracking`, `/private-bus-tracking`, `/ml`, `/ml/school-bus-tracking`, `/ml/private-bus-tracking` |
| **Structured Data (JSON-LD)** | `0` schemas | Validated JSON-LD scripts injected per route (`Organization`, `WebSite`, `WebPage`, `BreadcrumbList`, `Service`, `SoftwareApplication`, `FAQPage`, `BlogPosting`), with zero fabricated `AggregateRating` or `Offer` prices |
| **Sitemaps, Robots & AI Discovery** | Missing (Express catch-all returned `200 text/html`) | Dynamic `GET /robots.txt` (`Allow: /`, private `Disallow` rules, `Sitemap:`), dynamic `GET /sitemap.xml` (`23` canonical URLs with `xhtml:link` alternates), and `GET /llms.txt` |
| **404 & Private Route Protection** | Unknown/internal paths returned `200 OK` soft-404 | Unknown routes return HTTP **`404` + `noindex, nofollow`**; private/operational prefixes (`/admin`, `/dashboard`, `/track`, `/driver`, `/api`) enforce **`X-Robots-Tag: noindex, nofollow`** |
| **Hero & Visual Asset Payload** | `5` opaque JPEGs (`2.8 MB` total in `src/assets/images/`) | `5` descriptive WebP images in `public/images/` (`263 KB` total across `dist/images/`, ~`90.6%` reduction) with `width`/`height`, `fetchPriority="high"` on hero, `loading="lazy"` below the fold |
| **Open Graph Social Cards** | Single `1376x768` CTA JPEG | `3` custom `1200x630` branded Open Graph JPEGs in `public/og/` (`207 KB` total: `evidenow-og-default.jpg`, `evidenow-og-school.jpg`, `evidenow-og-transit.jpg`) |
| **Analytics & Verification** | None | Consent-aware GA4 wrapper (`src/lib/analytics.ts`, `localStorage` toggle, PII stripping, `13` mobility funnel events) + conditional `GOOGLE_SITE_VERIFICATION`, `BING_SITE_VERIFICATION`, and `GA_MEASUREMENT_ID` plumbing |
| **Documentation Suite** | None | `12` operational & strategic SEO guides in `/docs/seo/` |

---

## 2. Implemented Files Inventory

### Core SEO & Runtime Modules
- `server.ts` — Added `robots.txt`, `sitemap.xml`, `llms.txt`, `301` trailing-slash normalization, `404` + `X-Robots-Tag: noindex, nofollow` enforcement on private/unknown paths, and Express-compatible SSR HTML/meta injection in dev & production.
- `src/seo/siteConfig.ts` — Environment-driven config (`SITE_URL`, `APP_URL`, `ALLOW_INDEXING`, `GOOGLE_SITE_VERIFICATION`, `BING_SITE_VERIFICATION`, `GA_MEASUREMENT_ID`, official social/app link hooks).
- `src/seo/seoRoutes.ts` — Canonical route registry (`23` indexable routes), reciprocal `hreflang` map, `normalizePathname`, `isPrivateOrExcludedPath`, and documented `FUTURE_ROUTE_URL_PATTERNS`.
- `src/seo/blogPosts.ts` — `5` published Kerala school & private bus mobility guides + `1` non-indexed `'draft'` template.
- `src/seo/structuredData.ts` — Schema.org JSON-LD builder (`Organization`, `WebSite`, `WebPage`, `BreadcrumbList`, `Service`, `SoftwareApplication`, `FAQPage`, `BlogPosting`).
- `src/seo/ssrHtml.ts` — Per-route `<head>` tag injection (`lang`, `title`, `description`, `robots`, `canonical`, `hreflang`, `og:*`, `twitter:*`, conditional verification tags, conditional gtag loader, JSON-LD) and `#root` semantic HTML snapshot renderer.
- `src/seo/seoRoutes.test.ts` — Unit tests for route normalization, exclusion rules, `hreflang` reciprocity, JSON-LD truthfulness, and SSR rendering.

### Frontend Routing, Pages, Components & Analytics
- `src/App.tsx`, `src/lib/navigation.ts`, `src/lib/analytics.ts`, `src/data/landingContent.ts`
- `src/pages/SchoolPages.tsx`, `src/pages/TransitPages.tsx`, `src/pages/MalayalamPages.tsx`, `src/pages/BlogPages.tsx`, `src/pages/InfoAndLocationPages.tsx`
- `src/components/Navbar.tsx`, `src/components/Breadcrumbs.tsx`, `src/components/HeroSection.tsx`, `src/components/AboutSection.tsx`, `src/components/SolutionsSection.tsx`, `src/components/SchoolSection.tsx`, `src/components/TransitSection.tsx`, `src/components/PlatformShowcaseSection.tsx`, `src/components/MainCtaSection.tsx`, `src/components/ContactSection.tsx`, `src/components/Footer.tsx`

### Assets, Scripts, Environment & Documentation
- `public/images/*.webp` (`5` descriptive WebP files: `263 KB` total)
- `public/og/*.jpg` (`3` `1200x630` Open Graph JPEGs: `207 KB` total)
- `scripts/seo-audit.ts` + `package.json` (`"seo:audit": "tsx scripts/seo-audit.ts"`)
- `.env.example` (documented `SITE_URL`, `ALLOW_INDEXING`, `GOOGLE_SITE_VERIFICATION`, `BING_SITE_VERIFICATION`, `GA_MEASUREMENT_ID`, `VITE_GA_MEASUREMENT_ID`, official app/social env vars)
- `docs/seo/*.md` (`12` documents including `SEO_AUDIT_BEFORE.md` and `SEO_AUDIT_AFTER.md`)

---

## 3. Observed Test, Audit, Browser & Build Verification Results

1. **Unit Tests (`npx --yes tsx --test src/lib/enquiryValidation.test.ts src/seo/seoRoutes.test.ts`):**
   - **11 / 11 passed** (`5` enquiry validation & spam checks + `6` SEO route, `hreflang`, JSON-LD, and SSR checks).
2. **TypeScript Build & ESLint (`compile_applet` + `lint_applet` + `npm run build`):**
   - `vite build` succeeded cleanly in `639ms` (`2092` modules transformed, `dist/index.html` `2.06 kB`, `dist/assets/index-B_g_fncA.css` `37.18 kB`, `dist/assets/index-DKHV-Hl7.js` `847.50 kB` / `223.91 kB` gzip).
   - Verified `dist/images/` contains all `5` WebP files totaling `263K` and `dist/og/` contains all `3` OG JPEG cards totaling `207K`.
   - `lint_applet` returned zero errors.
3. **Automated Live HTTP SEO Audit (`npm run seo:audit` against `http://127.0.0.1:3000`):**
   - **39 / 39 checks passed**: verified `200 OK`, unique `<title>`, meta description, canonical, reciprocal `hreflang`, valid `<html lang>`, single `<h1>`, and valid JSON-LD across `/`, `/school-bus-tracking`, `/school-transport-management`, `/school-bus-tracking-for-parents`, `/private-bus-tracking`, `/bus-fleet-management`, `/passengers`, `/about`, `/contact`, `/blog`, `/locations/kochi`, `/locations/thrissur`, `/locations/kozhikode`, `/privacy`, `/terms`, `/ml`, `/ml/school-bus-tracking`, `/ml/private-bus-tracking`, and `/blog/how-school-bus-tracking-works-for-parents`.
   - Verified `/robots.txt` (`200 text/plain`), `/sitemap.xml` (`200 application/xml`, `23` canonical `<loc>` entries + `xhtml:link` alternates, draft excluded), `/llms.txt` (`200 text/plain`), `/og/evidenow-og-default.jpg` (`200 image/jpeg`), `301` redirect on trailing slash `/school-bus-tracking/`, and `404` + `noindex, nofollow` on `/nonexistent-seo-check` and `/admin`.
4. **Headless Chromium Verification (`playwright-cli`):**
   - **Desktop (`1440x900`)**: Verified `/`, `/school-bus-tracking`, `/private-bus-tracking`, `/ml` (`lang="ml-IN"`), and `/blog/how-school-bus-tracking-works-for-parents` with `0` console errors, `overflowX: false`, all `<img>` assets loaded cleanly (`naturalWidth > 0` across eager hero and lazy-loaded below-the-fold sections), and visual screenshots inspected.
   - **Interactive Enquiry Flow (`/contact`)**: Submitted a live test enquiry through the UI (`POST /api/enquiries`), confirmed inline status confirmation (`Enquiry submitted`, reference ID `EVN-7A8066`).
   - **Mobile (`390x844`)**: Verified `/` and `/school-bus-tracking` (`scrollWidth: 390`, `innerWidth: 390`, `overflowX: false`), tested mobile navigation drawer open state, and visually inspected mobile screenshots.

---

## 4. Remaining Configuration & Manual Actions (Requires Production Credentials/Access)

These external items cannot be synthesized without production domain and property ownership:

1. **Set Production Environment Variables:**
   - `SITE_URL=https://evidenow.in` (or your final canonical production origin)
   - `ALLOW_INDEXING=true` on production (`false` on staging/preview domains)
   - `GOOGLE_SITE_VERIFICATION` and `BING_SITE_VERIFICATION` meta verification tokens
   - `GA_MEASUREMENT_ID` (and `VITE_GA_MEASUREMENT_ID`) with a live `G-...` GA4 stream ID
   - `INSTAGRAM_URL`, `LINKEDIN_URL`, `YOUTUBE_URL`, `PLAY_STORE_URL`, `APP_STORE_URL` once published
2. **Search Engine & Webmaster Submission (See `SEARCH_CONSOLE_SETUP.md` & `SEO_DEPLOYMENT_CHECKLIST.md`):**
   - Verify the canonical domain in **Google Search Console** and submit `https://evidenow.in/sitemap.xml`.
   - Verify and submit the sitemap in **Bing Webmaster Tools**.
   - Request indexing for `/`, `/school-bus-tracking`, `/private-bus-tracking`, `/ml`, `/ml/school-bus-tracking`, `/ml/private-bus-tracking`, and `/locations/kochi`.
3. **Analytics, Local & Off-Page Setup (See `ANALYTICS_SETUP.md`, `LOCAL_SEO_STRATEGY.md`, `BACKLINK_STRATEGY.md`):**
   - Mark lead events (`school_enquiry_submit`, `transit_operator_enquiry_submit`, `contact_form_submit`) as Key Events in GA4 and filter internal office traffic.
   - Claim/verify **Google Business Profile** in Kochi (if operating a public office/consultation address) and configure official Codeless Technologies / EvideNow social profiles.
