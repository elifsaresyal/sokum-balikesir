import { useEffect, useState } from 'react';
import { Search, X } from 'lucide-react';
import { CRAFTS, RECIPES, TRADITIONS } from '../data/heritageData';

interface ArchiveSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface SearchEntry {
  id: string;
  sectionHref: string;
  group: 'Gelenek' | 'El Sanatı' | 'Yöresel Tarif';
  title: string;
  meta: string;
}

const ALL_ENTRIES: SearchEntry[] = [
  ...TRADITIONS.map((t) => ({
    id: t.id,
    sectionHref: `#gelenek-${t.id}`,
    group: 'Gelenek' as const,
    title: t.title,
    meta: `${t.district} · ${t.category}`,
  })),
  ...CRAFTS.map((c) => ({
    id: c.id,
    sectionHref: `#zanaat-${c.id}`,
    group: 'El Sanatı' as const,
    title: c.title,
    meta: `${c.district} · ${c.recognition}`,
  })),
  ...RECIPES.map((r) => ({
    id: r.id,
    sectionHref: '#yoresel-tarifler',
    group: 'Yöresel Tarif' as const,
    title: r.title,
    meta: `${r.origin} · ${r.category}`,
  })),
];

export function ArchiveSearchModal({ isOpen, onClose }: ArchiveSearchModalProps) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const normalized = query.trim().toLocaleLowerCase('tr-TR');
  const results = normalized
    ? ALL_ENTRIES.filter(
        (entry) =>
          entry.title.toLocaleLowerCase('tr-TR').includes(normalized) ||
          entry.meta.toLocaleLowerCase('tr-TR').includes(normalized) ||
          entry.group.toLocaleLowerCase('tr-TR').includes(normalized),
      )
    : ALL_ENTRIES;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Kültürel Miras Arşiv Dizini"
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#1C1917]/65 px-4 pt-16 backdrop-blur-xs dark:bg-black/75"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl border border-[#D6CEBE] bg-[#FBF9F5] p-6 dark:border-[#3D3731] dark:bg-[#1C1917]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 border-b border-[#E2DBD0] pb-4 dark:border-[#2E2A26]">
          <div>
            <p className="text-xs font-semibold tracking-wider uppercase text-[#8B2635] dark:text-[#E07A88]">
              Katalog Dizini
            </p>
            <h3 className="mt-0.5 font-serif text-xl font-semibold text-[#1C1917] dark:text-[#F5F2EB]">
              Balıkesir Miras Arşivinde Ara
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Arama penceresini kapat"
            className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[#E2DBD0] text-[#1C1917] hover:bg-[#EDE8DF] dark:border-[#3D3731] dark:text-[#F5F2EB] dark:hover:bg-[#26221F]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="relative mt-4">
          <Search
            className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#57534E] dark:text-[#A8A29E]"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Örn: Tülütabaklar, Barana, Yağcıbedir, Höşmerim, Sındırgı..."
            autoFocus
            className="w-full rounded-sm border border-[#D6CEBE] bg-[#F7F4EE] py-2.5 pr-4 pl-10 text-sm text-[#1C1917] placeholder:text-[#78716C] focus:border-[#1E3A5F] focus:outline-none dark:border-[#3D3731] dark:bg-[#141210] dark:text-[#F5F2EB] dark:placeholder:text-[#78716C] dark:focus:border-[#93B8E4]"
          />
        </div>

        <div className="mt-4 max-h-[55vh] divide-y divide-[#E2DBD0] overflow-y-auto border-t border-[#E2DBD0] dark:divide-[#2E2A26] dark:border-[#2E2A26]">
          {results.length === 0 ? (
            <p className="py-8 text-center text-sm text-[#57534E] dark:text-[#A8A29E]">
              “{query}” için arşiv kaydı bulunamadı.
            </p>
          ) : (
            results.map((entry) => (
              <a
                key={`${entry.group}-${entry.id}`}
                href={entry.sectionHref}
                onClick={onClose}
                className="flex items-center justify-between gap-4 py-3 transition-colors hover:bg-[#F7F4EE] dark:hover:bg-[#141210]"
              >
                <div>
                  <span className="text-xs font-medium text-[#8B2635] dark:text-[#E07A88]">
                    {entry.group}
                  </span>
                  <p className="font-serif text-base font-semibold text-[#1C1917] dark:text-[#F5F2EB]">
                    {entry.title}
                  </p>
                  <p className="text-xs text-[#57534E] dark:text-[#A8A29E]">{entry.meta}</p>
                </div>
                <span className="text-xs font-semibold text-[#1E3A5F] whitespace-nowrap dark:text-[#93B8E4]">
                  Git →
                </span>
              </a>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
