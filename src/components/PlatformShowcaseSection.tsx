import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Check, MapPin, Navigation, Smartphone, Monitor } from 'lucide-react';
import { PLATFORM_PERSPECTIVES, type PlatformPerspective } from '../data/landingContent';
import { trackEvent } from '../lib/analytics';

interface PlatformShowcaseSectionProps {
  activeTab: PlatformPerspective['id'];
  onTabChange: (tabId: PlatformPerspective['id']) => void;
}

export function PlatformShowcaseSection({
  activeTab,
  onTabChange,
}: PlatformShowcaseSectionProps) {
  const shouldReduceMotion = useReducedMotion();
  const [driverTripStarted, setDriverTripStarted] = useState(true);

  const activePerspective =
    PLATFORM_PERSPECTIVES.find((p) => p.id === activeTab) ?? PLATFORM_PERSPECTIVES[0];

  return (
    <section id="platform" className="hidden sm:block bg-[#F3F4F6] py-20 sm:py-28">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-[0.16em] uppercase text-[#525252]">
              Designed for everyone
            </p>
            <h2 className="mt-3 text-[clamp(2rem,3.6vw,3.1rem)] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#101010] text-balance">
              One platform. Every perspective.
            </h2>
          </div>

          {/* Accessible Tab Switcher */}
          <div
            role="tablist"
            aria-label="Platform perspectives"
            className="inline-flex flex-wrap gap-1.5 rounded-2xl border border-neutral-200 bg-white p-1.5"
          >
            {PLATFORM_PERSPECTIVES.map((perspective) => {
              const selected = perspective.id === activePerspective.id;
              return (
                <button
                  key={perspective.id}
                  type="button"
                  role="tab"
                  id={`tab-${perspective.id}`}
                  aria-selected={selected}
                  aria-controls={`panel-${perspective.id}`}
                  onClick={() => {
                    onTabChange(perspective.id);
                    if (perspective.id === 'passengers') {
                      trackEvent('passenger_app_click', { placement: 'platform_tab' });
                    } else if (perspective.id === 'drivers') {
                      trackEvent('driver_app_click', { placement: 'platform_tab' });
                    }
                  }}
                  className={`min-h-[40px] rounded-xl px-4 py-2 text-sm font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#101010] ${
                    selected
                      ? 'bg-[#101010] text-white'
                      : 'text-[#525252] hover:bg-[#F3F4F6] hover:text-[#101010]'
                  }`}
                >
                  {perspective.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Tab Panel */}
        <div
          role="tabpanel"
          id={`panel-${activePerspective.id}`}
          aria-labelledby={`tab-${activePerspective.id}`}
          className="mt-10 rounded-3xl border border-neutral-200 bg-white p-7 sm:p-10 lg:p-12"
        >
          <motion.div
            key={activePerspective.id}
            initial={shouldReduceMotion ? false : { opacity: 0.9, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.14, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12"
          >
              {/* Left Explanation */}
              <div className="lg:col-span-5">
                <p className="text-xs font-bold tracking-[0.14em] uppercase text-[#525252]">
                  {activePerspective.interfaceType}
                </p>
                <h3 className="mt-3 text-2xl font-extrabold tracking-tight text-[#101010] sm:text-3xl">
                  {activePerspective.headline}
                </h3>
                <p className="mt-4 text-base leading-relaxed text-[#404040]">
                  {activePerspective.description}
                </p>

                <ul className="mt-7 space-y-3 border-t border-neutral-200 pt-6">
                  {activePerspective.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-3 text-sm font-semibold text-[#101010]"
                    >
                      <span className="inline-flex h-6 w-6 items-center justify-center rounded-lg bg-[#FFCC00] text-[#101010] shrink-0">
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Right Tailored Product Interface Preview */}
              <div className="lg:col-span-7">
                {activePerspective.id === 'passengers' && (
                  <div className="rounded-3xl bg-[#101010] p-6 sm:p-8 text-white">
                    <div className="mx-auto max-w-sm rounded-3xl border border-neutral-800 bg-neutral-950 p-5">
                      <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
                        <span className="text-xs font-bold text-[#FFCC00]">EvideNow Transit</span>
                        <Smartphone className="h-4 w-4 text-neutral-400" aria-hidden="true" />
                      </div>
                      <div className="mt-4 rounded-2xl bg-neutral-900 p-3.5">
                        <p className="text-[11px] font-semibold text-neutral-400">
                          Destination search
                        </p>
                        <p className="mt-1 text-sm font-bold text-white">
                          Ernakulam South → Kakkanad
                        </p>
                      </div>
                      <div className="mt-4 space-y-2.5">
                        <div className="flex items-center justify-between rounded-2xl bg-[#FFCC00] p-3.5 text-[#101010]">
                          <div>
                            <p className="text-xs font-extrabold">City Stage · KL-07-CD-4102</p>
                            <p className="mt-0.5 text-[11px] font-semibold">
                              Approaching Kaloor Stop
                            </p>
                          </div>
                          <span className="text-sm font-extrabold tabular-nums">4 min</span>
                        </div>
                        <div className="flex items-center justify-between rounded-2xl border border-neutral-800 bg-neutral-900 p-3.5">
                          <div>
                            <p className="text-xs font-bold text-white">
                              Metro Feeder · KL-07-AB-1190
                            </p>
                            <p className="mt-0.5 text-[11px] text-neutral-400">
                              Departed MG Road
                            </p>
                          </div>
                          <span className="text-sm font-bold text-neutral-200 tabular-nums">
                            11 min
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {activePerspective.id === 'parents' && (
                  <div className="rounded-3xl bg-[#F3F4F6] p-6 sm:p-8 border border-neutral-200">
                    <div className="mx-auto max-w-sm rounded-3xl border border-neutral-200 bg-white p-5">
                      <div className="flex items-center justify-between border-b border-neutral-100 pb-3">
                        <span className="text-xs font-bold text-[#101010]">
                          evidenow.in/track/parent
                        </span>
                        <span className="text-xs font-bold text-[#525252]">Browser View</span>
                      </div>
                      <div className="mt-4 rounded-2xl bg-[#FFCC00] p-4 text-[#101010]">
                        <p className="text-xs font-bold uppercase tracking-wider opacity-80">
                          School Bus Route 04
                        </p>
                        <p className="mt-1 text-2xl font-extrabold tabular-nums">
                          Arriving in 5 min
                        </p>
                        <p className="mt-1 text-xs font-semibold">
                          Morning Pickup · Journey in progress
                        </p>
                      </div>
                      <div className="mt-4 rounded-2xl border border-neutral-200 bg-[#F3F4F6] p-4">
                        <p className="text-xs font-bold text-[#101010]">
                          WhatsApp Journey Update
                        </p>
                        <p className="mt-1.5 text-xs leading-relaxed text-[#404040]">
                          Your child&apos;s school bus has crossed Edappally Junction and is heading
                          toward your stop.
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {activePerspective.id === 'drivers' && (
                  <div className="rounded-3xl bg-[#101010] p-6 sm:p-8 text-white">
                    <div className="mx-auto max-w-sm rounded-3xl border border-neutral-800 bg-neutral-950 p-5">
                      <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
                        <span className="text-xs font-bold text-[#FFCC00]">EvideNow Driver</span>
                        <Navigation className="h-4 w-4 text-[#FFCC00]" aria-hidden="true" />
                      </div>
                      <div className="mt-4">
                        <p className="text-xs text-neutral-400">Assigned Trip</p>
                        <p className="mt-1 text-base font-extrabold text-white">
                          Route 04 · Morning Schedule
                        </p>
                        <p className="mt-1 text-xs text-neutral-400 tabular-nums">
                          Vehicle KL-07-S12 · 07:30 Departure
                        </p>
                      </div>

                      <div className="mt-5 rounded-2xl border border-neutral-800 bg-neutral-900 p-4">
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-neutral-400">Journey state</span>
                          <span className="font-bold text-[#FFCC00]">
                            {driverTripStarted ? 'Active Trip' : 'Ready to Start'}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => setDriverTripStarted((prev) => !prev)}
                          className="mt-3 w-full rounded-xl bg-[#FFCC00] py-3 text-sm font-extrabold text-[#101010] hover:bg-[#F2C000] transition-colors cursor-pointer"
                        >
                          {driverTripStarted ? 'Complete Journey' : 'Start Journey'}
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {activePerspective.id === 'management' && (
                  <div className="rounded-3xl bg-[#F3F4F6] p-6 sm:p-8 border border-neutral-200">
                    <div className="rounded-2xl border border-neutral-200 bg-white p-5">
                      <div className="flex items-center justify-between border-b border-neutral-100 pb-3.5">
                        <div className="flex items-center gap-2">
                          <Monitor className="h-4 w-4 text-[#101010]" aria-hidden="true" />
                          <span className="text-sm font-extrabold text-[#101010]">
                            Operations Web Dashboard
                          </span>
                        </div>
                        <span className="text-xs font-semibold text-[#525252]">
                          Illustrative Overview
                        </span>
                      </div>

                      <div className="mt-4 grid grid-cols-3 gap-3">
                        <div className="rounded-xl bg-[#F3F4F6] p-3">
                          <p className="text-[11px] font-semibold text-[#525252]">Total Fleet</p>
                          <p className="mt-1 text-xl font-extrabold text-[#101010] tabular-nums">
                            12
                          </p>
                        </div>
                        <div className="rounded-xl bg-[#FFCC00] p-3">
                          <p className="text-[11px] font-semibold text-[#101010]/80">Active</p>
                          <p className="mt-1 text-xl font-extrabold text-[#101010] tabular-nums">
                            08
                          </p>
                        </div>
                        <div className="rounded-xl bg-[#F3F4F6] p-3">
                          <p className="text-[11px] font-semibold text-[#525252]">Routes</p>
                          <p className="mt-1 text-xl font-extrabold text-[#101010] tabular-nums">
                            09
                          </p>
                        </div>
                      </div>

                      <div className="mt-4 space-y-2 text-xs">
                        <div className="flex items-center justify-between rounded-xl bg-[#F3F4F6] px-3.5 py-2.5">
                          <span className="inline-flex items-center gap-2 font-bold text-[#101010]">
                            <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Route 04 · Kakkanad – Edappally</span>
                          </span>
                          <span className="font-semibold text-[#525252] tabular-nums">
                            Driver Assigned
                          </span>
                        </div>
                        <div className="flex items-center justify-between rounded-xl bg-[#F3F4F6] px-3.5 py-2.5">
                          <span className="inline-flex items-center gap-2 font-bold text-[#101010]">
                            <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Route 02 · Aluva – Kalamassery</span>
                          </span>
                          <span className="font-semibold text-[#525252] tabular-nums">
                            On Schedule
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
