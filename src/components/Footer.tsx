import { useState } from 'react';
import { BrandLogo } from './BrandLogo';
import { getAnalyticsConsent, setAnalyticsConsent, trackEvent } from '../lib/analytics';
import type { LegalDocKey, PlatformPerspective } from '../data/landingContent';
import type { EnquiryCategory } from '../lib/enquiryValidation';

interface FooterProps {
  onNavigate: (path: string, sectionId?: string) => void;
  onSelectEnquiryCategory: (category: EnquiryCategory) => void;
  onSelectPlatformTab: (tab: PlatformPerspective['id']) => void;
  onOpenLegalDoc: (doc: LegalDocKey) => void;
}

export function Footer({
  onNavigate,
  onSelectEnquiryCategory,
  onSelectPlatformTab,
  onOpenLegalDoc,
}: FooterProps) {
  const [consent, setConsent] = useState<'granted' | 'denied'>(() => getAnalyticsConsent());

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, path: string, sectionId?: string) => {
    e.preventDefault();
    onNavigate(path, sectionId);
  };

  const toggleConsent = () => {
    const next = consent === 'granted' ? 'denied' : 'granted';
    setAnalyticsConsent(next);
    setConsent(next);
  };

  return (
    <footer className="bg-[#101010] pt-16 pb-12 text-white">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 border-b border-neutral-800 pb-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <a href="/" onClick={(e) => handleLink(e, '/')} aria-label="EvideNow top">
              <BrandLogo variant="light" />
            </a>
            <p className="mt-5 text-lg font-extrabold tracking-tight text-white">
              Know where. Know when.
            </p>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-neutral-400">
              Smarter transportation for everyday journeys across Kerala&apos;s schools and private
              bus routes.
            </p>
            <div className="mt-5 flex flex-wrap gap-3 text-xs font-semibold">
              <a
                href="/ml"
                onClick={(e) => {
                  trackEvent('language_switch', { from_lang: 'en-IN', to_lang: 'ml-IN' });
                  handleLink(e, '/ml');
                }}
                className="font-malayalam rounded-lg border border-neutral-700 px-3 py-1.5 text-neutral-200 hover:border-[#FFCC00] hover:text-[#FFCC00] transition-colors"
              >
                മലയാളം പതിപ്പ്
              </a>
              <button
                type="button"
                onClick={toggleConsent}
                className="rounded-lg border border-neutral-800 px-3 py-1.5 text-neutral-400 hover:text-white transition-colors cursor-pointer"
              >
                Analytics: {consent === 'granted' ? 'On' : 'Opted Out'}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-8">
            {/* Solutions */}
            <div>
              <h3 className="text-xs font-bold tracking-[0.14em] uppercase text-neutral-400">
                Solutions
              </h3>
              <ul className="mt-4 space-y-3 text-sm font-medium text-neutral-300">
                <li>
                  <a
                    href="/school-bus-tracking"
                    onClick={(e) => handleLink(e, '/school-bus-tracking')}
                    className="hover:text-[#FFCC00] transition-colors"
                  >
                    EvideNow School
                  </a>
                </li>
                <li>
                  <a
                    href="/school-transport-management"
                    onClick={(e) => handleLink(e, '/school-transport-management')}
                    className="hover:text-[#FFCC00] transition-colors"
                  >
                    School Management
                  </a>
                </li>
                <li>
                  <a
                    href="/school-bus-tracking-for-parents"
                    onClick={(e) => handleLink(e, '/school-bus-tracking-for-parents')}
                    className="hover:text-[#FFCC00] transition-colors"
                  >
                    For Parents
                  </a>
                </li>
                <li>
                  <a
                    href="/private-bus-tracking"
                    onClick={(e) => handleLink(e, '/private-bus-tracking')}
                    className="hover:text-[#FFCC00] transition-colors"
                  >
                    EvideNow Transit
                  </a>
                </li>
                <li>
                  <a
                    href="/bus-fleet-management"
                    onClick={(e) => handleLink(e, '/bus-fleet-management')}
                    className="hover:text-[#FFCC00] transition-colors"
                  >
                    Fleet Management
                  </a>
                </li>
                <li>
                  <a
                    href="/passengers"
                    onClick={(e) => handleLink(e, '/passengers')}
                    className="hover:text-[#FFCC00] transition-colors"
                  >
                    For Passengers
                  </a>
                </li>
              </ul>
            </div>

            {/* Regions */}
            <div>
              <h3 className="text-xs font-bold tracking-[0.14em] uppercase text-neutral-400">
                Kerala Regions
              </h3>
              <ul className="mt-4 space-y-3 text-sm font-medium text-neutral-300">
                <li>
                  <a
                    href="/locations/kochi"
                    onClick={(e) => handleLink(e, '/locations/kochi')}
                    className="hover:text-[#FFCC00] transition-colors"
                  >
                    Kochi &amp; Ernakulam
                  </a>
                </li>
                <li>
                  <a
                    href="/locations/thrissur"
                    onClick={(e) => handleLink(e, '/locations/thrissur')}
                    className="hover:text-[#FFCC00] transition-colors"
                  >
                    Thrissur
                  </a>
                </li>
                <li>
                  <a
                    href="/locations/kozhikode"
                    onClick={(e) => handleLink(e, '/locations/kozhikode')}
                    className="hover:text-[#FFCC00] transition-colors"
                  >
                    Kozhikode
                  </a>
                </li>
                <li>
                  <a
                    href="/ml/school-bus-tracking"
                    onClick={(e) => handleLink(e, '/ml/school-bus-tracking')}
                    className="font-malayalam hover:text-[#FFCC00] transition-colors"
                  >
                    സ്കൂൾ ബസ് (ML)
                  </a>
                </li>
                <li>
                  <a
                    href="/ml/private-bus-tracking"
                    onClick={(e) => handleLink(e, '/ml/private-bus-tracking')}
                    className="font-malayalam hover:text-[#FFCC00] transition-colors"
                  >
                    സ്വകാര്യ ബസ് (ML)
                  </a>
                </li>
              </ul>
            </div>

            {/* Company */}
            <div>
              <h3 className="text-xs font-bold tracking-[0.14em] uppercase text-neutral-400">
                Company
              </h3>
              <ul className="mt-4 space-y-3 text-sm font-medium text-neutral-300">
                <li>
                  <a
                    href="/about"
                    onClick={(e) => handleLink(e, '/about')}
                    className="hover:text-[#FFCC00] transition-colors"
                  >
                    About us
                  </a>
                </li>
                <li>
                  <a
                    href="/blog"
                    onClick={(e) => handleLink(e, '/blog')}
                    className="hover:text-[#FFCC00] transition-colors"
                  >
                    Mobility Blog
                  </a>
                </li>
                <li>
                  <a
                    href="/contact"
                    onClick={(e) => handleLink(e, '/contact')}
                    className="hover:text-[#FFCC00] transition-colors"
                  >
                    Contact
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => {
                      onSelectPlatformTab('drivers');
                      onNavigate('/', 'platform');
                    }}
                    className="hover:text-[#FFCC00] transition-colors cursor-pointer text-left"
                  >
                    For Drivers
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onSelectEnquiryCategory('School Transportation')}
                    className="hover:text-[#FFCC00] transition-colors cursor-pointer text-left"
                  >
                    Book a Demo
                  </button>
                </li>
              </ul>
            </div>

            {/* Legal */}
            <div>
              <h3 className="text-xs font-bold tracking-[0.14em] uppercase text-neutral-400">
                Legal
              </h3>
              <ul className="mt-4 space-y-3 text-sm font-medium text-neutral-300">
                <li>
                  <a
                    href="/privacy"
                    onClick={(e) => handleLink(e, '/privacy')}
                    className="hover:text-[#FFCC00] transition-colors"
                  >
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a
                    href="/terms"
                    onClick={(e) => handleLink(e, '/terms')}
                    className="hover:text-[#FFCC00] transition-colors"
                  >
                    Terms of Service
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenLegalDoc('data-protection')}
                    className="hover:text-[#FFCC00] transition-colors cursor-pointer text-left"
                  >
                    Data Protection
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onSelectEnquiryCategory('Customer Support')}
                    className="hover:text-[#FFCC00] transition-colors cursor-pointer text-left"
                  >
                    Support
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-4 text-xs text-neutral-400 sm:flex-row sm:items-center">
          <p>© 2026 EvideNow. All rights reserved.</p>
          <p>A product by Codeless Technologies.</p>
        </div>
      </div>
    </footer>
  );
}
