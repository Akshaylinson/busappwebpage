import { motion, useReducedMotion } from 'motion/react';
import { HOW_IT_WORKS_STEPS } from '../data/landingContent';

export function HowItWorksSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="how-it-works" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-bold tracking-[0.16em] uppercase text-[#525252]">
            Simple by design
          </p>
          <h2 className="mt-3 text-[clamp(2rem,3.6vw,3.1rem)] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#101010] text-balance">
            Connected in three simple steps.
          </h2>
        </div>

        <div className="relative mt-14">
          {/* Connecting SVG Route Line for desktop */}
          <svg
            viewBox="0 0 1000 24"
            fill="none"
            aria-hidden="true"
            className="pointer-events-none hidden md:block absolute top-6 left-[10%] w-[80%] h-6"
          >
            <line
              x1="0"
              y1="12"
              x2="1000"
              y2="12"
              stroke="#E5E7EB"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <motion.line
              x1="0"
              y1="12"
              x2="1000"
              y2="12"
              stroke="#FFCC00"
              strokeWidth="3"
              strokeLinecap="round"
              initial={shouldReduceMotion ? { pathLength: 1 } : { pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.9, ease: 'easeOut' }}
            />
          </svg>

          <div className="relative grid grid-cols-1 gap-6 md:grid-cols-3">
            {HOW_IT_WORKS_STEPS.map((item, idx) => (
              <motion.div
                key={item.step}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.35, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-3xl border border-neutral-200 bg-[#F3F4F6] p-7 sm:p-8"
              >
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FFCC00] text-base font-extrabold text-[#101010] tabular-nums">
                  {item.step}
                </div>
                <h3 className="mt-6 text-2xl font-extrabold tracking-tight text-[#101010]">
                  {item.step.replace(/^0/, '')}. {item.title}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-[#404040]">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
