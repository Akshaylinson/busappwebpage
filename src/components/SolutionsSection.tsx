import { ArrowRight, Bus, GraduationCap } from 'lucide-react';

interface SolutionsSectionProps {
  onNavigate?: (path: string) => void;
}

export function SolutionsSection({ onNavigate }: SolutionsSectionProps) {
  const handleSolutionClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    path: string,
    fallbackId: string
  ) => {
    e.preventDefault();
    if (onNavigate) {
      onNavigate(path);
      return;
    }
    const el = document.getElementById(fallbackId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="solutions" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-bold tracking-[0.16em] uppercase text-[#525252]">
            One platform. Two solutions.
          </p>
          <h2 className="mt-3 text-[clamp(2rem,3.6vw,3.1rem)] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#101010] text-balance">
            Built for every journey.
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Card 1: EvideNow School */}
          <a
            href="/school-bus-tracking"
            onClick={(e) => handleSolutionClick(e, '/school-bus-tracking', 'school')}
            className="group flex flex-col justify-between rounded-3xl border border-neutral-200 bg-[#F3F4F6] p-8 sm:p-10 transition-transform duration-200 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#101010]"
          >
            <div>
              <div className="flex items-center justify-between gap-4">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FFCC00] text-[#101010]">
                  <GraduationCap className="h-6 w-6" aria-hidden="true" />
                </div>
                <span className="text-xs font-bold tracking-wider uppercase text-[#525252]">
                  Parents &amp; Schools
                </span>
              </div>

              <h3 className="mt-7 text-2xl font-extrabold tracking-tight text-[#101010] sm:text-3xl">
                EvideNow School
              </h3>
              <p className="mt-3 max-w-md text-base leading-relaxed text-[#404040]">
                Connected school transportation for parents and school management.
              </p>

              {/* Clean architectural preview strip */}
              <div className="mt-8 rounded-2xl border border-neutral-200 bg-white p-5">
                <div className="flex items-center justify-between text-xs font-semibold text-[#525252]">
                  <span>Morning &amp; Evening Trips</span>
                  <span className="text-[#101010]">WhatsApp + Browser Link</span>
                </div>
                <div className="mt-4 flex items-center gap-3">
                  <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-neutral-100">
                    <div className="h-full w-2/3 rounded-full bg-[#FFCC00]" />
                  </div>
                  <span className="text-xs font-bold text-[#101010] tabular-nums">Route Active</span>
                </div>
              </div>
            </div>

            <div className="mt-8 inline-flex items-center gap-2 text-sm font-extrabold text-[#101010]">
              <span>Explore School</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </div>
          </a>

          {/* Card 2: EvideNow Transit */}
          <a
            href="/private-bus-tracking"
            onClick={(e) => handleSolutionClick(e, '/private-bus-tracking', 'transit')}
            className="group flex flex-col justify-between rounded-3xl border border-[#262626] bg-[#101010] p-8 sm:p-10 text-white transition-transform duration-200 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFCC00]"
          >
            <div>
              <div className="flex items-center justify-between gap-4">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FFCC00] text-[#101010]">
                  <Bus className="h-6 w-6" aria-hidden="true" />
                </div>
                <span className="text-xs font-bold tracking-wider uppercase text-neutral-400">
                  Commuters &amp; Operators
                </span>
              </div>

              <h3 className="mt-7 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                EvideNow Transit
              </h3>
              <p className="mt-3 max-w-md text-base leading-relaxed text-neutral-300">
                Smarter everyday travel for passengers and private bus operators.
              </p>

              {/* Clean architectural preview strip */}
              <div className="mt-8 rounded-2xl border border-neutral-800 bg-neutral-900 p-5">
                <div className="flex items-center justify-between text-xs font-semibold text-neutral-400">
                  <span>Stage-Carriage Corridors</span>
                  <span className="text-[#FFCC00]">Live Route Discovery</span>
                </div>
                <div className="mt-4 flex items-center gap-3">
                  <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-neutral-800">
                    <div className="h-full w-3/4 rounded-full bg-[#FFCC00]" />
                  </div>
                  <span className="text-xs font-bold text-white tabular-nums">Stop ETA Ready</span>
                </div>
              </div>
            </div>

            <div className="mt-8 inline-flex items-center gap-2 text-sm font-extrabold text-[#FFCC00]">
              <span>Explore Transit</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}
