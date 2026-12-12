import { normalizePathname, resolveSeoRoute } from '../seo/seoRoutes';

export function navigateToPath(
  path: string,
  onRouteChange: (normalizedPath: string) => void,
  options?: { scrollTop?: boolean; sectionId?: string }
): void {
  const normalized = normalizePathname(path);
  if (typeof window !== 'undefined') {
    if (window.location.pathname !== normalized) {
      window.history.pushState({}, '', normalized);
    }
    syncDocumentHead(normalized);
  }
  onRouteChange(normalized);

  if (typeof window !== 'undefined') {
    if (options?.sectionId) {
      requestAnimationFrame(() => {
        const el = document.getElementById(options.sectionId!);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      });
    } else if (options?.scrollTop !== false) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }
}

export function syncDocumentHead(pathname: string): void {
  if (typeof document === 'undefined') return;
  const route = resolveSeoRoute(pathname);
  if (!route) {
    document.title = 'Page Not Found | EvideNow';
    document.documentElement.lang = 'en-IN';
    return;
  }

  document.title = route.title;
  document.documentElement.lang = route.lang;

  const descEl = document.querySelector('meta[name="description"]');
  if (descEl) descEl.setAttribute('content', route.description);

  const ogTitle = document.querySelector('meta[property="og:title"]');
  if (ogTitle) ogTitle.setAttribute('content', route.title);

  const ogDesc = document.querySelector('meta[property="og:description"]');
  if (ogDesc) ogDesc.setAttribute('content', route.description);

  const origin = typeof window !== 'undefined' ? window.location.origin : '';
  const canonicalHref = `${origin}${route.path === '/' ? '/' : route.path}`;
  const canonicalEl = document.querySelector('link[rel="canonical"]');
  if (canonicalEl && origin) {
    canonicalEl.setAttribute('href', canonicalHref);
  }
}
