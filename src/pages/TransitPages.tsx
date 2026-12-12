import { ArrowRight, Bus, Clock, MapPin, Navigation, Smartphone } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import {
  ASSETS,
  ILLUSTRATIVE_TRANSIT_CORRIDORS,
  TRANSIT_OPERATOR_FEATURES,
  TRANSIT_PASSENGER_FEATURES,
} from '../data/landingContent';
import { resolveSeoRoute } from '../seo/seoRoutes';
import { trackEvent } from '../lib/analytics';
import type { EnquiryCategory } from '../lib/enquiryValidation';

interface TransitPageProps {
  routeId: 'private-bus-tracking' | 'bus-fleet-management' | 'passengers';
  onNavigate: (path: string, sectionId?: string) => void;
  onBookDemo: (category: EnquiryCategory) => void;
}

export function TransitPages({ routeId, onNavigate, onBookDemo }: TransitPageProps) {
  const path =
    routeId === 'private-bus-tracking'
      ? '/private-bus-tracking'
      : routeId === 'bus-fleet-management'
        ? '/bus-fleet-management'
        : '/passengers';
  const route = resolveSeoRoute(path)!;

  const requestOperatorOnboarding = () => {
    trackEvent('transit_operator_enquiry', { source_page: route.path });
    onBookDemo('Private Bus Transportation');
  };

  if (routeId === 'bus-fleet-management') {
    return (
      <div className="bg-white">
        <section className="bg-[#101010] py-14 sm:py-24 text-white">
          <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
            <Breadcrumbs items={route.breadcrumbs} onNavigate={onNavigate} dark />

            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <p className="text-xs font-bold tracking-[0.16em] uppercase text-[#FFCC00]">
                  EvideNow Transit · For Operators
                </p>
                <h1 className="mt-3 text-[clamp(2.1rem,4vw,3.5rem)] font-extrabold leading-[1.06] tracking-[-0.03em] text-white text-balance">
                  {route.h1}
                </h1>
                <p className="mt-5 text-base leading-relaxed text-neutral-300 sm:text-lg">
                  Digitize your Kerala stage-carriage operations. Organize buses, routes, stop
                  timings, driver trip assignments, and passenger-facing live locations from one
                  fleet dashboard.
                </p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={requestOperatorOnboarding}
                    className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-[#FFCC00] px-6 py-3.5 text-sm font-extrabold text-[#101010] hover:bg-[#F2C000] transition-colors cursor-pointer"
                  >
                    <span>Register Your Bus Service</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <a
                    href="/private-bus-tracking"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('/private-bus-tracking');
                    }}
                    className="inline-flex min-h-[48px] items-center rounded-xl border border-neutral-700 bg-neutral-900 px-6 py-3.5 text-sm font-bold text-white hover:border-[#FFCC00] transition-colors"
                  >
                    EvideNow Transit Overview
                  </a>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="overflow-hidden rounded-3xl border border-neutral-800 bg-neutral-900">
                  <img
                    src={ASSETS.transitProduct}
                    alt="Private stage-carriage bus fleet schedule overview and mobile live bus tracking"
                    width={1376}
                    height={768}
                    className="block w-full aspect-[16/9] object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 sm:py-24">
          <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
            <h2 className="text-2xl font-extrabold tracking-tight text-[#101010] sm:text-3xl">
              Complete operator workflow from dispatch to passenger discovery
            </h2>
            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {TRANSIT_OPERATOR_FEATURES.map((item, idx) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-neutral-200 bg-[#F3F4F6] p-6"
                >
                  <span className="text-xs font-bold text-[#525252] tabular-nums">0{idx + 1}</span>
                  <h3 className="mt-2 text-lg font-extrabold text-[#101010]">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#404040]">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    );
  }

  if (routeId === 'passengers') {
    return (
      <div className="bg-white">
        <section className="bg-[#F3F4F6] py-14 sm:py-20">
          <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
            <Breadcrumbs items={route.breadcrumbs} onNavigate={onNavigate} />

            <div className="max-w-3xl">
              <p className="text-xs font-bold tracking-[0.16em] uppercase text-[#525252]">
                For Kerala Commuters
              </p>
              <h1 className="mt-3 text-[clamp(2.1rem,4.2vw,3.5rem)] font-extrabold leading-[1.06] tracking-[-0.03em] text-[#101010] text-balance">
                {route.h1}
              </h1>
              <p className="mt-5 text-base leading-relaxed text-[#404040] sm:text-lg">
                Stop guessing at the junction. EvideNow Transit helps passengers discover
                participating private buses, review scheduled intermediate stops, and follow live
                trips in English or Malayalam.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href="/private-bus-tracking"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/private-bus-tracking');
                  }}
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-[#101010] px-6 py-3.5 text-sm font-bold text-white hover:bg-neutral-800 transition-colors"
                >
                  <span>Explore Participating Routes</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href="/ml/private-bus-tracking"
                  onClick={(e) => {
                    e.preventDefault();
                    trackEvent('language_switch', { from_lang: 'en-IN', to_lang: 'ml-IN' });
                    onNavigate('/ml/private-bus-tracking');
                  }}
                  className="font-malayalam inline-flex min-h-[48px] items-center rounded-xl border border-neutral-300 bg-white px-5 py-3.5 text-sm font-bold text-[#101010] hover:bg-neutral-100 transition-colors"
                >
                  മലയാളത്തിൽ വായിക്കുക
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 sm:py-24">
          <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {TRANSIT_PASSENGER_FEATURES.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-neutral-200 bg-[#F3F4F6] p-6"
                >
                  <Smartphone className="h-5 w-5 text-[#101010]" aria-hidden="true" />
                  <h2 className="mt-4 text-lg font-extrabold text-[#101010]">{item.title}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#404040]">{item.description}</p>
                </div>
              ))}
            </div>

            <div className="mt-12 rounded-3xl border border-neutral-200 bg-[#101010] p-8 text-white">
              <h2 className="text-xl font-extrabold">Coverage transparency for daily commuters</h2>
              <p className="mt-2.5 max-w-3xl text-sm leading-relaxed text-neutral-300">
                Live bus locations appear only for private bus operators who have onboarded their
                fleet onto EvideNow Transit and started an active trip. Know a private bus service
                on your daily route? Invite them to register.
              </p>
              <button
                type="button"
                onClick={requestOperatorOnboarding}
                className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#FFCC00] px-5 py-3 text-sm font-extrabold text-[#101010] hover:bg-[#F2C000] transition-colors cursor-pointer"
              >
                <span>Refer a Bus Operator</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </section>
      </div>
    );
  }

  // Primary Hub: /private-bus-tracking
  return (
    <div className="bg-white">
      <section className="bg-[#101010] py-14 sm:py-24 text-white">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <Breadcrumbs items={route.breadcrumbs} onNavigate={onNavigate} dark />

          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="text-xs font-bold tracking-[0.16em] uppercase text-[#FFCC00]">
                EvideNow Transit · Kerala
              </p>
              <h1 className="mt-3 text-[clamp(2.2rem,4.3vw,3.8rem)] font-extrabold leading-[1.05] tracking-[-0.03em] text-white text-balance">
                {route.h1}
              </h1>
              <p className="mt-5 text-base leading-relaxed text-neutral-300 sm:text-lg">
                Find participating private buses, review route stops and schedules, and follow active
                bus journeys across Kerala—while giving bus owners organized fleet tools.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={requestOperatorOnboarding}
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-[#FFCC00] px-6 py-3.5 text-sm font-extrabold text-[#101010] hover:bg-[#F2C000] transition-colors cursor-pointer"
                >
                  <span>Register Your Bus Service</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <a
                  href="/ml/private-bus-tracking"
                  onClick={(e) => {
                    e.preventDefault();
                    trackEvent('language_switch', { from_lang: 'en-IN', to_lang: 'ml-IN' });
                    onNavigate('/ml/private-bus-tracking');
                  }}
                  className="font-malayalam inline-flex min-h-[48px] items-center rounded-xl border border-neutral-700 bg-neutral-900 px-5 py-3.5 text-sm font-bold text-white hover:border-[#FFCC00] transition-colors"
                >
                  മലയാളത്തിൽ വായിക്കുക
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-3xl border border-neutral-800 bg-neutral-900">
                <img
                  src={ASSETS.transitProduct}
                  alt="EvideNow Transit live private bus tracking in Kerala with mobile route preview"
                  width={1376}
                  height={768}
                  className="block w-full aspect-[16/9] object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <div className="rounded-3xl border border-neutral-200 bg-[#F3F4F6] p-8">
              <Bus className="h-6 w-6 text-[#101010]" aria-hidden="true" />
              <h2 className="mt-4 text-2xl font-extrabold text-[#101010]">
                For Everyday Commuters
              </h2>
              <p className="mt-2 text-sm text-[#404040]">
                Search routes, view scheduled stops, and check live arrival windows on participating
                buses in English and Malayalam.
              </p>
              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {TRANSIT_PASSENGER_FEATURES.map((f) => (
                  <div key={f.title} className="rounded-2xl border border-neutral-200 bg-white p-4">
                    <h3 className="text-sm font-extrabold text-[#101010]">{f.title}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#525252]">{f.description}</p>
                  </div>
                ))}
              </div>
              <div className="mt-6">
                <a
                  href="/passengers"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/passengers');
                  }}
                  className="inline-flex items-center gap-2 text-sm font-extrabold text-[#101010] hover:underline underline-offset-4"
                >
                  <span>Commuter Guide</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="rounded-3xl border border-neutral-200 bg-white p-8">
              <Navigation className="h-6 w-6 text-[#101010]" aria-hidden="true" />
              <h2 className="mt-4 text-2xl font-extrabold text-[#101010]">
                For Private Bus Operators
              </h2>
              <p className="mt-2 text-sm text-[#404040]">
                Register vehicles, manage corridor stops, assign drivers, and keep passenger route
                visibility accurate across every trip.
              </p>
              <div className="mt-6 space-y-3">
                {ILLUSTRATIVE_TRANSIT_CORRIDORS.map((corridor) => (
                  <div
                    key={corridor.id}
                    className="flex items-center justify-between rounded-2xl border border-neutral-200 bg-[#F3F4F6] px-4 py-3 text-xs"
                  >
                    <div>
                      <p className="font-extrabold text-[#101010]">{corridor.corridor}</p>
                      <p className="mt-0.5 text-[#525252]">
                        Illustrative sample route · {corridor.stops.length} stops
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1 font-bold text-[#101010] tabular-nums">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{corridor.eta}</span>
                    </span>
                  </div>
                ))}
              </div>
              <div className="mt-6 flex items-center justify-between">
                <a
                  href="/bus-fleet-management"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/bus-fleet-management');
                  }}
                  className="inline-flex items-center gap-2 text-sm font-extrabold text-[#101010] hover:underline underline-offset-4"
                >
                  <span>Operator Fleet Management</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#525252]">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Participating fleets only</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
