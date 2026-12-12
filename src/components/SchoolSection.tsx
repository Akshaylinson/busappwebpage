import { useState } from 'react';
import {
  ArrowRight,
  Bell,
  Clock,
  Globe,
  Link2,
  MapPin,
  MessageSquare,
  Monitor,
  Route,
  Users,
} from 'lucide-react';
import {
  ASSETS,
  ILLUSTRATIVE_SCHOOL_FLEET,
  SCHOOL_MANAGEMENT_FEATURES,
} from '../data/landingContent';
import type { EnquiryCategory } from '../lib/enquiryValidation';

interface SchoolSectionProps {
  onSelectCategory: (category: EnquiryCategory) => void;
  onNavigate?: (path: string) => void;
}

export function SchoolSection({ onSelectCategory, onNavigate }: SchoolSectionProps) {
  const [parentLang, setParentLang] = useState<'en' | 'ml'>('en');
  const [imgError, setImgError] = useState(false);

  return (
    <section id="school" className="bg-[#F3F4F6] py-20 sm:py-28">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        {/* Section 05A: School Introduction */}
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-xs font-bold tracking-[0.16em] uppercase text-[#525252]">
              EvideNow School
            </p>
            <h2 className="mt-3 text-[clamp(2.1rem,4vw,3.4rem)] font-extrabold leading-[1.06] tracking-[-0.03em] text-[#101010] text-balance">
              School journeys.
              <br />
              Without the guesswork.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-base leading-relaxed text-[#404040] sm:text-lg">
              A better school transportation experience for everyone. Parents can stay informed
              about their school bus, while schools can monitor and manage their transportation
              operations in one place.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onSelectCategory('School Transportation')}
                className="group inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-[#101010] px-5 py-3 text-sm font-bold text-white hover:bg-neutral-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#101010]"
              >
                <span>Bring EvideNow to Your School</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </button>
              <a
                href="/school-bus-tracking"
                onClick={(e) => {
                  if (onNavigate) {
                    e.preventDefault();
                    onNavigate('/school-bus-tracking');
                  }
                }}
                className="text-sm font-bold text-[#101010] underline underline-offset-4 hover:text-neutral-700"
              >
                School tracking guide
              </a>
            </div>
          </div>
        </div>

        {/* School Product Visual */}
        <div className="mt-12 overflow-hidden rounded-3xl border border-neutral-200 bg-white">
          {!imgError ? (
            <img
              src={ASSETS.schoolProduct}
              alt="EvideNow School desktop fleet management dashboard and parent live tracking smartphone interface"
              width={1376}
              height={768}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="block w-full aspect-[16/9] object-cover"
            />
          ) : (
            <div className="flex aspect-[16/9] w-full flex-col items-center justify-center bg-neutral-100 p-8 text-center">
              <Monitor className="h-12 w-12 text-[#101010]" aria-hidden="true" />
              <p className="mt-3 text-base font-bold text-[#101010]">
                EvideNow School Dashboard & Parent Tracking
              </p>
            </div>
          )}
        </div>

        {/* Section 05B: Features for Parents (Bento Grid) */}
        <div className="mt-20">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-[0.16em] uppercase text-[#525252]">
              For Parents
            </p>
            <h3 className="mt-2.5 text-2xl font-extrabold tracking-tight text-[#101010] sm:text-4xl">
              Less waiting. Less worrying.
            </h3>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-6">
            {/* Bento 1 (Wide): Live Tracking */}
            <div className="flex flex-col justify-between rounded-3xl border border-neutral-200 bg-white p-7 md:col-span-4">
              <div>
                <div className="flex items-center justify-between gap-4">
                  <h4 className="text-xl font-extrabold tracking-tight text-[#101010]">
                    Know where your school bus is.
                  </h4>
                  <MapPin className="h-5 w-5 text-[#101010] shrink-0" aria-hidden="true" />
                </div>
                <p className="mt-2 max-w-lg text-sm leading-relaxed text-[#525252]">
                  Follow the bus location in real time, right from your phone, with clear journey
                  start and completion status.
                </p>
              </div>

              {/* Clean illustrative live tracking frame */}
              <div className="mt-6 rounded-2xl bg-[#101010] p-5 text-white">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-neutral-800 pb-3.5">
                  <div>
                    <p className="text-xs font-semibold text-neutral-400">EvideNow School</p>
                    <p className="mt-0.5 text-sm font-bold text-white">
                      Your bus is approaching.
                    </p>
                  </div>
                  <span className="text-xs font-bold text-[#FFCC00] tabular-nums">
                    Morning Route · Active
                  </span>
                </div>

                {/* SVG Route Line Visual */}
                <div className="mt-5">
                  <svg
                    viewBox="0 0 420 68"
                    fill="none"
                    aria-hidden="true"
                    className="w-full h-16"
                  >
                    <path
                      d="M24 44 C 110 44, 150 18, 235 22 C 300 25, 345 44, 396 34"
                      stroke="#333333"
                      strokeWidth="4"
                      strokeLinecap="round"
                    />
                    <path
                      d="M24 44 C 110 44, 150 18, 235 22"
                      stroke="#FFCC00"
                      strokeWidth="4"
                      strokeLinecap="round"
                    />
                    <circle cx="24" cy="44" r="6" fill="#FFFFFF" />
                    <circle cx="235" cy="22" r="9" fill="#FFCC00" />
                    <circle cx="235" cy="22" r="3.5" fill="#101010" />
                    <circle cx="396" cy="34" r="6" stroke="#FFCC00" strokeWidth="3" fill="#101010" />
                  </svg>
                  <div className="mt-1 flex items-center justify-between text-xs text-neutral-400">
                    <span>School Gate</span>
                    <span className="font-semibold text-[#FFCC00]">Near Edappally Toll</span>
                    <span>Your Pickup Stop</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Bento 2: Arrival Estimates */}
            <div className="flex flex-col justify-between rounded-3xl border border-neutral-200 bg-[#FFCC00] p-7 md:col-span-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-[#101010]/80">
                  Illustrative arrival
                </span>
                <Clock className="h-5 w-5 text-[#101010]" aria-hidden="true" />
              </div>

              <div className="my-6">
                <p className="text-5xl font-extrabold tracking-tight text-[#101010] tabular-nums">
                  5 min
                </p>
                <p className="mt-1 text-xs font-semibold text-[#101010]/75">
                  Illustrative estimated arrival
                </p>
              </div>

              <div>
                <h4 className="text-lg font-extrabold text-[#101010]">Be ready on time.</h4>
                <p className="mt-1.5 text-sm leading-relaxed text-[#101010]/85">
                  Plan your pickup without unnecessary waiting at the gate or junction.
                </p>
              </div>
            </div>

            {/* Bento 3: WhatsApp Updates */}
            <div className="flex flex-col justify-between rounded-3xl border border-neutral-200 bg-white p-7 md:col-span-2">
              <div>
                <div className="flex items-center justify-between">
                  <h4 className="text-lg font-extrabold text-[#101010]">WhatsApp updates</h4>
                  <MessageSquare className="h-5 w-5 text-[#101010]" aria-hidden="true" />
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[#525252]">
                  Receive journey information, trip start alerts, and service notifications directly
                  on WhatsApp.
                </p>
              </div>

              <div className="mt-6 rounded-2xl border border-neutral-200 bg-[#F3F4F6] p-4 text-xs">
                <p className="font-bold text-[#101010]">EvideNow School Alert</p>
                <p className="mt-1.5 leading-relaxed text-[#404040]">
                  Morning Bus KL-07-S12 has started its route. Open your live tracking link to
                  view arrival updates.
                </p>
              </div>
            </div>

            {/* Bento 4: No extra app needed */}
            <div className="flex flex-col justify-between rounded-3xl border border-neutral-200 bg-white p-7 md:col-span-2">
              <div>
                <div className="flex items-center justify-between">
                  <h4 className="text-lg font-extrabold text-[#101010]">No extra app needed.</h4>
                  <Link2 className="h-5 w-5 text-[#101010]" aria-hidden="true" />
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[#525252]">
                  Access your tracking link directly from your mobile browser with zero extra
                  downloads.
                </p>
              </div>

              <div className="mt-6 rounded-2xl border border-neutral-200 bg-[#F3F4F6] p-4">
                <p className="text-xs font-bold text-[#101010]">Browser tracking link</p>
                <p className="mt-1.5 font-mono text-xs text-[#404040] truncate">
                  evidenow.in/track/school-route-04
                </p>
              </div>
            </div>

            {/* Bento 5: Bilingual English & Malayalam + Notifications */}
            <div className="flex flex-col justify-between rounded-3xl border border-neutral-200 bg-white p-7 md:col-span-2">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h4 className="text-lg font-extrabold text-[#101010]">English & Malayalam.</h4>
                  <Globe className="h-5 w-5 text-[#101010] shrink-0" aria-hidden="true" />
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[#525252]">
                  Designed to be accessible and easy to understand for every family member.
                </p>
              </div>

              <div className="mt-5">
                <div
                  role="group"
                  aria-label="Preview parent update language"
                  className="inline-flex rounded-xl bg-[#F3F4F6] p-1"
                >
                  <button
                    type="button"
                    onClick={() => setParentLang('en')}
                    className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                      parentLang === 'en'
                        ? 'bg-[#101010] text-white'
                        : 'text-[#525252] hover:text-[#101010]'
                    }`}
                  >
                    English
                  </button>
                  <button
                    type="button"
                    onClick={() => setParentLang('ml')}
                    className={`font-malayalam rounded-lg px-3 py-1.5 text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                      parentLang === 'ml'
                        ? 'bg-[#101010] text-white'
                        : 'text-[#525252] hover:text-[#101010]'
                    }`}
                  >
                    മലയാളം
                  </button>
                </div>

                <div className="mt-3 rounded-2xl border border-neutral-200 bg-[#F3F4F6] p-3.5 text-xs text-[#101010]">
                  {parentLang === 'en' ? (
                    <p className="leading-relaxed font-medium">
                      Bus KL-07-S12 is 5 minutes from your stop. Service running on schedule.
                    </p>
                  ) : (
                    <p className="font-malayalam leading-relaxed font-semibold">
                      KL-07-S12 ബസ് 5 മിനിറ്റിനുള്ളിൽ നിങ്ങളുടെ സ്റ്റോപ്പിൽ എത്തും. യാത്ര സമയബന്ധിതമായി തുടരുന്നു.
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Section 05C: Features for School Management */}
        <div className="mt-20 border-t border-neutral-300 pt-16">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            {/* Left: Overview & Illustrative Fleet Dashboard */}
            <div className="lg:col-span-5">
              <p className="text-xs font-bold tracking-[0.16em] uppercase text-[#525252]">
                For Schools
              </p>
              <h3 className="mt-2.5 text-2xl font-extrabold tracking-tight text-[#101010] sm:text-4xl">
                Every bus. One dashboard.
              </h3>
              <p className="mt-3 text-base leading-relaxed text-[#404040]">
                Manage your school&apos;s entire transportation operation without unnecessary
                complexity.
              </p>

              {/* Illustrative Fleet Overview Card */}
              <div className="mt-8 rounded-3xl border border-neutral-200 bg-white p-6">
                <div className="flex items-center justify-between border-b border-neutral-100 pb-4">
                  <div>
                    <p className="text-sm font-extrabold text-[#101010]">EvideNow School</p>
                    <p className="text-xs text-[#525252]">Illustrative fleet management dashboard</p>
                  </div>
                  <Bell className="h-4 w-4 text-[#525252]" aria-hidden="true" />
                </div>

                <div className="mt-5 grid grid-cols-3 gap-3 text-left">
                  <div className="rounded-2xl bg-[#F3F4F6] p-3.5">
                    <p className="text-[11px] font-semibold text-[#525252]">Total buses</p>
                    <p className="mt-1 text-2xl font-extrabold text-[#101010] tabular-nums">12</p>
                  </div>
                  <div className="rounded-2xl bg-[#FFCC00] p-3.5">
                    <p className="text-[11px] font-semibold text-[#101010]/80">Active journeys</p>
                    <p className="mt-1 text-2xl font-extrabold text-[#101010] tabular-nums">08</p>
                  </div>
                  <div className="rounded-2xl bg-[#F3F4F6] p-3.5">
                    <p className="text-[11px] font-semibold text-[#525252]">Scheduled</p>
                    <p className="mt-1 text-2xl font-extrabold text-[#101010] tabular-nums">04</p>
                  </div>
                </div>

                <div className="mt-5 divide-y divide-neutral-100">
                  {ILLUSTRATIVE_SCHOOL_FLEET.map((item) => (
                    <div
                      key={item.busCode}
                      className="flex items-center justify-between gap-3 py-3 text-xs"
                    >
                      <div className="min-w-0">
                        <p className="font-bold text-[#101010] truncate">{item.route}</p>
                        <p className="mt-0.5 text-[#525252] tabular-nums">
                          {item.busCode} · {item.students} students
                        </p>
                      </div>
                      <div className="text-right shrink-0">
                        <p className="font-bold text-[#101010]">{item.status}</p>
                        <p className="mt-0.5 text-[#525252] tabular-nums">{item.eta}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onSelectCategory('School Transportation')}
                  className="group inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-[#FFCC00] px-6 py-3.5 text-sm font-extrabold text-[#101010] hover:bg-[#F2C000] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#101010]"
                >
                  <span>Schedule a School Demo</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </button>
                <a
                  href="/school-transport-management"
                  onClick={(e) => {
                    if (onNavigate) {
                      e.preventDefault();
                      onNavigate('/school-transport-management');
                    }
                  }}
                  className="text-sm font-bold text-[#101010] underline underline-offset-4 hover:text-neutral-700"
                >
                  Fleet software details
                </a>
              </div>
            </div>

            {/* Right: 9 School Management Capabilities */}
            <div className="lg:col-span-7">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {SCHOOL_MANAGEMENT_FEATURES.map((feature, index) => (
                  <div
                    key={feature.title}
                    className="rounded-2xl border border-neutral-200 bg-white p-5"
                  >
                    <span className="text-xs font-bold text-[#525252] tabular-nums">
                      0{index + 1}
                    </span>
                    <h4 className="mt-2 text-base font-extrabold text-[#101010]">
                      {feature.title}
                    </h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#525252]">
                      {feature.description}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-6 rounded-2xl border border-neutral-200 bg-white px-6 py-4 text-sm text-[#404040]">
                <span className="inline-flex items-center gap-2 font-semibold text-[#101010]">
                  <Route className="h-4 w-4" aria-hidden="true" />
                  <span>Morning & afternoon routes</span>
                </span>
                <span className="inline-flex items-center gap-2 font-semibold text-[#101010]">
                  <Users className="h-4 w-4" aria-hidden="true" />
                  <span>Coordinators, drivers & parents aligned</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
