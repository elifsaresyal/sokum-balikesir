import { useState } from 'react';
import { Maximize2 } from 'lucide-react';
import { TRADITIONS, TraditionCategory, TraditionItem } from '../data/heritageData';
import { ArchivalImage } from './ArchivalImage';

interface TraditionsSectionProps {
  onSelectTradition: (item: TraditionItem) => void;
}

const CATEGORIES: TraditionCategory[] = [
  'Tümü',
  'Tören ve Şenlik',
  'Sohbet ve Musiki',
  'Halk Oyunları',
  'İmece ve Hayır',
];

export function TraditionsSection({ onSelectTradition }: TraditionsSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<TraditionCategory>('Tümü');

  const filteredTraditions =
    selectedCategory === 'Tümü'
      ? TRADITIONS
      : TRADITIONS.filter((item) => item.category === selectedCategory);

  return (
    <section
      id="gelenekler"
      className="border-b border-[#E2DBD0] bg-[#FBF9F5] py-16 transition-colors duration-200 dark:border-[#2E2A26] dark:bg-[#1C1917] lg:py-20"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col gap-6 border-b border-[#E2DBD0] pb-8 dark:border-[#2E2A26] lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-medium tracking-widest uppercase text-[#8B2635] dark:text-[#E07A88]">
              Bölüm I · Yaşayan Gelenekler
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#1C1917] dark:text-[#F5F2EB] sm:text-4xl">
              Sözden Meydana Taşınan Töreler
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#57534E] dark:text-[#A8A29E]">
              Her geleneğin tarihsel kökeni, toplumsal işlevi ve yöresel icra biçimi; ait olduğu
              fotoğraf levhasıyla yan yana sunulmaktadır.
            </p>
          </div>

          <div
            role="group"
            aria-label="Gelenek kategorisi filtresi"
            className="flex flex-wrap items-center gap-1 rounded-sm border border-[#E2DBD0] bg-[#F7F4EE] p-1 dark:border-[#2E2A26] dark:bg-[#141210]"
          >
            {CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-sm px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A5F] ${
                    isActive
                      ? 'bg-[#1E3A5F] text-[#FBF9F5] dark:bg-[#2B4C7E]'
                      : 'text-[#57534E] hover:text-[#1C1917] dark:text-[#A8A29E] dark:hover:text-[#F5F2EB]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-12 space-y-14">
          {filteredTraditions.map((item, idx) => {
            const imageOnRight = idx % 2 === 1;

            return (
              <article
                key={item.id}
                id={`gelenek-${item.id}`}
                className="grid grid-cols-1 gap-8 border-b border-[#E2DBD0] pb-14 last:border-b-0 last:pb-0 dark:border-[#2E2A26] lg:grid-cols-12 lg:items-stretch lg:gap-12"
              >
                <div
                  className={`flex flex-col ${
                    imageOnRight ? 'lg:order-2 lg:col-span-6' : 'lg:order-1 lg:col-span-6'
                  }`}
                >
                  <figure className="flex h-full flex-col justify-between border border-[#E2DBD0] bg-[#F7F4EE] p-3.5 dark:border-[#2E2A26] dark:bg-[#141210]">
                    <div className="group relative aspect-[4/3] w-full overflow-hidden bg-[#EDE8DF] lg:flex-1 dark:bg-[#26221F]">
                      <ArchivalImage
                        src={item.image}
                        alt={item.imageAlt}
                        fallbackTitle={item.title}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                      <button
                        type="button"
                        onClick={() => onSelectTradition(item)}
                        aria-label={`${item.title} fotoğrafını büyüt ve incele`}
                        className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-sm bg-[#1C1917]/85 px-3 py-1.5 text-xs font-medium text-[#FBF9F5] backdrop-blur-xs transition-colors hover:bg-[#1E3A5F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FBF9F5]"
                      >
                        <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Levhayı Büyüt</span>
                      </button>
                    </div>
                    <figcaption className="mt-2.5 font-serif text-xs italic text-[#57534E] dark:text-[#A8A29E]">
                      {item.imageCaption}
                    </figcaption>
                  </figure>
                </div>

                <div
                  className={`flex flex-col justify-between ${
                    imageOnRight ? 'lg:order-1 lg:col-span-6' : 'lg:order-2 lg:col-span-6'
                  }`}
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#57534E] dark:text-[#A8A29E]">
                      <span className="font-semibold text-[#8B2635] dark:text-[#E07A88]">
                        {item.plateNumber}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{item.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{item.district}</span>
                    </div>

                    <h3 className="mt-2.5 font-serif text-2xl font-semibold tracking-tight text-[#1C1917] dark:text-[#F5F2EB] sm:text-3xl">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm font-medium text-[#57534E] dark:text-[#A8A29E]">
                      {item.subtitle}
                    </p>

                    <p className="mt-5 text-[15px] leading-[1.75] text-[#292524] dark:text-[#E7E3DA]">
                      {item.summary}
                    </p>
                    <p className="mt-3 text-[15px] leading-[1.75] text-[#44403C] dark:text-[#D6D3CD]">
                      {item.paragraphs[0]}
                    </p>

                    <dl className="mt-6 divide-y divide-[#E2DBD0] border-t border-b border-[#E2DBD0] dark:divide-[#2E2A26] dark:border-[#2E2A26]">
                      <div className="grid grid-cols-1 gap-1 py-2.5 sm:grid-cols-3 sm:gap-4">
                        <dt className="text-xs font-medium uppercase tracking-wider text-[#57534E] dark:text-[#A8A29E]">
                          İcra Dönemi
                        </dt>
                        <dd className="text-sm text-[#1C1917] dark:text-[#F5F2EB] sm:col-span-2">
                          {item.season}
                        </dd>
                      </div>
                      <div className="grid grid-cols-1 gap-1 py-2.5 sm:grid-cols-3 sm:gap-4">
                        <dt className="text-xs font-medium uppercase tracking-wider text-[#57534E] dark:text-[#A8A29E]">
                          Envanter Kaydı
                        </dt>
                        <dd className="text-sm text-[#1C1917] dark:text-[#F5F2EB] sm:col-span-2">
                          {item.inventoryStatus}
                        </dd>
                      </div>
                      <div className="grid grid-cols-1 gap-1 py-2.5 sm:grid-cols-3 sm:gap-4">
                        <dt className="text-xs font-medium uppercase tracking-wider text-[#57534E] dark:text-[#A8A29E]">
                          {item.keyElements[0].label}
                        </dt>
                        <dd className="text-sm text-[#1C1917] dark:text-[#F5F2EB] sm:col-span-2">
                          {item.keyElements[0].value}
                        </dd>
                      </div>
                    </dl>
                  </div>

                  <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <p className="max-w-md font-serif text-sm italic text-[#57534E] dark:text-[#A8A29E]">
                      “{item.quote}”
                    </p>
                    <button
                      type="button"
                      onClick={() => onSelectTradition(item)}
                      className="inline-flex items-center justify-center rounded-sm border border-[#1E3A5F] px-4 py-2 text-xs font-semibold text-[#1E3A5F] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#1E3A5F] hover:text-[#FBF9F5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A5F] dark:border-[#93B8E4] dark:text-[#93B8E4] dark:hover:bg-[#2B4C7E] dark:hover:text-[#FBF9F5]"
                    >
                      Detaylı İncele
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
