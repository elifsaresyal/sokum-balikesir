import { useState } from 'react';
import { Maximize2 } from 'lucide-react';
import { CRAFTS, CraftItem } from '../data/heritageData';
import { ArchivalImage } from './ArchivalImage';

interface CraftsSectionProps {
  onSelectCraft: (item: CraftItem) => void;
}

export function CraftsSection({ onSelectCraft }: CraftsSectionProps) {
  const [activeTabById, setActiveTabById] = useState<Record<string, 'overview' | 'process'>>({});

  const getTab = (id: string) => activeTabById[id] ?? 'overview';
  const setTab = (id: string, tab: 'overview' | 'process') =>
    setActiveTabById((prev) => ({ ...prev, [id]: tab }));

  return (
    <section
      id="el-sanatlari"
      className="border-b border-[#E2DBD0] bg-[#F7F4EE] py-16 transition-colors duration-200 dark:border-[#2E2A26] dark:bg-[#141210] lg:py-20"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="border-b border-[#E2DBD0] pb-8 dark:border-[#2E2A26]">
          <p className="text-xs font-medium tracking-widest uppercase text-[#8B2635] dark:text-[#E07A88]">
            Bölüm II · El Sanatları Atölyesi
          </p>
          <div className="mt-2 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <h2 className="font-serif text-3xl font-semibold tracking-tight text-[#1C1917] dark:text-[#F5F2EB] sm:text-4xl">
              Tezgâhtan İğneye, Yünden Toprağa Ustalık
            </h2>
            <p className="max-w-md text-sm leading-relaxed text-[#57534E] dark:text-[#A8A29E]">
              Kök boyalı yün düğümleri, ipek ibrişim çiçekler ve sıcak buharla tepilen keçeler;
              Balıkesir’in el emeği arşivini oluşturur.
            </p>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-2">
          {CRAFTS.map((craft) => {
            const currentTab = getTab(craft.id);

            return (
              <article
                key={craft.id}
                id={`zanaat-${craft.id}`}
                className="flex flex-col justify-between border border-[#E2DBD0] bg-[#FBF9F5] p-6 dark:border-[#2E2A26] dark:bg-[#1C1917]"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 border-b border-[#E2DBD0] pb-3 text-xs text-[#57534E] dark:border-[#2E2A26] dark:text-[#A8A29E]">
                    <span className="font-semibold text-[#1E3A5F] dark:text-[#93B8E4]">
                      {craft.plateNumber}
                    </span>
                    <span>{craft.district}</span>
                  </div>

                  <figure className="mt-4">
                    <div className="group relative aspect-[16/10] w-full overflow-hidden bg-[#EDE8DF] dark:bg-[#26221F]">
                      <ArchivalImage
                        src={craft.image}
                        alt={craft.imageAlt}
                        fallbackTitle={craft.title}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                      <button
                        type="button"
                        onClick={() => onSelectCraft(craft)}
                        aria-label={`${craft.title} görselini büyüt`}
                        className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-sm bg-[#1C1917]/85 px-2.5 py-1.5 text-xs font-medium text-[#FBF9F5] transition-colors hover:bg-[#1E3A5F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FBF9F5]"
                      >
                        <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>İncele</span>
                      </button>
                    </div>
                    <figcaption className="mt-2 font-serif text-xs italic text-[#57534E] dark:text-[#A8A29E]">
                      {craft.imageCaption}
                    </figcaption>
                  </figure>

                  <div className="mt-5">
                    <p className="text-xs font-medium text-[#8B2635] dark:text-[#E07A88]">
                      {craft.recognition}
                    </p>
                    <h3 className="mt-1 font-serif text-2xl font-semibold tracking-tight text-[#1C1917] dark:text-[#F5F2EB]">
                      {craft.title}
                    </h3>
                    <p className="mt-3 text-sm leading-[1.7] text-[#44403C] dark:text-[#D6D3CD]">
                      {craft.summary}
                    </p>
                  </div>

                  <div
                    role="tablist"
                    aria-label={`${craft.title} detay sekmeleri`}
                    className="mt-5 flex items-center gap-6 border-b border-[#E2DBD0] dark:border-[#2E2A26]"
                  >
                    <button
                      type="button"
                      role="tab"
                      aria-selected={currentTab === 'overview'}
                      onClick={() => setTab(craft.id, 'overview')}
                      className={`border-b-2 pb-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                        currentTab === 'overview'
                          ? 'border-[#1E3A5F] text-[#1E3A5F] dark:border-[#93B8E4] dark:text-[#93B8E4]'
                          : 'border-transparent text-[#57534E] hover:text-[#1C1917] dark:text-[#A8A29E] dark:hover:text-[#F5F2EB]'
                      }`}
                    >
                      Malzeme ve Motifler
                    </button>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={currentTab === 'process'}
                      onClick={() => setTab(craft.id, 'process')}
                      className={`border-b-2 pb-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                        currentTab === 'process'
                          ? 'border-[#1E3A5F] text-[#1E3A5F] dark:border-[#93B8E4] dark:text-[#93B8E4]'
                          : 'border-transparent text-[#57534E] hover:text-[#1C1917] dark:text-[#A8A29E] dark:hover:text-[#F5F2EB]'
                      }`}
                    >
                      Yapım Aşamaları
                    </button>
                  </div>

                  {currentTab === 'overview' ? (
                    <dl className="mt-4 divide-y divide-[#E2DBD0] dark:divide-[#2E2A26]">
                      <div className="py-2.5">
                        <dt className="text-xs font-medium uppercase tracking-wider text-[#57534E] dark:text-[#A8A29E]">
                          Tarihçe
                        </dt>
                        <dd className="mt-1 text-sm leading-relaxed text-[#292524] dark:text-[#E7E3DA]">
                          {craft.history}
                        </dd>
                      </div>
                      <div className="py-2.5">
                        <dt className="text-xs font-medium uppercase tracking-wider text-[#57534E] dark:text-[#A8A29E]">
                          Ham Madde
                        </dt>
                        <dd className="mt-1 text-sm leading-relaxed text-[#292524] dark:text-[#E7E3DA]">
                          {craft.materials}
                        </dd>
                      </div>
                      <div className="py-2.5">
                        <dt className="text-xs font-medium uppercase tracking-wider text-[#57534E] dark:text-[#A8A29E]">
                          Özgün Motifler
                        </dt>
                        <dd className="mt-1 text-sm leading-relaxed text-[#292524] dark:text-[#E7E3DA]">
                          {craft.motifs}
                        </dd>
                      </div>
                    </dl>
                  ) : (
                    <ol className="mt-4 space-y-2.5">
                      {craft.processSteps.map((step, index) => (
                        <li
                          key={step}
                          className="flex items-start gap-3 text-sm text-[#292524] dark:text-[#E7E3DA]"
                        >
                          <span className="mt-0.5 font-serif text-xs font-semibold tabular-nums text-[#8B2635] dark:text-[#E07A88]">
                            0{index + 1}.
                          </span>
                          <span className="leading-relaxed">{step}</span>
                        </li>
                      ))}
                    </ol>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
