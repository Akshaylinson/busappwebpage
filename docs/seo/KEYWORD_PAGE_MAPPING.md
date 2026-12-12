# Keyword-to-Page Mapping & Anti-Cannibalization Architecture (`KEYWORD_PAGE_MAPPING.md`)

**Objective:** Assign every target search intent to **one canonical owner URL** so pages strengthen each other through clear internal linking rather than competing for the same query.

---

## 1. Master Canonical Route Map

| Route | Lang | Page Role | Primary Target Intent / Keyword | Secondary Natural Variations | Primary H1 |
|---|---|---|---|---|---|
| `/` | `en-IN` | Brand Hub & Dual-Vertical Overview | `EvideNow`, `EvideNow Kerala`, `live bus tracking Kerala` | `EvideNow School`, `EvideNow Transit`, `bus tracking platform Kerala` | `Your bus. Your time.` |
| `/school-bus-tracking` | `en-IN` | Primary School Vertical Hub | `school bus tracking system Kerala` | `school bus tracking app Kerala`, `live school bus tracking Kerala`, `school bus GPS tracking Kerala` | `Smarter School Bus Tracking for Kerala Schools` |
| `/school-transport-management` | `en-IN` | School Administrator & Fleet B2B | `school transport management system` | `school transportation software Kerala`, `school bus management software Kerala`, `school bus route management software`, `school fleet management software` | `School Transport Management Software Built for Daily Operations` |
| `/school-bus-tracking-for-parents` | `en-IN` | Parent Experience & No-App Access | `school bus tracking for parents` | `WhatsApp school bus tracking`, `school bus tracking without app`, `school bus monitoring system` | `School Bus Tracking for Parents Without the Extra App` |
| `/private-bus-tracking` | `en-IN` | Primary Transit Vertical Hub | `Kerala private bus tracking app` | `private bus tracking Kerala`, `real-time bus tracking Kerala`, `live bus tracking Kerala` | `Live Private Bus Tracking in Kerala` |
| `/bus-fleet-management` | `en-IN` | Private Bus Operator B2B Page | `private bus management software` | `bus fleet management Kerala`, `bus tracking software for operators`, `private bus scheduling software`, `private bus route management software` | `Simplified Fleet Management for Private Bus Operators` |
| `/passengers` | `en-IN` | Commuter Discovery & Stops Guide | `Kerala bus timings app` | `Kerala bus tracking app`, `Kerala bus route finder`, `bus arrival time Kerala` | `Everyday Bus Journeys Made Predictable for Kerala Passengers` |
| `/about` | `en-IN` | Brand Authority & Parent Company | `Codeless Technologies EvideNow` | `about EvideNow Kerala`, `EvideNow platform story` | `Connected Mobility Built for Kerala` |
| `/contact` | `en-IN` | Conversion & Demo Hub | `EvideNow demo`, `contact EvideNow` | `school transport enquiry Kerala`, `register private bus EvideNow` | `Bring EvideNow to Your School or Bus Fleet` |
| `/blog` | `en-IN` | Editorial Hub | `school bus tracking guides Kerala`, `Kerala bus tracking articles` | `transportation management resources` | `EvideNow Mobility Journal & Guides` |
| `/blog/:slug` | `en-IN` | Long-Tail Informational Articles | Specific informational questions (see Content Strategy) | — | Article-specific headline |
| `/locations/kochi` | `en-IN` | Ernakulam / Kochi Hub | `school bus tracking Kochi`, `live bus tracking Ernakulam` | `Kochi private bus route visibility` | `School & Private Bus Tracking Enquiries in Kochi & Ernakulam` |
| `/locations/thrissur` | `en-IN` | Thrissur District Hub | `school bus tracking Thrissur`, `Thrissur bus tracking software` | `Thrissur stage carriage fleet tracking` | `School & Bus Fleet Tracking Enquiries in Thrissur` |
| `/locations/kozhikode` | `en-IN` | Kozhikode / Malabar Hub | `school bus tracking Kozhikode`, `Kozhikode private bus tracking` | `Malabar school & bus transport tracking` | `Bus & School Transport Enquiries in Kozhikode` |
| `/privacy` | `en-IN` | Trust & Data Governance | `EvideNow privacy policy` | `school bus tracking data privacy` | `Privacy Policy & Transportation Data Practices` |
| `/terms` | `en-IN` | Legal Terms | `EvideNow terms of service` | — | `Terms of Service` |
| `/ml` | `ml-IN` | Malayalam Brand Overview | `കേരള ബസ് സമയം`, `ബസ് എവിടെയെത്തി` | `എവിടെനൗ കേരളം` | `നിങ്ങളുടെ ബസ്. നിങ്ങളുടെ സമയം.` |
| `/ml/school-bus-tracking` | `ml-IN` | Malayalam School Vertical | `സ്കൂൾ ബസ് ട്രാക്കിംഗ്` | `സ്കൂൾ ബസ് എവിടെയാണ്`, `സ്കൂൾ ബസ് ട്രാക്കിംഗ് കേരളം` | `കേരളത്തിലെ സ്കൂളുകൾക്കും രക്ഷിതാക്കൾക്കും സ്മാർട്ട് സ്കൂൾ ബസ് ട്രാക്കിംഗ്` |
| `/ml/private-bus-tracking` | `ml-IN` | Malayalam Private Bus Vertical | `സ്വകാര്യ ബസ് ട്രാക്കിംഗ്` | `ബസ് സമയം അറിയാൻ`, `ബസ് എപ്പോ വരും`, `ബസ് റൂട്ട് അറിയാൻ` | `കേരളത്തിലെ സ്വകാര്യ ബസ് യാത്രകൾ ഇനി കൂടുതൽ എളുപ്പം` |

---

## 2. Reciprocal `hreflang` Pairs

| English Canonical (`en-IN` + `x-default`) | Malayalam Canonical (`ml-IN`) |
|---|---|
| `/` | `/ml` |
| `/school-bus-tracking` | `/ml/school-bus-tracking` |
| `/private-bus-tracking` | `/ml/private-bus-tracking` |

Pages without a Malayalam equivalent (`/about`, `/contact`, `/blog/*`, `/locations/*`, `/school-transport-management`, `/school-bus-tracking-for-parents`, `/bus-fleet-management`, `/passengers`, `/privacy`, `/terms`) declare `lang="en-IN"` and self-referencing canonicals cleanly without misleading cross-language tags.

---

## 3. Non-Indexable / Excluded Routes

| Path Pattern | Treatment | Reason |
|---|---|---|
| `/admin`, `/admin/*` | `X-Robots-Tag: noindex, nofollow`, excluded from `sitemap.xml`, disallowed in `robots.txt`, HTTP `404`/`401` | Administrative interface protection |
| `/dashboard`, `/dashboard/*` | `X-Robots-Tag: noindex, nofollow`, excluded from `sitemap.xml`, disallowed in `robots.txt`, HTTP `404`/`401` | Fleet dashboard protection |
| `/track`, `/track/*` | `X-Robots-Tag: noindex, nofollow`, excluded from `sitemap.xml`, disallowed in `robots.txt`, HTTP `404`/`401` | Private school & route tracking session URLs |
| `/driver`, `/driver/*` | `X-Robots-Tag: noindex, nofollow`, excluded from `sitemap.xml`, disallowed in `robots.txt`, HTTP `404`/`401` | Driver application & trip control endpoints |
| `/api/*` | Excluded from `sitemap.xml`, disallowed in `robots.txt`, JSON endpoints | Internal application APIs |
| Unknown paths | HTTP `404` + `<meta name="robots" content="noindex, nofollow">` | Prevent soft-404 index bloat |
