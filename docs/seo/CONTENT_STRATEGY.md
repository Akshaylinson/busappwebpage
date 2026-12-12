# EvideNow Editorial & Content Strategy (`CONTENT_STRATEGY.md`)

**Content System Location:** `src/seo/blogPosts.ts` (`status: 'published' | 'draft'`)  
**Languages:** English (`en-IN`) and Malayalam (`ml-IN`)  
**Policy:** Publish only useful, original, fact-checked guides written for Kerala parents, school administrators, daily commuters, and private bus owners. Never mass-publish thin doorway pages or fabricate regulations/coverage.

---

## 1. Content Pillars

### Pillar A — School Transportation (`EvideNow School`)
| Status | Topic / Article | Target Reader |
|---|---|---|
| Published | *How School Bus Tracking Works for Parents in Kerala Without Extra App Clutter* (`/blog/how-school-bus-tracking-works-for-parents`) | Parents & Guardians |
| Published | *How Kerala Schools Can Choose Transport Management Software* (`/blog/choose-school-transport-management-software-kerala`) | Principals, Trustees, Fleet Managers |
| Planned | *How Schools Can Simplify Daily Transportation Management* | School Transport Coordinators |
| Planned | *School Bus Tracking Apps vs Traditional Standalone GPS Portals* | School Decision Makers |
| Planned | *A Practical Guide to Managing School Bus Routes and Schedules* | Transport Administrators |
| Planned | *Questions Schools Should Ask Before Choosing a Tracking System* | Procurement & Safety Committees |
| Planned | *Understanding School Bus Tracking Privacy & Student Route Safeguards* | Parents & Principals |

### Pillar B — Private Public Bus Transit (`EvideNow Transit`)
| Status | Topic / Article | Target Reader |
|---|---|---|
| Published | *How Live Private Bus Tracking Works for Everyday Commuters in Kerala* (`/blog/how-live-private-bus-tracking-works-kerala`) | Commuters & Students |
| Published | *How Private Bus Owners in Kerala Can Manage Fleets and Schedules Digitally* (`/blog/private-bus-fleet-digitization-guide-kerala`) | Private Bus Owners & Operators |
| Planned | *How Passengers Can Find Available Private Buses Along Regional Corridors* | Everyday Commuters |
| Planned | *Understanding Bus Arrival Estimates in Real Traffic Conditions* | Commuters |
| Planned | *How Private Bus Operators Can Publish Verified Route & Stop Information* | Stage-Carriage Operators |

### Pillar C — Malayalam Parent & Commuter Guides (`ml-IN`)
| Status | Topic / Article | Target Reader |
|---|---|---|
| Published | *സ്കൂൾ ബസും സ്വകാര്യ ബസും എങ്ങനെ എളുപ്പത്തിൽ ട്രാക്ക് ചെയ്യാം* (`/blog/malayalam-bus-tracking-guide-parents-passengers`) | Malayalam-reading Parents & Passengers |
| Planned | *രക്ഷിതാക്കൾക്ക് വാട്സാപ്പ് വഴി സ്കൂൾ ബസ് സമയം എങ്ങനെ അറിയാം* | Malayalam-first Families |
| Planned | *സ്വകാര്യ ബസ് ഉടമകൾക്ക് ഡിജിറ്റൽ ഫ്ലീറ്റ് മാനേജ്‌മെന്റ് ഗൈഡ്* | Regional Kerala Bus Owners |

---

## 2. Regulatory & Technical Credibility Standards

- When referencing Kerala Motor Vehicles Department (MVD) frameworks such as Suraksha Mitr (AIS-140 VLTD) or Vidhya Vahan, always cite official portals (`mvd.kerala.gov.in`, `surakshamitr.kerala.gov.in`) and state clearly that EvideNow software does **not** replace mandatory government safety hardware.
- Keep unpublished articles as `status: 'draft'` in `src/seo/blogPosts.ts` so they remain excluded from `/blog`, `/sitemap.xml`, and public routes until reviewed and published.
- Label all illustrative schedules, routes, and dashboard visuals honestly as illustrative demonstrations.
