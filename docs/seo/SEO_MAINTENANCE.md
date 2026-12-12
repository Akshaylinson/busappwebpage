# EvideNow Ongoing SEO Maintenance Guide (`SEO_MAINTENANCE.md`)

---

## Monthly Checks

1. **Automated Regression Check:** Run `npm run seo:audit` and unit tests after every content or server update.
2. **Search Console Index Coverage:** Inspect excluded URLs for unexpected soft-404s, canonical mismatches, or parameter URLs.
3. **Editorial & Blog Publishing (`src/seo/blogPosts.ts`):**
   - Publish 1–2 genuine Kerala parent/school/operator guides per month.
   - Change `status: 'draft'` to `status: 'published'` only after fact-checking; update `modifiedDate` only when real content updates occur.
   - Link each new article to relevant vertical pages (`/school-bus-tracking`, `/private-bus-tracking`, `/bus-fleet-management`, `/ml/*`).
4. **Core Web Vitals Review:** Check CrUX field metrics inside Google Search Console for mobile LCP (`<= 2.5s`), INP (`<= 200ms`), and CLS (`<= 0.1`).

---

## Quarterly Checks

1. **Regional Coverage Audit:** Review `src/seo/seoRoutes.ts` location pages (`/locations/*`). Add a new Kerala district page only when verified operational enquiries/partnerships support original local content.
2. **Broken Links & Media Audit:** Ensure every image in `public/images/` and `public/og/` remains lightweight WebP/JPEG with explicit dimensions and accurate `alt` descriptions.
3. **Schema & Privacy Audit:** Confirm zero customer testimonials, ratings, prices, or private student/route data appear in public metadata, `sitemap.xml`, or JSON-LD.
