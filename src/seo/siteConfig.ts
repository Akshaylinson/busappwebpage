export interface SiteConfig {
  siteUrl: string;
  isProductionUrlConfigured: boolean;
  allowIndexing: boolean;
  googleSiteVerification: string | null;
  bingSiteVerification: string | null;
  gaMeasurementId: string | null;
  business: {
    brandName: string;
    legalName: string;
    tagline: string;
    email: string;
    phoneDisplay: string;
    phoneHref: string;
    whatsappDisplay: string;
    whatsappHref: string;
    location: string;
  };
  socialProfiles: string[];
  appLinks: {
    androidAppUrl: string | null;
    iosAppUrl: string | null;
  };
}

function readEnv(key: string): string {
  if (typeof process !== 'undefined' && process.env && typeof process.env[key] === 'string') {
    return process.env[key]!.trim();
  }
  const metaEnv =
    typeof import.meta !== 'undefined'
      ? ((import.meta as unknown as { env?: Record<string, unknown> }).env ?? undefined)
      : undefined;
  if (metaEnv && typeof metaEnv[`VITE_${key}`] === 'string') {
    return String(metaEnv[`VITE_${key}`]).trim();
  }
  return '';
}

function isPlaceholderOrEmpty(value: string): boolean {
  if (!value) return true;
  return (
    value.startsWith('MY_') ||
    value.includes('YOUR_') ||
    value === 'example.com' ||
    value === 'https://example.com'
  );
}

function sanitizeHttpUrl(raw: string): string | null {
  if (isPlaceholderOrEmpty(raw)) return null;
  try {
    const parsed = new URL(raw);
    if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
      return parsed.origin + (parsed.pathname === '/' ? '' : parsed.pathname.replace(/\/+$/, ''));
    }
    return null;
  } catch {
    return null;
  }
}

function sanitizeTelDigits(raw: string): string {
  return raw.replace(/[^\d+]/g, '');
}

export function getSiteConfig(requestOrigin?: string): SiteConfig {
  const configuredSiteUrl = sanitizeHttpUrl(readEnv('SITE_URL'));
  const fallbackOrigin = sanitizeHttpUrl(requestOrigin || '');
  const appUrl = sanitizeHttpUrl(readEnv('APP_URL'));

  const siteUrl = configuredSiteUrl || fallbackOrigin || appUrl || 'https://evidenow.in';
  const isProductionUrlConfigured = Boolean(configuredSiteUrl);

  const allowIndexingEnv = readEnv('ALLOW_INDEXING').toLowerCase();
  let allowIndexing = true;
  if (allowIndexingEnv === 'false' || allowIndexingEnv === '0') {
    allowIndexing = false;
  } else if (allowIndexingEnv === 'true' || allowIndexingEnv === '1') {
    allowIndexing = true;
  } else {
    try {
      const hostname = new URL(siteUrl).hostname.toLowerCase();
      if (hostname.includes('staging') || hostname.includes('preview')) {
        allowIndexing = false;
      }
    } catch {
      allowIndexing = true;
    }
  }

  const googleRaw = readEnv('GOOGLE_SITE_VERIFICATION');
  const bingRaw = readEnv('BING_SITE_VERIFICATION');
  const gaRaw = readEnv('GA_MEASUREMENT_ID') || readEnv('VITE_GA_MEASUREMENT_ID');

  const googleSiteVerification = isPlaceholderOrEmpty(googleRaw) ? null : googleRaw;
  const bingSiteVerification = isPlaceholderOrEmpty(bingRaw) ? null : bingRaw;
  const gaMeasurementId =
    !isPlaceholderOrEmpty(gaRaw) && /^G-[A-Z0-9]+$/i.test(gaRaw) ? gaRaw : null;

  const email = readEnv('BUSINESS_EMAIL') || 'hello@evidenow.in';
  const phoneDisplay = readEnv('BUSINESS_PHONE') || '+91 484 402 8900';
  const whatsappDisplay = readEnv('BUSINESS_WHATSAPP') || '+91 98470 28900';

  const phoneDigits = sanitizeTelDigits(phoneDisplay) || '+914844028900';
  const whatsappDigits = whatsappDisplay.replace(/[^\d]/g, '') || '919847028900';

  const socialProfiles = [
    sanitizeHttpUrl(readEnv('OFFICIAL_INSTAGRAM_URL')),
    sanitizeHttpUrl(readEnv('OFFICIAL_FACEBOOK_URL')),
    sanitizeHttpUrl(readEnv('OFFICIAL_LINKEDIN_URL')),
  ].filter((url): url is string => Boolean(url));

  return {
    siteUrl,
    isProductionUrlConfigured,
    allowIndexing,
    googleSiteVerification,
    bingSiteVerification,
    gaMeasurementId,
    business: {
      brandName: 'EvideNow',
      legalName: 'Codeless Technologies',
      tagline: 'Know where. Know when.',
      email,
      phoneDisplay,
      phoneHref: `tel:${phoneDigits}`,
      whatsappDisplay,
      whatsappHref: `https://wa.me/${whatsappDigits}`,
      location: 'Kochi, Kerala, India',
    },
    socialProfiles,
    appLinks: {
      androidAppUrl: sanitizeHttpUrl(readEnv('ANDROID_APP_URL')),
      iosAppUrl: sanitizeHttpUrl(readEnv('IOS_APP_URL')),
    },
  };
}
