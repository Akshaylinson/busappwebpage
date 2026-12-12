import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, ArrowUpRight, BusFront } from 'lucide-react';
import { useState } from 'react';
import { ASSETS } from '../data/landingContent';
import type { EnquiryCategory } from '../lib/enquiryValidation';

interface HeroSectionProps {
  onBookDemo: (category: EnquiryCategory) => void;
}

export function HeroSection({ onBookDemo }: HeroSectionProps) {
  const shouldReduceMotion = useReducedMotion();
  const [imgError, setImgError] = useState(false);

  const scrollToSolutions = () => {
    const el = document.getElementById('solutions');
    if (el) {
      el.scrollIntoView({ behavior: shouldReduceMotion ? 'auto' : 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-white pt-10 pb-16 sm:pt-14 sm:pb-24 lg:pt-16 lg:pb-28"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-12 md:gap-8 lg:gap-12">
          {/* Left Copy Column */}
          <div className="md:col-span-6">
            <p className="text-xs font-bold tracking-[0.16em] uppercase text-[#525252]">
              The smarter way to move
            </p>

            <h1 className="mt-4 text-[clamp(2.35rem,4.6vw,4.5rem)] font-extrabold leading-[1.02] tracking-[-0.035em] text-[#101010] text-balance">
              <span className="block">Your bus.</span>
              <span className="block mt-1">Your time.</span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#404040] lg:text-lg">
              EvideNow connects school transportation and private bus services through a simple live
              bus tracking and transportation management platform built for Kerala.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={scrollToSolutions}
                className="group inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-[#101010] px-6 py-3.5 text-sm font-bold text-white transition-all duration-150 hover:bg-neutral-800 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#101010]"
              >
                <span>Explore Solutions</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </button>

              <button
                type="button"
                onClick={() => onBookDemo('School Transportation')}
                className="group inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-neutral-300 bg-[#FFCC00] px-6 py-3.5 text-sm font-extrabold text-[#101010] transition-all duration-150 hover:bg-[#F2C000] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#101010]"
              >
                <span>Book a Demo</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </button>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-x-3 gap-y-1.5 border-t border-neutral-200 pt-6 text-xs font-semibold text-[#525252] lg:gap-x-4 lg:text-sm">
              <span className="whitespace-nowrap">Live tracking</span>
              <span aria-hidden="true" className="text-neutral-300">·</span>
              <span className="whitespace-nowrap">For schools</span>
              <span aria-hidden="true" className="text-neutral-300">·</span>
              <span className="whitespace-nowrap">For public transit</span>
            </div>
          </div>

          {/* Right Visual Showcase Column */}
          <div className="md:col-span-6">
            <motion.div
              initial={shouldReduceMotion ? false : { x: 16 }}
              animate={{ x: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="relative overflow-hidden rounded-3xl bg-[#FFCC00] border border-[#E6B800]"
            >
              {!imgError ? (
                <img
                  src={ASSETS.heroMobility}
                  alt="EvideNow yellow school bus, black and yellow private passenger bus, and floating smartphone showing live route tracking"
                  width={1200}
                  height={896}
                  fetchPriority="high"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="block w-full aspect-[4/3] object-cover"
                />
              ) : (
                <div className="flex aspect-[4/3] w-full flex-col items-center justify-center bg-[#FFCC00] p-8 text-center">
                  <BusFront className="h-14 w-14 text-[#101010]" aria-hidden="true" />
                  <p className="mt-4 text-lg font-extrabold text-[#101010]">
                    EvideNow Mobility Platform
                  </p>
                  <p className="mt-1 text-sm font-medium text-[#101010]/80">
                    School buses and private route buses connected live
                  </p>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
