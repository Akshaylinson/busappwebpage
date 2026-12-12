import { ArrowRight, MapPin } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ContactSection } from '../components/ContactSection';
import { ASSETS, LEGAL_DOCUMENTS, type LegalDocKey } from '../data/landingContent';
import { resolveSeoRoute } from '../seo/seoRoutes';
import type { EnquiryCategory } from '../lib/enquiryValidation';

interface InfoAndLocationPagesProps {
  routeId:
    | 'about'
    | 'contact'
    | 'privacy'
    | 'terms'
    | 'location-kochi'
    | 'location-thrissur'
    | 'location-kozhikode'
    | 'not-found';
  selectedCategory: EnquiryCategory;
  categorySelectionTrigger: number;
  onOpenLegalDoc: (doc: LegalDocKey) => void;
  onNavigate: (path: string, sectionId?: string) => void;
  onBookDemo: (category: EnquiryCategory) => void;
}

const LOCATION_DETAILS = {
  'location-kochi': {
    district: 'Ernakulam',
    city: 'Kochi',
    availabilityLabel: 'Headquarters & Active Onboarding Enquiries',
    intro:
      'Codeless Technologies is based in Kochi and works directly with educational institutions and private stage-carriage operators across Ernakulam district—from Kakkanad and Edappally to Aluva and Tripunithura.',
    priorities: [
      'School bus tracking walkthroughs for ICSE, CBSE, and state-syllabus campuses across Greater Kochi',
      'Private stage-carriage operator consultations along Ernakulam city, Metro feeder, and suburban corridors',
      'Bilingual English and Malayalam onboarding support for parents, drivers, and transport coordinators',
    ],
  },
  'location-thrissur': {
    district: 'Thrissur',
    city: 'Thrissur',
    availabilityLabel: 'Accepting New School & Operator Enquiries',
    intro:
      'EvideNow welcomes new demo requests from schools and private bus fleet owners across Thrissur district, including regional commuter corridors connecting Sakthan, Guruvayur, Irinjalakuda, and Chalakudy.',
    priorities: [
      'Parent WhatsApp journey updates and mobile browser tracking links for Thrissur school routes',
      'Structured route, stop, and daily trip schedule tools for central Kerala private bus fleets',
      'Remote & scheduled on-site walkthroughs coordinated from our Kochi engineering team',
    ],
  },
  'location-kozhikode': {
    district: 'Kozhikode',
    city: 'Kozhikode',
    availabilityLabel: 'Accepting New School & Operator Enquiries',
    intro:
      'Across Kozhikode and Malabar’s high-frequency bus corridors, EvideNow accepts onboarding enquiries from private stage-carriage bus operators and educational institutions seeking simple live visibility.',
    priorities: [
      'Stage-carriage schedule management and passenger route discovery for Malabar operators',
      'Centralized school bus fleet dashboards for multi-bus Kozhikode campuses',
      'Accessible Malayalam-first parent and commuter communication options',
    ],
  },
} as const;

