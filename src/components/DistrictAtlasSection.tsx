import { useState } from 'react';
import { Calendar, MapPin } from 'lucide-react';
import { DISTRICT_ATLAS } from '../data/heritageData';

export function DistrictAtlasSection() {
  const [selectedId, setSelectedId] = useState<string>(DISTRICT_ATLAS[0].id);
  const selected = DISTRICT_ATLAS.find((d) => d.id === selectedId) ?? DISTRICT_ATLAS[0];

  return (
    <section
      id="kultur-atlasi"
      className="border-b border-[#E2DBD0] bg-[#F7F4EE] py-16 transition-colors duration-200 dark:border-[#2E2A26] dark:bg-[#141210] lg:py-20"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="border-b border-[#E2DBD0] pb-8 dark:border-[#2E2A26]">
          <p className="text-xs font-medium tracking-widest uppercase text-[#8B2635] dark:text-[#E07A88]">
            Bölüm IV · İlçelere Göre Kültür Atlası
          </p>
          <div className="mt-2 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <h2 className="font-serif text-3xl font-semibold tracking-tight text-[#1C1917] dark:text-[#F5F2EB] sm:text-4xl">
              Balıkesir Havzalarında Miras Haritası
            </h2>
            <p className="max-w-md text-sm leading-relaxed text-[#57534E] dark:text-[#A8A29E]">
              Körfez’den Alaçam Dağları’na her bölge kendine özgü törenler, zanaatlar ve sofra
              kültürü taşır.
            </p>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div
            role="tablist"
            aria-label="Balıkesir kültür havzaları"
            className="flex flex-col divide-y divide-[#E2DBD0] border-t border-b border-[#E2DBD0] dark:divide-[#2E2A26] dark:border-[#2E2A26] lg:col-span-4"
          >
            {DISTRICT_ATLAS.map((district, index) => {
              const isSelected = district.id === selected.id;
              return (
                <button
                  key={district.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedId(district.id)}
                  className={`flex items-start justify-between gap-3 px-4 py-4 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A5F] ${
                    isSelected
                      ? 'bg-[#1E3A5F] text-[#FBF9F5] dark:bg-[#2B4C7E]'
                      : 'hover:bg-[#EDE8DF]/70 dark:hover:bg-[#1C1917]'
                  }`}
                >
                  <div>
                    <span
                      className={`block text-xs ${
                        isSelected ? 'text-[#E2DBD0]' : 'text-[#57534E] dark:text-[#A8A29E]'
                      }`}
                    >
                      {district.regionTag}
                    </span>
                    <span
                      className={`mt-1 block font-serif text-lg font-semibold ${
                        isSelected ? 'text-[#FBF9F5]' : 'text-[#1C1917] dark:text-[#F5F2EB]'
                      }`}
                    >
                      {district.name}
                    </span>
                  </div>
                  <span
                    className={`font-serif text-xs tabular-nums ${
                      isSelected ? 'text-[#FBF9F5]/80' : 'text-[#57534E] dark:text-[#A8A29E]'
                    }`}
                  >
                    0{index + 1}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="border border-[#E2DBD0] bg-[#FBF9F5] p-6 sm:p-8 dark:border-[#2E2A26] dark:bg-[#1C1917] lg:col-span-8">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#57534E] dark:text-[#A8A29E]">
              <MapPin
                className="h-3.5 w-3.5 text-[#8B2635] dark:text-[#E07A88]"
                aria-hidden="true"
              />
              <span>{selected.name}</span>
              <span aria-hidden="true">·</span>
              <span>{selected.regionTag}</span>
            </div>

            <h3 className="mt-3 font-serif text-2xl font-semibold tracking-tight text-[#1C1917] dark:text-[#F5F2EB] sm:text-3xl">
              {selected.headline}
            </h3>

            <p className="mt-4 max-w-2xl text-[15px] leading-[1.75] text-[#44403C] dark:text-[#D6D3CD]">
              {selected.description}
            </p>

            <div className="mt-8 grid grid-cols-1 gap-6 border-t border-[#E2DBD0] pt-6 sm:grid-cols-3 dark:border-[#2E2A26]">
              <div>
                <h4 className="text-xs font-semibold tracking-wider uppercase text-[#8B2635] dark:text-[#E07A88]">
                  Yaşayan Gelenekler
                </h4>
                <ul className="mt-3 space-y-2 text-sm text-[#292524] dark:text-[#E7E3DA]">
                  {selected.traditions.map((item) => (
                    <li
                      key={item}
                      className="border-b border-[#E2DBD0]/70 pb-1.5 last:border-b-0 dark:border-[#2E2A26]"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-xs font-semibold tracking-wider uppercase text-[#1E3A5F] dark:text-[#93B8E4]">
                  El Sanatları
                </h4>
                <ul className="mt-3 space-y-2 text-sm text-[#292524] dark:text-[#E7E3DA]">
                  {selected.crafts.map((item) => (
                    <li
                      key={item}
                      className="border-b border-[#E2DBD0]/70 pb-1.5 last:border-b-0 dark:border-[#2E2A26]"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-xs font-semibold tracking-wider uppercase text-[#57534E] dark:text-[#A8A29E]">
                  Yöresel Tatlar
                </h4>
                <ul className="mt-3 space-y-2 text-sm text-[#292524] dark:text-[#E7E3DA]">
                  {selected.flavors.map((item) => (
                    <li
                      key={item}
                      className="border-b border-[#E2DBD0]/70 pb-1.5 last:border-b-0 dark:border-[#2E2A26]"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-6 flex items-center gap-2 border-t border-[#E2DBD0] pt-4 text-xs text-[#57534E] dark:border-[#2E2A26] dark:text-[#A8A29E]">
              <Calendar
                className="h-3.5 w-3.5 text-[#1E3A5F] dark:text-[#93B8E4]"
                aria-hidden="true"
              />
              <span>
                <strong className="font-semibold text-[#1C1917] dark:text-[#F5F2EB]">
                  Öne Çıkan Dönem:
                </strong>{' '}
                {selected.calendarNote}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
