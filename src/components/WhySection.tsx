import { WHY_EVIDENOW_POINTS } from '../data/landingContent';

export function WhySection() {
  return (
    <section id="why-evidenow" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-bold tracking-[0.16em] uppercase text-[#525252]">
            Why EvideNow?
          </p>
          <h2 className="mt-3 text-[clamp(2rem,3.6vw,3.1rem)] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#101010] text-balance">
            Better journeys. Less complexity.
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {WHY_EVIDENOW_POINTS.map((point, index) => (
            <div
              key={point.title}
              className="rounded-3xl border border-neutral-200 bg-white p-7 sm:p-8"
            >
              <span className="text-xs font-bold text-[#525252] tabular-nums">
                0{index + 1}
              </span>
              <h3 className="mt-3 text-xl font-extrabold tracking-tight text-[#101010]">
                {point.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#404040] sm:text-base">
                {point.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
