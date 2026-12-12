import { ArrowRight, Check, Link2, MessageSquare, Monitor, ShieldCheck } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import {
  ASSETS,
  FAQ_ITEMS,
  SCHOOL_MANAGEMENT_FEATURES,
  SCHOOL_PARENT_FEATURES,
} from '../data/landingContent';
import { resolveSeoRoute } from '../seo/seoRoutes';
import { trackEvent } from '../lib/analytics';
import type { EnquiryCategory } from '../lib/enquiryValidation';

interface SchoolPageProps {
  routeId:
    | 'school-bus-tracking'
    | 'school-transport-management'
    | 'school-bus-tracking-for-parents';
  onNavigate: (path: string, sectionId?: string) => void;
  onBookDemo: (category: EnquiryCategory) => void;
}

export function SchoolPages({ routeId, onNavigate, onBookDemo }: SchoolPageProps) {
  const route = resolveSeoRoute(
    routeId === 'school-bus-tracking'
      ? '/school-bus-tracking'
      : routeId === 'school-transport-management'
        ? '/school-transport-management'
        : '/school-bus-tracking-for-parents'
  )!;

  const requestSchoolDemo = () => {
    trackEvent('school_demo_click', { source_page: route.path });
    onBookDemo('School Transportation');
  };

  if (routeId === 'school-transport-management') {
    return (
      <div className="bg-white">
        <section className="bg-[#F3F4F6] py-14 sm:py-20">
          <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
            <Breadcrumbs items={route.breadcrumbs} onNavigate={onNavigate} />

            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <p className="text-xs font-bold tracking-[0.16em] uppercase text-[#525252]">
                  For Principals &amp; Transport Managers
                </p>
                <h1 className="mt-3 text-[clamp(2.1rem,4vw,3.5rem)] font-extrabold leading-[1.06] tracking-[-0.03em] text-[#101010] text-balance">
                  {route.h1}
                </h1>
                <p className="mt-5 text-base leading-relaxed text-[#404040] sm:text-lg">
                  Organize your school&apos;s entire bus fleet, morning and afternoon timetables,
                  driver assignments, and student stop lists from one centralized web dashboard
                  designed for Kerala campuses.
                </p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={requestSchoolDemo}
                    className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-[#101010] px-6 py-3.5 text-sm font-bold text-white hover:bg-neutral-800 transition-colors cursor-pointer"
                  >
                    <span>Book a Fleet Walkthrough</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <a
                    href="/school-bus-tracking"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('/school-bus-tracking');
                    }}
                    className="inline-flex min-h-[48px] items-center rounded-xl border border-neutral-300 bg-white px-6 py-3.5 text-sm font-bold text-[#101010] hover:bg-neutral-100 transition-colors"
                  >
                    EvideNow School Overview
                  </a>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="overflow-hidden rounded-3xl border border-neutral-200 bg-white">
                  <img
                    src={ASSETS.schoolProduct}
                    alt="EvideNow School fleet management dashboard displaying campus routes and buses"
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
              Operational capabilities built for school transport teams
            </h2>
            <p className="mt-3 max-w-2xl text-base text-[#525252]">
              Replace manual spreadsheets and fragmented phone calls with structured daily transport
              workflows.
            </p>

            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {SCHOOL_MANAGEMENT_FEATURES.map((item, idx) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-neutral-200 bg-[#F3F4F6] p-6"
                >
                  <span className="text-xs font-bold text-[#525252] tabular-nums">
                    0{idx + 1}
                  </span>
                  <h3 className="mt-2 text-lg font-extrabold text-[#101010]">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#404040]">{item.description}</p>
                </div>
              ))}
            </div>

            <div className="mt-14 rounded-3xl border border-neutral-200 bg-[#101010] p-8 sm:p-10 text-white">
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-8">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#FFCC00]">
                    Responsible Compliance Perspective
                  </p>
                  <h2 className="mt-2 text-2xl font-extrabold text-white">
                    Complements your existing vehicle safety setup
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-neutral-300 sm:text-base">
                    EvideNow School streamlines daily route coordination, driver trip visibility, and
                    parent alerts. Schools remain responsible for maintaining all statutory Kerala
                    MVD and AIS-140 VLTD safety hardware required by transport regulations.
                  </p>
                </div>
                <div className="lg:col-span-4 lg:text-right">
                  <button
                    type="button"
                    onClick={requestSchoolDemo}
                    className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-[#FFCC00] px-6 py-3.5 text-sm font-extrabold text-[#101010] hover:bg-[#F2C000] transition-colors cursor-pointer"
                  >
                    <span>Request Onboarding Details</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    );
  }

  if (routeId === 'school-bus-tracking-for-parents') {
    return (
      <div className="bg-white">
        <section className="bg-[#FFCC00] py-14 sm:py-20">
          <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
            <Breadcrumbs items={route.breadcrumbs} onNavigate={onNavigate} />

            <div className="max-w-3xl">
              <p className="text-xs font-bold tracking-[0.16em] uppercase text-[#101010]/80">
                EvideNow School · For Parents
              </p>
              <h1 className="mt-3 text-[clamp(2.1rem,4.2vw,3.6rem)] font-extrabold leading-[1.06] tracking-[-0.03em] text-[#101010] text-balance">
                {route.h1}
              </h1>
              <p className="mt-5 text-base leading-relaxed text-[#101010]/90 sm:text-lg">
                Know when your child&apos;s school bus begins its morning or afternoon trip, follow
                its progress in your mobile browser, and receive WhatsApp notifications in English
                or Malayalam—without installing another heavy app.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={requestSchoolDemo}
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-[#101010] px-6 py-3.5 text-sm font-bold text-white hover:bg-neutral-800 transition-colors cursor-pointer"
                >
                  <span>Recommend EvideNow to Your School</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <a
                  href="/school-bus-tracking"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/school-bus-tracking');
                  }}
                  className="inline-flex min-h-[48px] items-center rounded-xl border border-[#101010]/20 bg-white px-6 py-3.5 text-sm font-bold text-[#101010] hover:bg-neutral-50 transition-colors"
                >
                  Explore Full School System
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 sm:py-24">
          <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              <div className="rounded-3xl border border-neutral-200 bg-[#F3F4F6] p-7">
                <MessageSquare className="h-6 w-6 text-[#101010]" aria-hidden="true" />
                <h2 className="mt-4 text-xl font-extrabold text-[#101010]">WhatsApp trip alerts</h2>
                <p className="mt-2 text-sm leading-relaxed text-[#404040]">
                  Receive trip start notifications, stop-approach updates, and route change notices
                  straight inside WhatsApp.
                </p>
              </div>
              <div className="rounded-3xl border border-neutral-200 bg-[#F3F4F6] p-7">
                <Link2 className="h-6 w-6 text-[#101010]" aria-hidden="true" />
                <h2 className="mt-4 text-xl font-extrabold text-[#101010]">
                  Browser-based tracking link
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#404040]">
                  Open your assigned live tracking link on any Android or iPhone browser—ideal for
                  both parents and grandparents coordinating pickups.
                </p>
              </div>
              <div className="rounded-3xl border border-neutral-200 bg-[#F3F4F6] p-7">
                <ShieldCheck className="h-6 w-6 text-[#101010]" aria-hidden="true" />
                <h2 className="mt-4 text-xl font-extrabold text-[#101010]">
                  Scoped route privacy
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#404040]">
                  Tracking links are shared only for authorized school routes and active journey
                  windows—never exposed to public search indexes.
                </p>
              </div>
            </div>

            <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {SCHOOL_PARENT_FEATURES.map((item) => (
                <div key={item.title} className="rounded-2xl border border-neutral-200 bg-white p-6">
                  <h3 className="text-base font-extrabold text-[#101010]">{item.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#525252]">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    );
  }

  // Primary Hub: /school-bus-tracking
  return (
    <div className="bg-white">
      <section className="bg-[#F3F4F6] py-14 sm:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <Breadcrumbs items={route.breadcrumbs} onNavigate={onNavigate} />

          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="text-xs font-bold tracking-[0.16em] uppercase text-[#525252]">
                EvideNow School · Kerala
              </p>
              <h1 className="mt-3 text-[clamp(2.2rem,4.3vw,3.8rem)] font-extrabold leading-[1.05] tracking-[-0.03em] text-[#101010] text-balance">
                {route.h1}
              </h1>
              <p className="mt-5 text-base leading-relaxed text-[#404040] sm:text-lg">
                Connect school buses, drivers, transport coordinators, and parents in one clear
                platform. Parents track live trips via WhatsApp and browser links while schools
                manage routes, stops, and daily schedules cleanly.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={requestSchoolDemo}
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-[#101010] px-6 py-3.5 text-sm font-bold text-white hover:bg-neutral-800 transition-colors cursor-pointer"
                >
                  <span>Request a School Demo</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <a
                  href="/ml/school-bus-tracking"
                  onClick={(e) => {
                    e.preventDefault();
                    trackEvent('language_switch', { from_lang: 'en-IN', to_lang: 'ml-IN' });
                    onNavigate('/ml/school-bus-tracking');
                  }}
                  className="font-malayalam inline-flex min-h-[48px] items-center rounded-xl border border-neutral-300 bg-white px-5 py-3.5 text-sm font-bold text-[#101010] hover:bg-neutral-100 transition-colors"
                >
                  മലയാളത്തിൽ വായിക്കുക
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-3xl border border-neutral-200 bg-white">
                <img
                  src={ASSETS.schoolProduct}
                  alt="EvideNow School bus tracking system dashboard and parent live tracking view"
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
              <p className="text-xs font-bold uppercase tracking-wider text-[#525252]">
                For Parents &amp; Guardians
              </p>
              <h2 className="mt-2 text-2xl font-extrabold text-[#101010]">
                Live location, arrival estimates &amp; WhatsApp alerts
              </h2>
              <ul className="mt-6 space-y-3 text-sm text-[#404040]">
                {SCHOOL_PARENT_FEATURES.map((f) => (
                  <li key={f.title} className="flex items-start gap-2.5">
                    <span className="mt-0.5 inline-flex h-5 w-5 items-center justify-center rounded-md bg-[#FFCC00] text-[#101010] shrink-0">
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <span>
                      <strong className="text-[#101010]">{f.title}:</strong> {f.description}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="mt-7">
                <a
                  href="/school-bus-tracking-for-parents"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/school-bus-tracking-for-parents');
                  }}
                  className="inline-flex items-center gap-2 text-sm font-extrabold text-[#101010] hover:underline underline-offset-4"
                >
                  <span>Explore Parent Experience</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="rounded-3xl border border-[#262626] bg-[#101010] p-8 text-white">
              <p className="text-xs font-bold uppercase tracking-wider text-[#FFCC00]">
                For School Management
              </p>
              <h2 className="mt-2 text-2xl font-extrabold text-white">
                Fleet, route, driver &amp; student assignment control
              </h2>
              <ul className="mt-6 space-y-3 text-sm text-neutral-300">
                {SCHOOL_MANAGEMENT_FEATURES.slice(0, 6).map((f) => (
                  <li key={f.title} className="flex items-start gap-2.5">
                    <Monitor className="mt-0.5 h-4 w-4 text-[#FFCC00] shrink-0" aria-hidden="true" />
                    <span>
                      <strong className="text-white">{f.title}:</strong> {f.description}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="mt-7">
                <a
                  href="/school-transport-management"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/school-transport-management');
                  }}
                  className="inline-flex items-center gap-2 text-sm font-extrabold text-[#FFCC00] hover:underline underline-offset-4"
                >
                  <span>Explore School Fleet Management</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* School Onboarding Process + FAQ */}
          <div className="mt-16 rounded-3xl border border-neutral-200 bg-white p-8 sm:p-10">
            <h2 className="text-2xl font-extrabold text-[#101010]">
              How schools onboard onto EvideNow
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#525252]">Step 01</p>
                <h3 className="mt-1.5 text-lg font-extrabold text-[#101010]">
                  Consultation &amp; Route Setup
                </h3>
                <p className="mt-1.5 text-sm text-[#404040]">
                  Review your fleet size, pickup stops, and morning/afternoon schedule structure with
                  our Kochi team.
                </p>
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#525252]">Step 02</p>
                <h3 className="mt-1.5 text-lg font-extrabold text-[#101010]">
                  Driver &amp; Dashboard Activation
                </h3>
                <p className="mt-1.5 text-sm text-[#404040]">
                  Assign vehicles and drivers cleanly so trip starts and completions update the
                  school dashboard immediately.
                </p>
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#525252]">Step 03</p>
                <h3 className="mt-1.5 text-lg font-extrabold text-[#101010]">
                  Parent WhatsApp &amp; Link Rollout
                </h3>
                <p className="mt-1.5 text-sm text-[#404040]">
                  Share scoped tracking links and bilingual alerts with families along each assigned
                  school route.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-14">
            <h2 className="text-2xl font-extrabold text-[#101010]">Common School Questions</h2>
            <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
              {FAQ_ITEMS.slice(0, 4).map((faq) => (
                <div
                  key={faq.question}
                  className="rounded-2xl border border-neutral-200 bg-[#F3F4F6] p-6"
                >
                  <h3 className="text-base font-extrabold text-[#101010]">{faq.question}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#404040]">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
