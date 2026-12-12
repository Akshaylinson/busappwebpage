import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Globe, Menu, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { trackEvent } from '../lib/analytics';
import { resolveSeoRoute } from '../seo/seoRoutes';
import type { EnquiryCategory } from '../lib/enquiryValidation';

interface NavbarProps {
  currentPath: string;
  onNavigate: (path: string, sectionId?: string) => void;
  onSelectDemo: (category: EnquiryCategory) => void;
}

export function Navbar({ currentPath, onNavigate, onSelectDemo }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const activeRoute = resolveSeoRoute(currentPath);
  const isMalayalam = activeRoute?.lang === 'ml-IN';
  const languageSwitchHref = isMalayalam
    ? (activeRoute?.hreflangPair?.enPath ?? '/')
    : (activeRoute?.hreflangPair?.mlPath ?? '/ml');
  const languageSwitchLabel = isMalayalam ? 'English' : 'മലയാളം';

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setDropdownOpen(false);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    path: string,
    sectionId?: string
  ) => {
    e.preventDefault();
    setDropdownOpen(false);
    setMobileMenuOpen(false);
    if (sectionId && currentPath === '/') {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    onNavigate(path, sectionId);
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full bg-white/95 backdrop-blur-sm transition-shadow duration-200 ${
        isScrolled ? 'border-b border-neutral-200 shadow-xs' : 'border-b border-neutral-100'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-6 px-5 sm:px-8">
        {/* Zone 1: Brand Title */}
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, '/')}
          className="inline-flex items-center rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#101010] whitespace-nowrap shrink-0"
          aria-label="EvideNow Home"
        >
          <BrandLogo variant="dark" />
        </a>

        {/* Zone 2: Concise single-line nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-6 text-sm font-semibold text-[#525252]"
        >
          <a
            href="/"
            onClick={(e) => handleLinkClick(e, '/')}
            className={`whitespace-nowrap shrink-0 py-1 hover:text-[#101010] transition-colors rounded-sm ${
              currentPath === '/' ? 'text-[#101010]' : ''
            }`}
          >
            Home
          </a>

          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setDropdownOpen((prev) => !prev)}
              aria-expanded={dropdownOpen}
              aria-haspopup="menu"
              className="inline-flex items-center gap-1 whitespace-nowrap shrink-0 py-1 hover:text-[#101010] transition-colors rounded-sm cursor-pointer"
            >
              <span>Solutions</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${
                  dropdownOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {dropdownOpen && (
              <div
                role="menu"
                aria-label="EvideNow Solutions"
                className="absolute left-0 top-full mt-2 w-72 rounded-2xl border border-neutral-200 bg-white p-2 shadow-lg"
              >
                <a
                  href="/school-bus-tracking"
                  role="menuitem"
                  onClick={(e) => handleLinkClick(e, '/school-bus-tracking')}
                  className="block rounded-xl p-3 hover:bg-[#F3F4F6] transition-colors"
                >
                  <span className="block text-sm font-bold text-[#101010]">EvideNow School</span>
                  <span className="mt-0.5 block text-xs text-[#525252]">
                    School bus tracking for parents &amp; campuses
                  </span>
                </a>
                <a
                  href="/school-transport-management"
                  role="menuitem"
                  onClick={(e) => handleLinkClick(e, '/school-transport-management')}
                  className="mt-0.5 block rounded-xl p-3 hover:bg-[#F3F4F6] transition-colors"
                >
                  <span className="block text-sm font-bold text-[#101010]">
                    School Fleet Management
                  </span>
                  <span className="mt-0.5 block text-xs text-[#525252]">
                    Routes, schedules &amp; coordinator tools
                  </span>
                </a>
                <a
                  href="/private-bus-tracking"
                  role="menuitem"
                  onClick={(e) => handleLinkClick(e, '/private-bus-tracking')}
                  className="mt-0.5 block rounded-xl p-3 hover:bg-[#F3F4F6] transition-colors"
                >
                  <span className="block text-sm font-bold text-[#101010]">EvideNow Transit</span>
                  <span className="mt-0.5 block text-xs text-[#525252]">
                    Live private bus tracking &amp; commuter routes
                  </span>
                </a>
                <a
                  href="/bus-fleet-management"
                  role="menuitem"
                  onClick={(e) => handleLinkClick(e, '/bus-fleet-management')}
                  className="mt-0.5 block rounded-xl p-3 hover:bg-[#F3F4F6] transition-colors"
                >
                  <span className="block text-sm font-bold text-[#101010]">
                    Operator Fleet Software
                  </span>
                  <span className="mt-0.5 block text-xs text-[#525252]">
                    Manage private stage-carriage fleets
                  </span>
                </a>
              </div>
            )}
          </div>

          <a
            href="/about"
            onClick={(e) => handleLinkClick(e, '/about')}
            className={`whitespace-nowrap shrink-0 py-1 hover:text-[#101010] transition-colors rounded-sm ${
              currentPath === '/about' ? 'text-[#101010]' : ''
            }`}
          >
            About
          </a>

          <a
            href="/blog"
            onClick={(e) => handleLinkClick(e, '/blog')}
            className={`whitespace-nowrap shrink-0 py-1 hover:text-[#101010] transition-colors rounded-sm ${
              currentPath.startsWith('/blog') ? 'text-[#101010]' : ''
            }`}
          >
            Blog
          </a>

          <a
            href="/contact"
            onClick={(e) => handleLinkClick(e, '/contact')}
            className={`whitespace-nowrap shrink-0 py-1 hover:text-[#101010] transition-colors rounded-sm ${
              currentPath === '/contact' ? 'text-[#101010]' : ''
            }`}
          >
            Contact
          </a>
        </nav>

        {/* Zone 3: Language switcher + 1 primary CTA + Mobile hamburger */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          <a
            href={languageSwitchHref}
            onClick={(e) => {
              e.preventDefault();
              trackEvent('language_switch', {
                from_lang: isMalayalam ? 'ml-IN' : 'en-IN',
                to_lang: isMalayalam ? 'en-IN' : 'ml-IN',
              });
              onNavigate(languageSwitchHref);
            }}
            aria-label={`Switch language to ${languageSwitchLabel}`}
            className={`hidden sm:inline-flex items-center gap-1.5 rounded-xl border border-neutral-200 px-3 py-2 text-xs font-bold text-[#101010] hover:bg-[#F3F4F6] transition-colors whitespace-nowrap shrink-0 ${
              !isMalayalam ? 'font-malayalam' : ''
            }`}
          >
            <Globe className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{languageSwitchLabel}</span>
          </a>

          <button
            type="button"
            onClick={() => {
              trackEvent('school_demo_click', { source_page: currentPath, placement: 'navbar' });
              onSelectDemo('School Transportation');
            }}
            className="inline-flex items-center justify-center rounded-xl bg-[#101010] px-3.5 py-2 sm:px-4 sm:py-2.5 text-xs sm:text-sm font-bold text-white hover:bg-neutral-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Book a Demo
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex md:hidden h-11 w-11 items-center justify-center rounded-xl border border-neutral-200 text-[#101010] hover:bg-[#F3F4F6] transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-neutral-200 bg-white px-5 pb-6 pt-4 shadow-md">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            <a
              href="/"
              onClick={(e) => handleLinkClick(e, '/')}
              className="rounded-xl px-3 py-3 text-base font-semibold text-[#101010] hover:bg-[#F3F4F6]"
            >
              Home
            </a>
            <a
              href="/school-bus-tracking"
              onClick={(e) => handleLinkClick(e, '/school-bus-tracking')}
              className="rounded-xl px-3 py-3 text-base font-semibold text-[#101010] hover:bg-[#F3F4F6]"
            >
              EvideNow School
            </a>
            <a
              href="/private-bus-tracking"
              onClick={(e) => handleLinkClick(e, '/private-bus-tracking')}
              className="rounded-xl px-3 py-3 text-base font-semibold text-[#101010] hover:bg-[#F3F4F6]"
            >
              EvideNow Transit
            </a>
            <a
              href="/about"
              onClick={(e) => handleLinkClick(e, '/about')}
              className="rounded-xl px-3 py-3 text-base font-semibold text-[#101010] hover:bg-[#F3F4F6]"
            >
              About
            </a>
            <a
              href="/blog"
              onClick={(e) => handleLinkClick(e, '/blog')}
              className="rounded-xl px-3 py-3 text-base font-semibold text-[#101010] hover:bg-[#F3F4F6]"
            >
              Blog
            </a>
            <a
              href="/contact"
              onClick={(e) => handleLinkClick(e, '/contact')}
              className="rounded-xl px-3 py-3 text-base font-semibold text-[#101010] hover:bg-[#F3F4F6]"
            >
              Contact
            </a>
            <a
              href={languageSwitchHref}
              onClick={(e) => {
                e.preventDefault();
                setMobileMenuOpen(false);
                trackEvent('language_switch', {
                  from_lang: isMalayalam ? 'ml-IN' : 'en-IN',
                  to_lang: isMalayalam ? 'en-IN' : 'ml-IN',
                });
                onNavigate(languageSwitchHref);
              }}
              className={`rounded-xl px-3 py-3 text-base font-semibold text-[#101010] hover:bg-[#F3F4F6] ${
                !isMalayalam ? 'font-malayalam' : ''
              }`}
            >
              {languageSwitchLabel}
            </a>
            <div className="mt-3 pt-3 border-t border-neutral-200">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  trackEvent('school_demo_click', { source_page: currentPath, placement: 'mobile_menu' });
                  onSelectDemo('School Transportation');
                }}
                className="w-full rounded-xl bg-[#FFCC00] px-5 py-3.5 text-center text-base font-extrabold text-[#101010] hover:bg-[#F2C000] transition-colors cursor-pointer"
              >
                Book a Demo
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