export function InfoAndLocationPages({
  routeId,
  selectedCategory,
  categorySelectionTrigger,
  onOpenLegalDoc,
  onNavigate,
  onBookDemo,
}: InfoAndLocationPagesProps) {
  if (routeId === 'not-found') {
    return (
      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-[820px] px-5 sm:px-8 text-center">
          <p className="text-xs font-bold tracking-[0.16em] uppercase text-[#525252]">404</p>
          <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-[#101010] sm:text-5xl">
            Page Not Found
          </h1>
          <p className="mt-4 text-base text-[#525252]">
            The page you requested could not be found. Explore EvideNow School, EvideNow Transit, or
            return to the homepage.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              className="rounded-xl bg-[#101010] px-6 py-3.5 text-sm font-bold text-white hover:bg-neutral-800 transition-colors"
            >
              Return Home
            </a>
            <a
              href="/school-bus-tracking"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/school-bus-tracking');
              }}
              className="rounded-xl bg-[#FFCC00] px-6 py-3.5 text-sm font-extrabold text-[#101010] hover:bg-[#F2C000] transition-colors"
            >
              EvideNow School
            </a>
            <a
              href="/private-bus-tracking"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/private-bus-tracking');
              }}
              className="rounded-xl border border-neutral-300 bg-white px-6 py-3.5 text-sm font-bold text-[#101010] hover:bg-neutral-100 transition-colors"
            >
              EvideNow Transit
            </a>
          </div>
        </div>
      </section>
    );
  }

  if (routeId === 'about') {
    const route = resolveSeoRoute('/about')!;
    return (
      <div className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <Breadcrumbs items={route.breadcrumbs} onNavigate={onNavigate} />

          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="text-xs font-bold tracking-[0.16em] uppercase text-[#525252]">
                About EvideNow · Codeless Technologies
              </p>
              <h1 className="mt-3 text-[clamp(2.1rem,4vw,3.5rem)] font-extrabold leading-[1.06] tracking-[-0.03em] text-[#101010]">
                {route.h1}
              </h1>
              <p className="mt-5 text-base leading-relaxed text-[#404040] sm:text-lg">
                EvideNow is a transportation platform created by Codeless Technologies in Kochi,
                Kerala. Our goal is straightforward: eliminate the daily uncertainty of waiting at
                school gates and bus stops without introducing complicated tools.
              </p>
              <p className="mt-4 text-base leading-relaxed text-[#404040]">
                We serve two distinct everyday transportation needs under one recognizable brand:
                EvideNow School for educational institutions and families, and EvideNow Transit for
                private stage-carriage operators and commuters.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href="/school-bus-tracking"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/school-bus-tracking');
                  }}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#101010] px-5 py-3 text-sm font-bold text-white hover:bg-neutral-800"
                >
                  <span>EvideNow School</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href="/private-bus-tracking"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/private-bus-tracking');
                  }}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#FFCC00] px-5 py-3 text-sm font-extrabold text-[#101010] hover:bg-[#F2C000]"
                >
                  <span>EvideNow Transit</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-3xl border border-neutral-200 bg-[#F3F4F6]">
                <img
                  src={ASSETS.aboutEcosystem}
                  alt="Isometric 3D illustration of Kerala school and private bus transportation ecosystem"
                  width={1200}
                  height={896}
                  className="block w-full aspect-[4/3] object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (routeId === 'contact') {
    const route = resolveSeoRoute('/contact')!;
    return (
      <div className="bg-[#F3F4F6] pt-10">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <Breadcrumbs items={route.breadcrumbs} onNavigate={onNavigate} />
          <h1 className="text-[clamp(2.1rem,4vw,3.4rem)] font-extrabold leading-[1.06] tracking-[-0.03em] text-[#101010]">
            {route.h1}
          </h1>
        </div>
        <ContactSection
          selectedCategory={selectedCategory}
          categorySelectionTrigger={categorySelectionTrigger}
          onOpenLegalDoc={onOpenLegalDoc}
        />
      </div>
    );
  }

  if (routeId === 'privacy' || routeId === 'terms') {
    const path = routeId === 'privacy' ? '/privacy' : '/terms';
    const route = resolveSeoRoute(path)!;
    const doc = LEGAL_DOCUMENTS[routeId];
    return (
      <div className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-[900px] px-5 sm:px-8">
          <Breadcrumbs items={route.breadcrumbs} onNavigate={onNavigate} />
          <p className="text-xs font-bold uppercase tracking-wider text-[#525252]">
            EvideNow · Updated {doc.updated}
          </p>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[#101010] sm:text-4xl">
            {route.h1}
          </h1>

          <div className="mt-8 space-y-8 border-t border-neutral-200 pt-8">
            {doc.sections.map((sec) => (
              <section key={sec.heading}>
                <h2 className="text-xl font-extrabold text-[#101010]">{sec.heading}</h2>
                <p className="mt-2 text-base leading-relaxed text-[#404040]">{sec.body}</p>
              </section>
            ))}

            {routeId === 'privacy' && (
              <section>
                <h2 className="text-xl font-extrabold text-[#101010]">
                  {LEGAL_DOCUMENTS['data-protection'].title}
                </h2>
                <div className="mt-3 space-y-4">
                  {LEGAL_DOCUMENTS['data-protection'].sections.map((s) => (
                    <div key={s.heading}>
                      <h3 className="text-base font-extrabold text-[#101010]">{s.heading}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-[#404040]">{s.body}</p>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>
        </div>
      </div>
    );
  }

  // Regional Kerala pages (/locations/kochi, /locations/thrissur, /locations/kozhikode)
  const locPath =
    routeId === 'location-kochi'
      ? '/locations/kochi'
      : routeId === 'location-thrissur'
        ? '/locations/thrissur'
        : '/locations/kozhikode';
  const route = resolveSeoRoute(locPath)!;
  const info = LOCATION_DETAILS[routeId];

  return (
    <div className="bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <Breadcrumbs items={route.breadcrumbs} onNavigate={onNavigate} />

        <div className="max-w-3xl">
          <p className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider uppercase text-[#525252]">
            <MapPin className="h-3.5 w-3.5 text-[#101010]" aria-hidden="true" />
            <span>
              {info.city}, {info.district} · {info.availabilityLabel}
            </span>
          </p>
          <h1 className="mt-3 text-[clamp(2rem,3.8vw,3.3rem)] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#101010]">
            {route.h1}
          </h1>
          <p className="mt-5 text-base leading-relaxed text-[#404040] sm:text-lg">{info.intro}</p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {info.priorities.map((item, idx) => (
            <div key={item} className="rounded-2xl border border-neutral-200 bg-[#F3F4F6] p-6">
              <span className="text-xs font-bold text-[#525252] tabular-nums">0{idx + 1}</span>
              <p className="mt-2 text-sm font-semibold leading-relaxed text-[#101010]">{item}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 rounded-3xl border border-neutral-200 bg-[#FFCC00] p-8">
          <h2 className="text-2xl font-extrabold text-[#101010]">
            Schedule an EvideNow demo in {info.city}
          </h2>
          <p className="mt-2 max-w-2xl text-sm font-medium text-[#101010]/85">
            Share your school bus fleet or stage-carriage corridor details so our team can walk you
            through onboarding without fabricated claims or guesswork.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onBookDemo('School Transportation')}
              className="rounded-xl bg-[#101010] px-5 py-3 text-sm font-bold text-white hover:bg-neutral-800 cursor-pointer"
            >
              School Transport Enquiry
            </button>
            <button
              type="button"
              onClick={() => onBookDemo('Private Bus Transportation')}
              className="rounded-xl bg-white px-5 py-3 text-sm font-extrabold text-[#101010] hover:bg-neutral-100 cursor-pointer"
            >
              Private Bus Operator Enquiry
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
