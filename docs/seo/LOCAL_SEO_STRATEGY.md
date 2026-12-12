# Local & Regional SEO Strategy — Kerala (`LOCAL_SEO_STRATEGY.md`)

**Parent Company:** Codeless Technologies  
**Headquarters Location:** Kochi, Ernakulam, Kerala, India  
**Strict Honesty Rule:** Do **not** fabricate local branch offices, street addresses, customer testimonials, school rosters, or active private bus corridors. Never auto-generate 14 identical district doorway pages.

---

## 1. Current Regional Landing Pages (Justified Coverage & Active Enquiries)

| URL | Scope | Honest Positioning |
|---|---|---|
| `/locations/kochi` | Kochi & Ernakulam | Codeless Technologies HQ; active product demos and onboarding enquiries across Ernakulam school and stage-carriage corridors |
| `/locations/thrissur` | Thrissur District | Accepting new school transport demos and private bus operator enquiries across central Kerala |
| `/locations/kozhikode` | Kozhikode & Malabar | Accepting new onboarding enquiries for school fleets and Malabar private stage-carriage operators |

Remaining Kerala districts (Thiruvananthapuram, Kollam, Pathanamthitta, Alappuzha, Kottayam, Idukki, Palakkad, Malappuram, Wayanad, Kannur, Kasaragod) should only receive dedicated `/locations/*` pages once genuine local operational coverage, signed partnerships, or district-specific onboarding materials justify distinct, useful pages.

---

## 2. Future Route & Stop SEO Architecture (Prepared, Not Prematurely Published)

As defined in `FUTURE_ROUTE_URL_PATTERNS` inside `src/seo/seoRoutes.ts`:
- `/bus-routes` — Public directory of participating stage-carriage routes
- `/bus-routes/[origin]-to-[destination]` — Verified corridor pages listing origin, destination, intermediate stops, scheduled departures, and participating operators
- `/bus-stops/[stop-slug]` — Public stop pages

**Guardrails:**
1. Zero fictional or scraped bus schedules may be published.
2. Private school bus routes must **never** be exposed as public SEO route pages.
3. Unindexed search filter combinations must remain excluded from `sitemap.xml`.

---

## 3. Business Profile & NAP Consistency Plan (Requires Authorized External Access)

Keep exact consistent identity across all external profiles:
- **Brand Name:** `EvideNow` (by `Codeless Technologies`)
- **Email:** `hello@evidenow.in`
- **Phone:** `+91 484 402 8900`
- **WhatsApp:** `+91 98470 28900`
- **Primary Location:** `Kochi, Kerala, India`

**External Profiles To Register Manually (Not Yet Completed Automatically):**
1. Google Business Profile (only if Codeless Technologies meets Google's physical storefront or verified service-area eligibility rules for Kochi)
2. Bing Places for Business
3. LinkedIn Company Page (`Codeless Technologies` / `EvideNow` showcase)
4. Official Instagram & Facebook Pages (add URLs to `OFFICIAL_*_URL` env vars once live)
5. Legitimate Kerala startup & IT directories (e.g., Kerala Startup Mission / Infopark / local chamber directories)
