# EvideNow — Pre-SEO Technical & Content Audit (`SEO_AUDIT_BEFORE.md`)

**Brand:** EvideNow (`EvideNow.`) — A product by Codeless Technologies  
**Primary Market:** Kerala, India  
**Languages:** English (`en-IN`), Malayalam (`ml-IN`)  
**Audit Date:** December 2026  

---

## 1. Existing Stack & Architecture Snapshot

| Dimension | Current State Observed in Repository |
|---|---|
| Frontend Framework | React `19.0.1` + TypeScript (`^7.0.2`) bundled by Vite `8.3.0` + `@tailwindcss/vite` `4.3.3` |
| Backend / Runtime | Express `4.21.2` (`server.ts`, executed via `tsx server.ts` on port `3000`), serving Vite middleware in dev and `dist/` static files in production |
| Routing Architecture | Single-page anchor navigation only (`#home`, `#about`, `#solutions`, `#school`, `#transit`, `#platform`, `#contact`). No clean public URL routes for School, Transit, Malayalam, Blog, About, Contact, Legal, or Kerala regions |
| Rendering Strategy | Pure Client-Side Rendering (CSR). Initial HTTP GET returns static `/index.html` containing an empty `<div id="root"></div>` with zero pre-rendered `<h1>`, body paragraphs, navigation links, or footer text |
| Homepage Structure | Full 13-section marketing landing page (`HeroSection`, `AboutSection`, `SolutionsSection`, `SchoolSection`, `TransitSection`, `HowItWorksSection`, `PlatformShowcaseSection`, `WhySection`, `FaqSection`, `MainCtaSection`, `ContactSection`, `Footer`, `LegalModal`) |
| Page Metadata | Hardcoded static title (`EvideNow — Know where. Know when.`) and generic description in `/index.html`. No canonical `<link>`, no `hreflang`, no verification meta tags, no per-route metadata |
| Structured Data | None (`0` JSON-LD blocks on any page) |
| XML Sitemap & Robots | Missing `/sitemap.xml` and missing `/robots.txt` (Express wildcard fallback serves `index.html` with HTTP `200` for those URLs instead of XML/text) |
| 404 / Private Routes | Unknown routes return HTTP `200` with `index.html` (soft-404 risk). No explicit route protection / `X-Robots-Tag: noindex, nofollow` rules for `/admin`, `/dashboard`, `/track/*`, `/driver`, or `/api/*` |
| Bilingual / Regional SEO | Only an interactive English/മലയാളം UI preview card inside `SchoolSection`; zero crawlable Malayalam URLs (`/ml`, `/ml/school-bus-tracking`, `/ml/private-bus-tracking`) and `<html lang="en">` instead of `en-IN` / `ml-IN` |
| Heading Structure | Homepage `H1` (`Your bus. Your time.`) is clear, but `H2` headings are purely brand-expressive (`Built for every journey.`, `Every bus. One dashboard.`) with minimal natural search context (`Kerala`, `school bus tracking system`, `private bus tracking`) |
| Image Assets | 5 generated studio 3D JPEG images in `src/assets/images/` (`496 KB` – `597 KB` each, totaling `2.8 MB`) with opaque timestamped filenames (`hero_mobility_1796876745966.jpg`, etc.), no `width`/`height` attributes, no lazy-loading on below-the-fold images, and no dedicated `1200x630` Open Graph cards |
| Analytics & Conversions | Real `POST /api/enquiries` endpoint with validation, rate-limiting, honeypot, and JSON storage (`data/enquiries.json`), but zero GA4 event tracking or Search Console verification hooks |
| Content & Blog | No `/blog` or resource articles covering parent guides, school transport checklists, or private bus fleet digitization |

---

## 2. Prioritized Issue Classification

### Critical Issues
1. **Zero Pre-JS Crawlable HTML Content (CSR-Only Empty `#root`)**: Search crawlers or social scrapers fetching `/` or subpages receive `<div id="root"></div>` with no headings, body copy, internal links, or semantic structure unless JavaScript executes fully.
2. **Single-URL Architecture With No Search-Intent Landing Pages**: School bus tracking, school transport administration, parent tracking, Kerala private bus tracking, fleet management, passengers, About, Contact, Legal, and Malayalam searches all collapse into one URL (`/`), leaving high-intent queries unaddressed.
3. **Missing `/sitemap.xml`, `/robots.txt`, Canonical URLs, and 404 Status Codes**: Express catch-all serves `index.html` with `200 OK` on `/sitemap.xml`, `/robots.txt`, and arbitrary invalid URLs, creating soft-404s, missing crawl guidance, and duplicate URL risk (trailing slashes, tracking query parameters).
4. **No Indexing Exclusion Controls for Private/Internal Paths**: Future or referenced application paths (`/track/*`, `/admin`, `/dashboard`, `/driver`, `/api/*`) lack explicit `X-Robots-Tag: noindex, nofollow` and protected HTTP responses.

### High Priority Issues
5. **Missing Structured Data (JSON-LD)**: No `Organization`, `WebSite`, `WebPage`, `BreadcrumbList`, `Service`, `SoftwareApplication`, `BlogPosting`, or `FAQPage` markup.
6. **No Malayalam Localized Pages & `hreflang` Architecture**: Kerala's Malayalam-speaking commuters and parents searching `ബസ് എവിടെയെത്തി` or `സ്കൂൾ ബസ് ട്രാക്കിംഗ്` cannot reach dedicated `lang="ml-IN"` URLs.
7. **Unoptimized Heavy JPEG Assets & Non-Descriptive Filenames**: `2.8 MB` across 5 `.jpg` files with numeric IDs instead of descriptive WebP assets (`evidenow-school-bus-tracking.webp`, `kerala-private-bus-tracking.webp`, etc.), plus no `fetchPriority="high"` on the hero image or `loading="lazy"` below the fold.
8. **Static Brand-Only Title & Missing Route Metadata**: `<title>` lacks target category and regional context (`Kerala`, `Live Bus Tracking`), and inner pages do not exist to carry intent-specific titles, descriptions, or Open Graph cards.

### Medium Priority Issues
9. **Interactive Legal Docs Hidden in Modal Only**: Privacy Policy and Terms of Service exist only inside `LegalModal` triggered by buttons, rather than clean crawlable `/privacy` and `/terms` pages linked from the footer.
10. **No Informational / Blog Content System**: Zero educational guides answering parent, school principal, or bus owner operational questions.
11. **No Consent-Aware Conversion Analytics or Webmaster Verification**: Missing `GA_MEASUREMENT_ID`, `GOOGLE_SITE_VERIFICATION`, `BING_SITE_VERIFICATION`, and `SITE_URL` environment plumbing.

### Low Priority Issues
12. **Minor Internal Linking Enhancements**: Solutions cards, Footer, and Navbar use `#anchor` scrolling only instead of real multi-page `<a href>` destinations alongside homepage section scrolling.
13. **Missing `llms.txt` & `1200x630` Vertical-Specific OG Images**: Homepage shares a single `1376x768` CTA JPEG across all social links.
