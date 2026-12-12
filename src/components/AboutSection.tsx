import { useState } from 'react';
import { MapPin } from 'lucide-react';
import { ASSETS } from '../data/landingContent';

export function AboutSection() {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="about" className="bg-[#F3F4F6] py-20 sm:py-28">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-6">
            <p className="text-xs font-bold tracking-[0.16em] uppercase text-[#525252]">
              About EvideNow
            </p>
            <h2 className="mt-3 text-[clamp(2rem,3.6vw,3.1rem)] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#101010] text-balance">
              Every journey deserves a little more certainty.
            </h2>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-[#404040] sm:text-lg">
              <p>
                Waiting without knowing when your bus will arrive should not be a part of everyday
                life.
              </p>
              <p>
                EvideNow connects schools, parents, passengers and bus operators through one simple
                transportation platform, making everyday journeys more predictable and easier to
                manage.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-6 border-t border-neutral-300 pt-8">
              <div>
                <p className="text-xl font-extrabold tracking-tight text-[#101010] sm:text-2xl">
                  Less waiting.
                </p>
                <p className="mt-1.5 text-sm text-[#525252]">
                  Step out at the right moment with active trip visibility.
                </p>
              </div>
              <div>
                <p className="text-xl font-extrabold tracking-tight text-[#101010] sm:text-2xl">
                  More visibility.
                </p>
                <p className="mt-1.5 text-sm text-[#525252]">
                  Clear route progress for families, daily riders, and coordinators.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-3xl border border-neutral-200 bg-white">
              {!imgError ? (
                <img
                  src={ASSETS.aboutEcosystem}
                  alt="Minimalist 3D isometric Kerala mobility ecosystem connecting a school, bus stop, homes, yellow school bus, and private passenger bus"
                  width={1200}
                  height={896}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="block w-full aspect-[4/3] object-cover"
                />
              ) : (
                <div className="flex aspect-[4/3] w-full flex-col items-center justify-center bg-white p-8 text-center">
                  <MapPin className="h-12 w-12 text-[#101010]" aria-hidden="true" />
                  <p className="mt-4 text-base font-bold text-[#101010]">
                    Connected Kerala Mobility Ecosystem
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
