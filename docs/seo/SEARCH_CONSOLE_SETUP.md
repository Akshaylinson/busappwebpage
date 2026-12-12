# Google Search Console & Bing Webmaster Tools Setup (`SEARCH_CONSOLE_SETUP.md`)

**Status:** Infrastructure implemented in `src/seo/siteConfig.ts` and `src/seo/ssrHtml.ts`. **External account setup & token generation require authorized owner access and have NOT been executed automatically.**

---

## 1. Verification Configuration Supported in Code

1. **Recommended Method (DNS TXT Record):** Verify root domain ownership in Google Search Console via DNS `TXT` record (`google-site-verification=...`). Zero HTML changes needed.
2. **HTML Meta Verification Method (Already Plumbed):**
   - Set environment variables in production deployment:
     - `GOOGLE_SITE_VERIFICATION="<token-from-search-console>"`
     - `BING_SITE_VERIFICATION="<token-from-bing-webmaster>"`
   - Express SSR (`src/seo/ssrHtml.ts`) automatically emits `<meta name="google-site-verification" ...>` and `<meta name="msvalidate.01" ...>` when non-empty.

---

## 2. Step-by-Step Post-Deploy Verification Workflow

1. Confirm `SITE_URL="https://evidenow.in"` and `ALLOW_INDEXING="true"` in production environment.
2. Open **Google Search Console** -> Add Property -> Domain (`evidenow.in`) or URL-prefix (`https://evidenow.in/`).
3. Complete ownership verification (DNS TXT or HTML meta tag).
4. Submit sitemap URL: `https://evidenow.in/sitemap.xml` (verify status reads `Success` and discovered URLs count matches `19`+ published pages).
5. Run **URL Inspection** and request indexing on priority pages:
   - `https://evidenow.in/`
   - `https://evidenow.in/school-bus-tracking`
   - `https://evidenow.in/private-bus-tracking`
   - `https://evidenow.in/ml`
   - `https://evidenow.in/ml/school-bus-tracking`
   - `https://evidenow.in/ml/private-bus-tracking`
6. Open **Bing Webmaster Tools** -> Import directly from Google Search Console (or verify via `BING_SITE_VERIFICATION`) and submit `https://evidenow.in/sitemap.xml`.
7. **Important:** Do **not** use Google's Indexing API for ordinary marketing pages (only intended for JobPosting/BroadcastEvent).

---

## 3. Ongoing Search Console Monitoring Checks

- **Pages / Index Coverage:** Ensure `/admin`, `/dashboard`, `/track/*`, `/driver` do not appear; ensure zero soft-404s.
- **International Targeting / Hreflang:** Confirm zero missing return tags between `/`, `/school-bus-tracking`, `/private-bus-tracking` and their `/ml*` counterparts.
- **Core Web Vitals Report:** Monitor real-user field LCP (<= 2.5s), INP (<= 200ms), and CLS (<= 0.1).
