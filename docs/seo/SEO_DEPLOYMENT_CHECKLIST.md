# EvideNow Production SEO Deployment Checklist (`SEO_DEPLOYMENT_CHECKLIST.md`)

Run through every step before and immediately after deploying EvideNow to production.

---

## Pre-Deployment Verification

- [ ] Set `NODE_ENV=production`
- [ ] Set `SITE_URL="https://evidenow.in"` (preferred canonical HTTPS origin, no trailing slash)
- [ ] Set `ALLOW_INDEXING="true"` on production (keep `"false"` on staging/preview instances!)
- [ ] Configure `GOOGLE_SITE_VERIFICATION` and `BING_SITE_VERIFICATION` tokens (if using HTML meta verification)
- [ ] Configure `GA_MEASUREMENT_ID` and `VITE_GA_MEASUREMENT_ID` (`G-...`)
- [ ] Configure verified official social/app store env vars (`OFFICIAL_INSTAGRAM_URL`, `OFFICIAL_FACEBOOK_URL`, `OFFICIAL_LINKEDIN_URL`, `ANDROID_APP_URL`, `IOS_APP_URL`) when published
- [ ] Run `npm run lint` and `npx --yes tsx --test src/lib/enquiryValidation.test.ts src/seo/seoRoutes.test.ts`
- [ ] Run `npm run build` and start `npm run start`
- [ ] Run `npm run seo:audit` against the live production or staging server

---

## Post-Deployment Smoke Checks

1. Verify `https://evidenow.in/robots.txt` contains `Allow: /` and `Sitemap: https://evidenow.in/sitemap.xml`.
2. Verify `https://evidenow.in/sitemap.xml` returns HTTP `200`, valid XML, and `https://evidenow.in/...` canonical URLs.
3. Verify HTTP -> HTTPS and `www` -> apex redirects resolve cleanly in a single hop (no redirect loops).
4. Inspect `view-source:` (without JS) on `/`, `/school-bus-tracking`, `/private-bus-tracking`, `/ml`, and `/blog/how-school-bus-tracking-works-for-parents` to verify `<html lang>`, `<title>`, `<link rel="canonical">`, `hreflang`, JSON-LD scripts, and semantic `<h1>` + text inside `<div id="root">`.
5. Verify `/admin`, `/track/test`, `/driver`, and `/unknown-url` return HTTP `404` with `X-Robots-Tag: noindex, nofollow`.
6. Test Open Graph previews using Meta Sharing Debugger and LinkedIn Post Inspector (`1200x630` social cards).
7. Submit `https://evidenow.in/sitemap.xml` in Google Search Console and Bing Webmaster Tools.
