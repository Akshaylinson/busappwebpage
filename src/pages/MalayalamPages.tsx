import { ArrowRight, Bus, GraduationCap, MessageSquare } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ASSETS } from '../data/landingContent';
import { resolveSeoRoute } from '../seo/seoRoutes';
import { trackEvent } from '../lib/analytics';
import type { EnquiryCategory } from '../lib/enquiryValidation';

interface MalayalamPageProps {
  routeId: 'ml-home' | 'ml-school-bus-tracking' | 'ml-private-bus-tracking';
  onNavigate: (path: string, sectionId?: string) => void;
  onBookDemo: (category: EnquiryCategory) => void;
}

export function MalayalamPages({ routeId, onNavigate, onBookDemo }: MalayalamPageProps) {
  const path =
    routeId === 'ml-home'
      ? '/ml'
      : routeId === 'ml-school-bus-tracking'
        ? '/ml/school-bus-tracking'
        : '/ml/private-bus-tracking';
  const route = resolveSeoRoute(path)!;

  const switchToEnglishPath = route.hreflangPair?.enPath ?? '/';

  const handleLanguageSwitch = () => {
    trackEvent('language_switch', { from_lang: 'ml-IN', to_lang: 'en-IN' });
    onNavigate(switchToEnglishPath);
  };

  if (routeId === 'ml-school-bus-tracking') {
    return (
      <div className="font-malayalam bg-white" lang="ml-IN">
        <section className="bg-[#FFCC00] py-14 sm:py-20">
          <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
            <Breadcrumbs items={route.breadcrumbs} onNavigate={onNavigate} />

            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <p className="text-xs font-bold tracking-wider uppercase text-[#101010]/80">
                  EvideNow School · മലയാളം
                </p>
                <h1 className="mt-3 text-[clamp(2rem,3.8vw,3.2rem)] font-bold leading-[1.15] text-[#101010]">
                  {route.h1}
                </h1>
                <p className="mt-5 text-base leading-relaxed text-[#101010]/90 sm:text-lg">
                  സ്കൂൾ ബസ് എവിടെയെത്തി എന്നറിയാൻ രാവിലെയും വൈകുന്നേരവും കാത്തിരിക്കേണ്ടതില്ല.
                  രക്ഷിതാക്കൾക്ക് വാട്സാപ്പ് സന്ദേശങ്ങളിലൂടെയും മൊബൈൽ ബ്രൗസർ ലിങ്കിലൂടെയും ബസിന്റെ
                  തത്സമയ സ്ഥാനം എളുപ്പത്തിൽ അറിയാം.
                </p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      trackEvent('school_demo_click', { source_page: route.path });
                      onBookDemo('School Transportation');
                    }}
                    className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-[#101010] px-6 py-3.5 text-sm font-bold text-white hover:bg-neutral-800 transition-colors cursor-pointer"
                  >
                    <span>സ്കൂൾ ഡെമോ ബുക്ക് ചെയ്യുക</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={handleLanguageSwitch}
                    className="inline-flex min-h-[48px] items-center rounded-xl border border-[#101010]/20 bg-white px-5 py-3.5 text-sm font-bold text-[#101010] hover:bg-neutral-100 transition-colors cursor-pointer"
                  >
                    Read in English
                  </button>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="overflow-hidden rounded-3xl border border-[#101010]/15 bg-white">
                  <img
                    src={ASSETS.schoolProduct}
                    alt="കേരളത്തിലെ സ്കൂൾ ബസ് ട്രാക്കിംഗ് ഡാഷ്‌ബോർഡും രക്ഷിതാക്കൾക്കുള്ള മൊബൈൽ ലിങ്കും"
                    width={1376}
                    height={768}
                    className="block w-full aspect-[16/9] object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 sm:py-24">
          <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
            <h2 className="text-2xl font-bold text-[#101010] sm:text-3xl">
              രക്ഷിതാക്കൾക്കും സ്കൂൾ മാനേജ്‌മെന്റിനും പ്രധാന സൗകര്യങ്ങൾ
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
              <div className="rounded-3xl border border-neutral-200 bg-[#F3F4F6] p-7">
                <MessageSquare className="h-6 w-6 text-[#101010]" aria-hidden="true" />
                <h3 className="mt-4 text-lg font-bold text-[#101010]">വാട്സാപ്പ് യാത്രാ അപ്ഡേറ്റുകൾ</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#404040]">
                  ബസ് പുറപ്പെടുമ്പോഴും നിങ്ങളുടെ സ്റ്റോപ്പിന് അടുത്തെത്തുമ്പോഴും വാട്സാപ്പിൽ കൃത്യമായ
                  അറിയിപ്പുകൾ ലഭിക്കും.
                </p>
              </div>
              <div className="rounded-3xl border border-neutral-200 bg-[#F3F4F6] p-7">
                <GraduationCap className="h-6 w-6 text-[#101010]" aria-hidden="true" />
                <h3 className="mt-4 text-lg font-bold text-[#101010]">പ്രത്യേക ആപ്പ് ആവശ്യമില്ല</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#404040]">
                  ഫോണിൽ അധിക ആപ്പുകൾ ഇൻസ്റ്റാൾ ചെയ്യാതെ തന്നെ ബ്രൗസറിൽ ട്രാക്കിംഗ് ലിങ്ക് തുറന്ന്
                  ബസ് എവിടെയെത്തി എന്ന് കാണാം.
                </p>
              </div>
              <div className="rounded-3xl border border-neutral-200 bg-[#F3F4F6] p-7">
                <Bus className="h-6 w-6 text-[#101010]" aria-hidden="true" />
                <h3 className="mt-4 text-lg font-bold text-[#101010]">ഒറ്റ ഡാഷ്‌ബോർഡിൽ നിയന്ത്രണം</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#404040]">
                  സ്കൂളിലെ എല്ലാ ബസുകളും റൂട്ടുകളും ഡ്രൈവർമാരെയും വിദ്യാർത്ഥി സ്റ്റോപ്പുകളും സ്കൂൾ
                  ടീമിന് എളുപ്പത്തിൽ നിയന്ത്രിക്കാം.
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    );
  }

  if (routeId === 'ml-private-bus-tracking') {
    return (
      <div className="font-malayalam bg-white" lang="ml-IN">
        <section className="bg-[#101010] py-14 sm:py-20 text-white">
          <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
            <Breadcrumbs items={route.breadcrumbs} onNavigate={onNavigate} dark />

            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <p className="text-xs font-bold tracking-wider uppercase text-[#FFCC00]">
                  EvideNow Transit · മലയാളം
                </p>
                <h1 className="mt-3 text-[clamp(2rem,3.8vw,3.2rem)] font-bold leading-[1.15] text-white">
                  {route.h1}
                </h1>
                <p className="mt-5 text-base leading-relaxed text-neutral-300 sm:text-lg">
                  ബസ് എവിടെയെത്തി, അടുത്ത ബസ് എപ്പോ വരും, ഏതൊക്കെ സ്റ്റോപ്പുകളിൽ നിർത്തും—കേരളത്തിലെ
                  പങ്കാളികളായ സ്വകാര്യ ബസുകളുടെ വിവരങ്ങൾ യാത്രക്കാർക്ക് ഇനി ഫോണിലൂടെ
                  തത്സമയം അറിയാം.
                </p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      trackEvent('transit_operator_enquiry', { source_page: route.path });
                      onBookDemo('Private Bus Transportation');
                    }}
                    className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-[#FFCC00] px-6 py-3.5 text-sm font-extrabold text-[#101010] hover:bg-[#F2C000] transition-colors cursor-pointer"
                  >
                    <span>ബസ് സർവീസ് രജിസ്റ്റർ ചെയ്യുക</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={handleLanguageSwitch}
                    className="inline-flex min-h-[48px] items-center rounded-xl border border-neutral-700 bg-neutral-900 px-5 py-3.5 text-sm font-bold text-white hover:border-[#FFCC00] transition-colors cursor-pointer"
                  >
                    Read in English
                  </button>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="overflow-hidden rounded-3xl border border-neutral-800 bg-neutral-900">
                  <img
                    src={ASSETS.transitProduct}
                    alt="കേരളത്തിലെ സ്വകാര്യ ബസ് റൂട്ടുകളും തത്സമയ ട്രാക്കിംഗ് മൊബൈൽ ആപ്പും"
                    width={1376}
                    height={768}
                    className="block w-full aspect-[16/9] object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 sm:py-24">
          <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
            <h2 className="text-2xl font-bold text-[#101010] sm:text-3xl">
              യാത്രക്കാർക്കും ബസ് ഉടമകൾക്കും ഒരുപോലെ ഉപകാരപ്രദം
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="rounded-3xl border border-neutral-200 bg-[#F3F4F6] p-8">
                <h3 className="text-xl font-bold text-[#101010]">ദൈനംദിന യാത്രക്കാർക്ക്</h3>
                <ul className="mt-4 space-y-2.5 text-sm text-[#404040]">
                  <li>• ബസ് റൂട്ടുകളും ഇടയിലുള്ള സ്റ്റോപ്പുകളും തിരയാം</li>
                  <li>• പങ്കാളികളായ ബസുകളുടെ തത്സമയ സ്ഥാനം കാണാം</li>
                  <li>• ഇംഗ്ലീഷിലും മലയാളത്തിലും വിവരങ്ങൾ ലഭ്യമാണ്</li>
                </ul>
              </div>
              <div className="rounded-3xl border border-[#262626] bg-[#101010] p-8 text-white">
                <h3 className="text-xl font-bold text-[#FFCC00]">സ്വകാര്യ ബസ് ഉടമകൾക്ക്</h3>
                <ul className="mt-4 space-y-2.5 text-sm text-neutral-300">
                  <li>• വാഹനങ്ങൾ, ട്രിപ്പ് സമയങ്ങൾ, ഡ്രൈവർ ഷിഫ്റ്റുകൾ ക്രമീകരിക്കാം</li>
                  <li>• ഡ്രൈവർ ആപ്പ് വഴി ഓരോ ട്രിപ്പും ലളിതമായി ആരംഭിക്കാം</li>
                  <li>• സ്റ്റോപ്പുകളിലുള്ള യാത്രക്കാർക്ക് ബസ് വിവരങ്ങൾ ലഭ്യമാക്കാം</li>
                </ul>
              </div>
            </div>
          </div>
        </section>
      </div>
    );
  }

  // /ml landing hub
  return (
    <div className="font-malayalam bg-white" lang="ml-IN">
      <section className="bg-white py-14 sm:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-12">
            <div className="md:col-span-6">
              <p className="text-xs font-bold tracking-wider uppercase text-[#525252]">
                EvideNow കേരളം · മലയാളം
              </p>
              <h1 className="mt-4 text-[clamp(2.2rem,4.2vw,3.8rem)] font-extrabold leading-[1.1] text-[#101010]">
                {route.h1}
              </h1>
              <p className="mt-5 text-base leading-relaxed text-[#404040] sm:text-lg">
                ബസ് എവിടെയെത്തി എന്ന് കൃത്യമായി അറിയൂ. കേരളത്തിലെ സ്കൂൾ ബസുകൾക്കും സ്വകാര്യ
                യാത്രാ ബസുകൾക്കുമായി തത്സമയ ട്രാക്കിംഗും ഫ്ലീറ്റ് മാനേജ്‌മെന്റും.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onBookDemo('School Transportation')}
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-[#101010] px-6 py-3.5 text-sm font-bold text-white hover:bg-neutral-800 transition-colors cursor-pointer"
                >
                  <span>ഡെമോ ബുക്ക് ചെയ്യുക</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={handleLanguageSwitch}
                  className="inline-flex min-h-[48px] items-center rounded-xl border border-neutral-300 bg-[#FFCC00] px-5 py-3.5 text-sm font-extrabold text-[#101010] hover:bg-[#F2C000] transition-colors cursor-pointer"
                >
                  English
                </button>
              </div>
            </div>

            <div className="md:col-span-6">
              <div className="overflow-hidden rounded-3xl border border-[#E6B800] bg-[#FFCC00]">
                <img
                  src={ASSETS.heroMobility}
                  alt="EvideNow സ്കൂൾ ബസും സ്വകാര്യ ബസും ലൈവ് ട്രാക്കിംഗ് മൊബൈൽ ആപ്പും"
                  width={1200}
                  height={896}
                  className="block w-full aspect-[4/3] object-cover"
                />
              </div>
            </div>
          </div>

          <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-2">
            <a
              href="/ml/school-bus-tracking"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/ml/school-bus-tracking');
              }}
              className="group rounded-3xl border border-neutral-200 bg-[#F3F4F6] p-8 transition-transform hover:-translate-y-1"
            >
              <p className="text-xs font-bold uppercase text-[#525252]">സ്കൂളുകൾക്കും രക്ഷിതാക്കൾക്കും</p>
              <h2 className="mt-2 text-2xl font-bold text-[#101010]">EvideNow School മലയാളം</h2>
              <p className="mt-2 text-sm text-[#404040]">
                വാട്സാപ്പ് അറിയിപ്പുകൾ, ബ്രൗസർ ട്രാക്കിംഗ് ലിങ്ക്, സ്കൂൾ ബസ് ഫ്ലീറ്റ് നിയന്ത്രണം.
              </p>
              <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#101010]">
                <span>കൂടുതൽ അറിയുക</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </a>

            <a
              href="/ml/private-bus-tracking"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/ml/private-bus-tracking');
              }}
              className="group rounded-3xl border border-[#262626] bg-[#101010] p-8 text-white transition-transform hover:-translate-y-1"
            >
              <p className="text-xs font-bold uppercase text-[#FFCC00]">യാത്രക്കാർക്കും ബസ് ഉടമകൾക്കും</p>
              <h2 className="mt-2 text-2xl font-bold text-white">EvideNow Transit മലയാളം</h2>
              <p className="mt-2 text-sm text-neutral-300">
                സ്വകാര്യ ബസ് സമയം, റൂട്ട് സ്റ്റോപ്പുകൾ, തത്സമയ യാത്രാ വിവരങ്ങൾ.
              </p>
              <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#FFCC00]">
                <span>കൂടുതൽ അറിയുക</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
