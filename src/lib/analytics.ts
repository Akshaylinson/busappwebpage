export type ConversionEventName =
  | 'school_demo_click'
  | 'school_enquiry_start'
  | 'school_enquiry_submit'
  | 'transit_operator_enquiry'
  | 'transit_operator_enquiry_submit'
  | 'contact_form_start'
  | 'contact_form_submit'
  | 'whatsapp_contact_click'
  | 'phone_contact_click'
  | 'email_contact_click'
  | 'passenger_app_click'
  | 'driver_app_click'
  | 'language_switch';

export type AnalyticsConsentState = 'granted' | 'denied';

const CONSENT_KEY = 'evidenow_analytics_consent';
const RECENT_EVENT_WINDOW_MS = 1200;
const lastEventTimestamp = new Map<string, number>();

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
    __evidenowGaId?: string;
  }
}

export function getAnalyticsConsent(): AnalyticsConsentState {
  if (typeof window === 'undefined') return 'denied';
  try {
    const stored = window.localStorage.getItem(CONSENT_KEY);
    return stored === 'denied' ? 'denied' : 'granted';
  } catch {
    return 'granted';
  }
}

export function setAnalyticsConsent(state: AnalyticsConsentState): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(CONSENT_KEY, state);
    if (window.gtag) {
      window.gtag('consent', 'update', {
        analytics_storage: state === 'granted' ? 'granted' : 'denied',
      });
    }
  } catch {
    // Ignore storage restriction errors cleanly
  }
}

const PII_KEYS = new Set([
  'email',
  'phone',
  'phoneNumber',
  'fullName',
  'name',
  'organizationName',
  'message',
  'trackingUrl',
]);

function stripPii(params?: Record<string, string | number | boolean>): Record<string, string | number | boolean> {
  if (!params) return {};
  const clean: Record<string, string | number | boolean> = {};
  for (const [k, v] of Object.entries(params)) {
    if (!PII_KEYS.has(k)) {
      clean[k] = v;
    }
  }
  return clean;
}

export function trackEvent(
  eventName: ConversionEventName,
  params?: Record<string, string | number | boolean>
): boolean {
  if (typeof window === 'undefined') return false;
  if (getAnalyticsConsent() === 'denied') return false;

  const dedupeKey = `${eventName}:${JSON.stringify(params ?? {})}`;
  const now = Date.now();
  const prev = lastEventTimestamp.get(dedupeKey) ?? 0;
  if (now - prev < RECENT_EVENT_WINDOW_MS) {
    return false;
  }
  lastEventTimestamp.set(dedupeKey, now);

  const safeParams = {
    ...stripPii(params),
    page_path: window.location.pathname,
  };

  if (typeof window.gtag === 'function' && window.__evidenowGaId) {
    window.gtag('event', eventName, safeParams);
    return true;
  }

  return false;
}
