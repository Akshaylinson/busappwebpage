import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Plus } from 'lucide-react';
import { FAQ_ITEMS } from '../data/landingContent';

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const shouldReduceMotion = useReducedMotion();

  const toggleIndex = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section id="faq" className="border-t border-neutral-200 bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-bold tracking-[0.16em] uppercase text-[#525252]">
              Frequently asked questions
            </p>
            <h2 className="mt-3 text-[clamp(2rem,3.6vw,3.1rem)] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#101010] text-balance">
              Everything you need to know.
            </h2>
            <p className="mt-4 max-w-md text-base leading-relaxed text-[#525252]">
              Clear answers for parents, schools, daily commuters, and private bus operators across
              Kerala.
            </p>
          </div>

          <div className="lg:col-span-7">
            <div className="divide-y divide-neutral-200 border-t border-b border-neutral-200">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openIndex === idx;
                const buttonId = `faq-btn-${idx}`;
                const panelId = `faq-panel-${idx}`;
                return (
                  <div key={item.question}>
                    <h3>
                      <button
                        id={buttonId}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => toggleIndex(idx)}
                        className="flex w-full items-center justify-between gap-4 py-5 text-left text-base font-extrabold text-[#101010] hover:text-neutral-700 transition-colors cursor-pointer sm:text-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#101010]"
                      >
                        <span>{item.question}</span>
                        <span
                          className={`inline-flex h-8 w-8 items-center justify-center rounded-full border border-neutral-200 text-[#101010] shrink-0 transition-transform duration-200 ${
                            isOpen ? 'rotate-45 bg-[#FFCC00] border-[#FFCC00]' : 'bg-white'
                          }`}
                          aria-hidden="true"
                        >
                          <Plus className="h-4 w-4" />
                        </span>
                      </button>
                    </h3>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={panelId}
                          role="region"
                          aria-labelledby={buttonId}
                          initial={shouldReduceMotion ? false : { height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={shouldReduceMotion ? undefined : { height: 0, opacity: 0 }}
                          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                          className="overflow-hidden"
                        >
                          <p className="pb-6 pr-10 text-sm leading-relaxed text-[#404040] sm:text-base">
                            {item.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
