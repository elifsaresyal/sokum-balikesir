import { useState } from 'react';
import { ArrowDownRight, Moon, Sun } from 'lucide-react';
import { HERO_FRAMES } from '../data/heritageData';
import { ArchivalImage } from './ArchivalImage';

interface HeroSectionProps {
  isDark: boolean;
  onToggleTheme: () => void;
}

export function HeroSection({ isDark, onToggleTheme }: HeroSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeFrame = HERO_FRAMES[activeIndex];

  return (
    <section
      id="ust"
      className="border-b border-[#E2DBD0] bg-[#F7F4EE] transition-colors duration-200 dark:border-[#2E2A26] dark:bg-[#141210]"
    >
      <div className="mx-auto max-w-6xl px-6 py-10 lg:py-14">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-[#E2DBD0] pb-4 dark:border-[#2E2A26]">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium tracking-wider uppercase text-[#57534E] dark:text-[#A8A29E]">
            <span>Balıkesir</span>
            <span aria-hidden="true">·</span>
            <span>Somut Olmayan Kültürel Miras Arşivi</span>
          </div>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Aydınlık temaya geç' : 'Karanlık temaya geç'}
            className="inline-flex items-center gap-2 rounded-sm border border-[#D6CEBE] bg-[#FBF9F5] px-3 py-1.5 text-xs font-medium text-[#1C1917] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#EDE8DF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A5F] dark:border-[#3D3731] dark:bg-[#1C1917] dark:text-[#F5F2EB] dark:hover:bg-[#26221F]"
          >
            {isDark ? (
              <>
                <Sun className="h-3.5 w-3.5 text-[#E5B869]" aria-hidden="true" />
                <span>Aydınlık Mod</span>
              </>
            ) : (
              <>
                <Moon className="h-3.5 w-3.5 text-[#1E3A5F]" aria-hidden="true" />
                <span>Karanlık Mod</span>
              </>
            )}
          </button>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <h1 className="font-serif text-4xl leading-[1.12] font-semibold tracking-tight text-[#1C1917] dark:text-[#F5F2EB] sm:text-5xl lg:text-[3.35rem]">
                İki Denizin Arasında Yaşayan Bellek
              </h1>

              <p className="mt-6 max-w-xl text-base leading-[1.75] text-[#44403C] first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-serif first-letter:text-5xl first-letter:leading-none first-letter:font-semibold first-letter:text-[#8B2635] dark:text-[#D6D3CD] dark:first-letter:text-[#E07A88]">
                Marmara’dan Ege’ye, Kazdağları’nın yaylalarından Sındırgı ve Dursunbey’in dağ
                köylerine uzanan Balıkesir; Tülütabaklar’ın direnişinden Barana sohbetlerine,
                Yağcıbedir halılarından kazan keşkeğine kadar nesilden nesile aktarılan canlı bir
                kültür hazinesidir.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-5 border-t border-[#E2DBD0] pt-6 dark:border-[#2E2A26]">
              <a
                href="#gelenekler"
                className="inline-flex items-center gap-2 rounded-sm bg-[#1E3A5F] px-5 py-2.5 text-sm font-semibold text-[#FBF9F5] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#162C49] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A5F] dark:bg-[#2B4C7E] dark:hover:bg-[#365D96]"
              >
                <span>Gelenekleri İncele</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#yoresel-tarifler"
                className="py-2 text-sm font-semibold text-[#8B2635] whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#6B1D29] hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8B2635] dark:text-[#E07A88] dark:hover:text-[#F29BA7]"
              >
                Yöresel Tariflere Geç
              </a>
            </div>
          </div>

          <div className="flex flex-col justify-between lg:col-span-6">
            <figure className="flex h-full flex-col justify-between border border-[#E2DBD0] bg-[#FBF9F5] p-4 dark:border-[#2E2A26] dark:bg-[#1C1917]">
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#EDE8DF] lg:aspect-auto lg:min-h-[340px] lg:flex-1 dark:bg-[#26221F]">
                <ArchivalImage
                  src={activeFrame.image}
                  alt={activeFrame.alt}
                  fallbackTitle={activeFrame.title}
                  priority
                  className="h-full w-full object-cover transition-opacity duration-200"
                />
              </div>

              <figcaption className="mt-3 flex flex-col gap-1 border-t border-[#E2DBD0] pt-3 dark:border-[#2E2A26]">
                <div className="flex items-center justify-between gap-4 text-xs text-[#57534E] dark:text-[#A8A29E]">
                  <span className="font-medium text-[#1C1917] dark:text-[#F5F2EB]">
                    {activeFrame.title}
                  </span>
                  <span>{activeFrame.district}</span>
                </div>
                <p className="font-serif text-xs italic text-[#57534E] dark:text-[#A8A29E]">
                  {activeFrame.caption}
                </p>
              </figcaption>
            </figure>

            <div
              role="tablist"
              aria-label="Sergi levha seçici"
              className="mt-3 grid grid-cols-3 gap-2"
            >
              {HERO_FRAMES.map((frame, index) => {
                const isSelected = index === activeIndex;
                return (
                  <button
                    key={frame.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveIndex(index)}
                    className={`truncate rounded-sm border px-3 py-2 text-left text-xs font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A5F] ${
                      isSelected
                        ? 'border-[#1E3A5F] bg-[#1E3A5F] text-[#FBF9F5] dark:border-[#365D96] dark:bg-[#2B4C7E]'
                        : 'border-[#E2DBD0] bg-[#FBF9F5] text-[#57534E] hover:border-[#C7BEB0] hover:text-[#1C1917] dark:border-[#2E2A26] dark:bg-[#1C1917] dark:text-[#A8A29E] dark:hover:border-[#3D3731] dark:hover:text-[#F5F2EB]'
                    }`}
                  >
                    <span className="tabular-nums opacity-75">0{index + 1}.</span>{' '}
                    {frame.title.split(' ')[0]}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-2 border-t border-[#E2DBD0] pt-6 sm:grid-cols-4 dark:border-[#2E2A26]">
          <div className="border-r border-[#E2DBD0] pr-4 pb-4 sm:pb-0 dark:border-[#2E2A26]">
            <p className="font-serif text-2xl font-semibold tabular-nums text-[#1C1917] dark:text-[#F5F2EB]">
              05
            </p>
            <p className="mt-1 text-xs text-[#57534E] dark:text-[#A8A29E]">
              Fotoğraflı Yaşayan Gelenek
            </p>
          </div>
          <div className="pl-4 pb-4 sm:border-r sm:border-[#E2DBD0] sm:px-6 sm:pb-0 dark:sm:border-[#2E2A26]">
            <p className="font-serif text-2xl font-semibold tabular-nums text-[#1C1917] dark:text-[#F5F2EB]">
              04
            </p>
            <p className="mt-1 text-xs text-[#57534E] dark:text-[#A8A29E]">
              Köklü El Sanatı Alanı
            </p>
          </div>
          <div className="border-r border-[#E2DBD0] pr-4 pt-4 sm:px-6 sm:pt-0 dark:border-[#2E2A26]">
            <p className="font-serif text-2xl font-semibold tabular-nums text-[#1C1917] dark:text-[#F5F2EB]">
              06
            </p>
            <p className="mt-1 text-xs text-[#57534E] dark:text-[#A8A29E]">
              Ölçeklenebilir Yöresel Tarif
            </p>
          </div>
          <div className="pl-4 pt-4 sm:pl-6 sm:pt-0">
            <p className="font-serif text-2xl font-semibold tabular-nums text-[#1C1917] dark:text-[#F5F2EB]">
              20
            </p>
            <p className="mt-1 text-xs text-[#57534E] dark:text-[#A8A29E]">
              İlçeden Ortak Bellek
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
