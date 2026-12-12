# GA4 Analytics & Conversion Event Taxonomy (`ANALYTICS_SETUP.md`)

**Implementation Files:** `src/lib/analytics.ts`, `src/seo/siteConfig.ts`, `src/seo/ssrHtml.ts`, `src/components/ContactSection.tsx`, `src/components/Navbar.tsx`, `src/components/Footer.tsx`, `src/components/PlatformShowcaseSection.tsx`, `src/App.tsx`  
**Status:** Tracking code & privacy controls implemented. Requires real production `GA_MEASUREMENT_ID` (`G-XXXXXXXXXX`) configured in environment variables before GA4 hits are dispatched.

---

## 1. Privacy, Consent & PII Guardrails

1. **No Hardcoded Fake IDs:** `gtag.js` only loads when `GA_MEASUREMENT_ID` (or `VITE_GA_MEASUREMENT_ID`) is configured with a valid `G-*` measurement ID.
2. **Consent Respect:** Controlled via `localStorage` (`evidenow_analytics_consent`) and the footer `Analytics: On / Opted Out` button. When denied, `trackEvent()` aborts cleanly and does not initialize GA4 tracking.
3. **Zero PII Policy:** `stripPii()` explicitly strips `email`, `phone`, `phoneNumber`, `fullName`, `name`, `organizationName`, `message`, and `trackingUrl` before dispatching any event.
4. **Post-Confirmation Submissions:** Form submission conversion events fire **only** after `POST /api/enquiries` returns HTTP `201` (`ok: true`).
5. **Deduplication:** Duplicate identical events fired within `1200ms` are suppressed.
6. **IP Anonymization & Internal Traffic:** Configured with `anonymize_ip: true`; configure Google Analytics internal IP filter inside the GA4 Admin UI for office/developer networks.

---

## 2. Conversion Event Taxonomy

| Event Name | Trigger | Parameters Sent (PII-Free) |
|---|---|---|
| `school_demo_click` | Clicking School demo CTAs (`Book a Demo`, `Schedule a School Demo`) | `source_page`, `placement`, `page_path` |
| `school_enquiry_start` | First field interaction when `School Transportation` is active | `category`, `page_path` |
| `school_enquiry_submit` | Confirmed `201` API response for `School Transportation` | `category`, `page_path` |
| `transit_operator_enquiry` | Clicking operator CTA or typing when `Private Bus Transportation` is active | `source_page`/`category`, `page_path` |
| `transit_operator_enquiry_submit` | Confirmed `201` API response for `Private Bus Transportation` | `category`, `page_path` |
| `contact_form_start` | First interaction with any enquiry form input | `category`, `page_path` |
| `contact_form_submit` | Confirmed `201` API response across all enquiry categories | `category`, `page_path` |
| `whatsapp_contact_click` | Clicking the official WhatsApp link | `placement`, `page_path` |
| `phone_contact_click` | Clicking the `tel:` link | `placement`, `page_path` |
| `email_contact_click` | Clicking the `mailto:` link | `placement`, `page_path` |
| `passenger_app_click` | Selecting the `Passengers` tab in Platform Showcase | `placement`, `page_path` |
| `driver_app_click` | Selecting the `Drivers` tab in Platform Showcase | `placement`, `page_path` |
| `language_switch` | Clicking English / മലയാളം switcher links | `from_lang`, `to_lang`, `page_path` |
