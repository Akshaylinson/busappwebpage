import { useState } from 'react';
import { ArrowRight, Bus, Clock, MapPin, Navigation, Search } from 'lucide-react';
import {
  ASSETS,
  ILLUSTRATIVE_TRANSIT_CORRIDORS,
  TRANSIT_OPERATOR_FEATURES,
  TRANSIT_PASSENGER_FEATURES,
} from '../data/landingContent';
import type { EnquiryCategory } from '../lib/enquiryValidation';

interface TransitSectionProps {
  onSelectCategory: (category: EnquiryCategory) => void;
  onNavigate?: (path: string) => void;
}

export function TransitSection({ onSelectCategory, onNavigate }: TransitSectionProps) {
  const [selectedCorridorId, setSelectedCorridorId] = useState<string>(
    ILLUSTRATIVE_TRANSIT_CORRIDORS[0].id
  );
  const [imgError, setImgError] = useState(false);

  const activeCorridor =
    ILLUSTRATIVE_TRANSIT_CORRIDORS.find((c) => c.id === selectedCorridorId) ??
    ILLUSTRATIVE_TRANSIT_CORRIDORS[0];

  return (
    <section id="transit" className="bg-[#101010] py-20 sm:py-28 text-white">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        {/* Section 06A: Public Transportation Intro */}
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-xs font-bold tracking-[0.16em] uppercase text-[#FFCC00]">
              EvideNow Transit
            </p>
            <h2 className="mt-3 text-[clamp(2.1rem,4vw,3.4rem)] font-extrabold leading-[1.06] tracking-[-0.03em] text-white text-balance">
              Your bus stop.
              <br />
              Not your waiting room.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-base leading-relaxed text-neutral-300 sm:text-lg">
              Whether you&apos;re travelling to work, college or home, EvideNow helps you stay
              informed about your everyday bus journeys. Find participating buses, view routes and
              track their live locations from your phone.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onSelectCategory('Private Bus Transportation')}
                className="group inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-[#FFCC00] px-5 py-3 text-sm font-extrabold text-[#101010] hover:bg-[#F2C000] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFCC00]"
              >
                <span>Register Your Bus Service</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </button>
              <a
                href="/private-bus-tracking"
                onClick={(e) => {
                  if (onNavigate) {
                    e.preventDefault();
                    onNavigate('/private-bus-tracking');
                  }
                }}
                className="text-sm font-bold text-[#FFCC00] underline underline-offset-4 hover:text-white"
              >
                Private bus tracking guide
              </a>
            </div>
          </div>
        </div>

        {/* Transit Product Visual */}
        <div className="mt-12 overflow-hidden rounded-3xl border border-neutral-800 bg-neutral-900">
          {!imgError ? (
            <img
              src={ASSETS.transitProduct}
              alt="Contemporary Kerala private stage-carriage passenger bus with live mobile bus tracking and operator schedule overview"
              width={1376}
              height={768}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="block w-full aspect-[16/9] object-cover"
            />
          ) : (
            <div className="flex aspect-[16/9] w-full flex-col items-center justify-center bg-neutral-900 p-8 text-center">
              <Bus className="h-12 w-12 text-[#FFCC00]" aria-hidden="true" />
              <p className="mt-3 text-base font-bold text-white">
                EvideNow Transit — Kerala Stage-Carriage Mobility
              </p>
            </div>
          )}
        </div>

        {/* Section 06B: Features for Passengers */}
        <div className="mt-20">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-bold tracking-[0.16em] uppercase text-[#FFCC00]">
                For Passengers
              </p>
              <h3 className="mt-2.5 text-2xl font-extrabold tracking-tight text-white sm:text-4xl">
                Spend less time waiting.
              </h3>
              <p className="mt-3 text-base leading-relaxed text-neutral-300">
                Find your bus. Track it live. See participating buses and follow their current
                location across daily routes.
              </p>

              {/* 4 Passenger Feature Cards */}
              <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {TRANSIT_PASSENGER_FEATURES.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-neutral-800 bg-neutral-900/90 p-5"
                  >
                    <h4 className="text-base font-extrabold text-white">{item.title}</h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-neutral-400">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Interactive Corridor & Stop Explorer Preview */}
            <div className="lg:col-span-7">
              <div className="rounded-3xl border border-neutral-800 bg-neutral-900 p-6 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-neutral-800 pb-5">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-neutral-400">
                      Illustrative passenger route preview
                    </p>
                    <h4 className="mt-1 text-lg font-extrabold text-white">
                      Explore participating routes and stops
                    </h4>
                  </div>
                  <Search className="h-5 w-5 text-[#FFCC00]" aria-hidden="true" />
                </div>

                {/* Route selector buttons */}
                <div
                  role="group"
                  aria-label="Sample Kerala bus corridors"
                  className="mt-5 flex flex-wrap gap-2"
                >
                  {ILLUSTRATIVE_TRANSIT_CORRIDORS.map((corridor) => {
                    const active = corridor.id === activeCorridor.id;
                    return (
                      <button
                        key={corridor.id}
                        type="button"
                        onClick={() => setSelectedCorridorId(corridor.id)}
                        className={`rounded-xl px-3.5 py-2 text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                          active
                            ? 'bg-[#FFCC00] text-[#101010]'
                            : 'border border-neutral-700 bg-neutral-800 text-neutral-200 hover:bg-neutral-700'
                        }`}
                      >
                        {corridor.corridor}
                      </button>
                    );
                  })}
                </div>

                {/* Selected Corridor Details */}
                <div className="mt-6 rounded-2xl border border-neutral-800 bg-[#101010] p-5">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <p className="text-xs font-semibold text-neutral-400">
                        {activeCorridor.busName}
                      </p>
                      <p className="mt-1 text-xl font-extrabold text-white">
                        {activeCorridor.corridor}
                      </p>
                    </div>
                    <div className="text-left sm:text-right">
                      <p className="text-xs text-neutral-400">Next stop · {activeCorridor.nextStop}</p>
                      <p className="mt-0.5 inline-flex items-center gap-1.5 text-lg font-extrabold text-[#FFCC00] tabular-nums">
                        <Clock className="h-4 w-4" aria-hidden="true" />
                        <span>{activeCorridor.eta}</span>
                      </p>
                    </div>
                  </div>

                  {/* Scheduled Stops Timeline */}
                  <div className="mt-6 border-t border-neutral-800 pt-5">
                    <p className="text-xs font-bold uppercase tracking-wider text-neutral-400">
                      Scheduled stops along route
                    </p>
                    <ol className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-5">
                      {activeCorridor.stops.map((stop, idx) => {
                        const isNext = stop.includes(activeCorridor.nextStop.split(' ')[0]);
                        return (
                          <li key={stop} className="flex items-start gap-2.5 sm:block">
                            <span
                              className={`mt-1 inline-flex h-5 w-5 items-center justify-center rounded-full text-[11px] font-extrabold tabular-nums shrink-0 ${
                                isNext
                                  ? 'bg-[#FFCC00] text-[#101010]'
                                  : 'border border-neutral-700 bg-neutral-900 text-neutral-300'
                              }`}
                            >
                              {idx + 1}
                            </span>
                            <span
                              className={`sm:mt-2 block text-xs leading-snug ${
                                isNext ? 'font-bold text-[#FFCC00]' : 'font-medium text-neutral-300'
                              }`}
                            >
                              {stop}
                            </span>
                          </li>
                        );
                      })}
                    </ol>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 text-xs text-neutral-400">
                  <span className="inline-flex items-center gap-1.5">
                    <Navigation className="h-3.5 w-3.5 text-[#FFCC00]" aria-hidden="true" />
                    <span>Available in English and Malayalam</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-[#FFCC00]" aria-hidden="true" />
                    <span>Timetables & stop visibility</span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Section 06C: Features for Private Bus Operators */}
        <div className="mt-20 border-t border-neutral-800 pt-16">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-bold tracking-[0.16em] uppercase text-[#FFCC00]">
                For Private Bus Operators
              </p>
              <h3 className="mt-2.5 text-2xl font-extrabold tracking-tight text-white sm:text-4xl">
                Run your buses. Stay in control.
              </h3>
              <p className="mt-3 text-base leading-relaxed text-neutral-300">
                Manage vehicles, routes, drivers and daily journeys through one connected platform.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onSelectCategory('Private Bus Transportation')}
                className="group inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-neutral-700 bg-neutral-900 px-6 py-3.5 text-sm font-extrabold text-white hover:border-[#FFCC00] hover:text-[#FFCC00] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFCC00]"
              >
                <span>Register Your Bus Service</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </button>
              <a
                href="/bus-fleet-management"
                onClick={(e) => {
                  if (onNavigate) {
                    e.preventDefault();
                    onNavigate('/bus-fleet-management');
                  }
                }}
                className="text-sm font-bold text-[#FFCC00] underline underline-offset-4 hover:text-white"
              >
                Operator fleet software
              </a>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {TRANSIT_OPERATOR_FEATURES.map((item, idx) => (
              <div
                key={item.title}
                className="rounded-2xl border border-neutral-800 bg-neutral-900/70 p-6"
              >
                <span className="text-xs font-bold text-[#FFCC00] tabular-nums">
                  0{idx + 1}
                </span>
                <h4 className="mt-2.5 text-base font-extrabold text-white">{item.title}</h4>
                <p className="mt-1.5 text-sm leading-relaxed text-neutral-400">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
