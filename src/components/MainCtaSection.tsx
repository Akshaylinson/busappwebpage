import { useState } from 'react';
import { ArrowRight, BusFront } from 'lucide-react';
import { ASSETS } from '../data/landingContent';
import type { EnquiryCategory } from '../lib/enquiryValidation';

interface MainCtaSectionProps {
  onSelectCategory: (category: EnquiryCategory) => void;
}

export function MainCtaSection({ onSelectCategory }: MainCtaSectionProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <section className="bg-[#FFCC00] py-20 sm:py-24">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="text-[clamp(2.35rem,4.8vw,4rem)] font-extrabold leading-[1.03] tracking-[-0.035em] text-[#101010] text-balance">
              Let&apos;s move forward.
              <br />
              Together.
            </h2>
            <p className="mt-5 max-w-xl text-base font-medium leading-relaxed text-[#101010]/85 sm:text-lg">
              Bring smarter transportation to your school or bus service with EvideNow.
            </p>

            <div className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {/* For Schools */}
              <div className="flex flex-col justify-between rounded-2xl border border-[#101010]/15 bg-white p-6">
                <div>
                  <p className="text-xs font-bold tracking-wider uppercase text-[#525252]">
                    For Schools
                  </p>
                  <p className="mt-1.5 text-base font-extrabold text-[#101010]">
                    Parent tracking & school fleet operations
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onSelectCategory('School Transportation')}
                  className="group mt-5 inline-flex min-h-[46px] w-full items-center justify-between rounded-xl bg-[#101010] px-5 py-3 text-sm font-bold text-white hover:bg-neutral-800 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#101010]"
                >
                  <span>Book a Demo</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </button>
              </div>

              {/* For Bus Operators */}
              <div className="flex flex-col justify-between rounded-2xl border border-[#101010]/20 bg-[#101010] p-6 text-white">
                <div>
                  <p className="text-xs font-bold tracking-wider uppercase text-[#FFCC00]">
                    For Bus Operators
                  </p>
                  <p className="mt-1.5 text-base font-extrabold text-white">
                    Live passenger discovery & fleet control
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onSelectCategory('Private Bus Transportation')}
                  className="group mt-5 inline-flex min-h-[46px] w-full items-center justify-between rounded-xl bg-[#FFCC00] px-5 py-3 text-sm font-extrabold text-[#101010] hover:bg-[#F2C000] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFCC00]"
                >
                  <span>Join EvideNow</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-3xl border border-[#101010]/15 bg-white">
              {!imgError ? (
                <img
                  src={ASSETS.ctaMobility}
                  alt="EvideNow yellow school bus and black-and-yellow passenger bus connected along a yellow route"
                  width={1376}
                  height={768}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="block w-full aspect-[16/9] object-cover"
                />
              ) : (
                <div className="flex aspect-[16/9] w-full flex-col items-center justify-center bg-white p-8 text-center">
                  <BusFront className="h-12 w-12 text-[#101010]" aria-hidden="true" />
                  <p className="mt-3 text-sm font-bold text-[#101010]">
                    EvideNow School & Transit
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
