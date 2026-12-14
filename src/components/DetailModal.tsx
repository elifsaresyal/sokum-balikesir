import { useEffect } from 'react';
import { X } from 'lucide-react';
import { CraftItem, TraditionItem } from '../data/heritageData';
import { ArchivalImage } from './ArchivalImage';

export type InspectableItem =
  | { kind: 'tradition'; item: TraditionItem }
  | { kind: 'craft'; item: CraftItem };

interface DetailModalProps {
  selected: InspectableItem | null;
  onClose: () => void;
}

export function DetailModal({ selected, onClose }: DetailModalProps) {
  useEffect(() => {
    if (!selected) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selected, onClose]);

  if (!selected) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={selected.item.title}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1C1917]/65 p-4 backdrop-blur-xs dark:bg-black/75"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-4xl overflow-y-auto border border-[#D6CEBE] bg-[#FBF9F5] p-6 sm:p-8 dark:border-[#3D3731] dark:bg-[#1C1917]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#E2DBD0] pb-4 dark:border-[#2E2A26]">
          <div>
            <p className="text-xs font-semibold tracking-wider uppercase text-[#8B2635] dark:text-[#E07A88]">
              {selected.item.plateNumber} · {selected.item.district}
            </p>
            <h3 className="mt-1 font-serif text-2xl font-semibold text-[#1C1917] dark:text-[#F5F2EB] sm:text-3xl">
              {selected.item.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Detay penceresini kapat"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-[#E2DBD0] text-[#1C1917] hover:bg-[#EDE8DF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A5F] dark:border-[#3D3731] dark:text-[#F5F2EB] dark:hover:bg-[#26221F]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-8 md:grid-cols-12">
          <div className="md:col-span-6">
            <figure className="border border-[#E2DBD0] bg-[#F7F4EE] p-3 dark:border-[#2E2A26] dark:bg-[#141210]">
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#EDE8DF] dark:bg-[#26221F]">
                <ArchivalImage
                  src={selected.item.image}
                  alt={selected.item.imageAlt}
                  fallbackTitle={selected.item.title}
                  className="h-full w-full object-cover"
                />
              </div>
              <figcaption className="mt-2 font-serif text-xs italic text-[#57534E] dark:text-[#A8A29E]">
                {selected.item.imageCaption}
              </figcaption>
            </figure>
          </div>

          <div className="md:col-span-6">
            {selected.kind === 'tradition' ? (
              <div className="space-y-4">
                <p className="text-sm font-medium text-[#1E3A5F] dark:text-[#93B8E4]">
                  {selected.item.subtitle}
                </p>
                <p className="text-sm leading-relaxed text-[#292524] dark:text-[#E7E3DA]">
                  {selected.item.summary}
                </p>
                {selected.item.paragraphs.map((para) => (
                  <p
                    key={para}
                    className="text-sm leading-relaxed text-[#44403C] dark:text-[#D6D3CD]"
                  >
                    {para}
                  </p>
                ))}
                <dl className="divide-y divide-[#E2DBD0] border-t border-b border-[#E2DBD0] dark:divide-[#2E2A26] dark:border-[#2E2A26]">
                  {selected.item.keyElements.map((el) => (
                    <div key={el.label} className="py-2.5">
                      <dt className="text-xs font-medium uppercase tracking-wider text-[#57534E] dark:text-[#A8A29E]">
                        {el.label}
                      </dt>
                      <dd className="mt-0.5 text-sm text-[#1C1917] dark:text-[#F5F2EB]">
                        {el.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            ) : (
              <div className="space-y-4">
                <p className="text-sm font-medium text-[#1E3A5F] dark:text-[#93B8E4]">
                  {selected.item.recognition}
                </p>
                <p className="text-sm leading-relaxed text-[#292524] dark:text-[#E7E3DA]">
                  {selected.item.summary}
                </p>
                <p className="text-sm leading-relaxed text-[#44403C] dark:text-[#D6D3CD]">
                  {selected.item.history}
                </p>
                <dl className="divide-y divide-[#E2DBD0] border-t border-b border-[#E2DBD0] dark:divide-[#2E2A26] dark:border-[#2E2A26]">
                  <div className="py-2.5">
                    <dt className="text-xs font-medium uppercase tracking-wider text-[#57534E] dark:text-[#A8A29E]">
                      Ham Madde
                    </dt>
                    <dd className="mt-0.5 text-sm text-[#1C1917] dark:text-[#F5F2EB]">
                      {selected.item.materials}
                    </dd>
                  </div>
                  <div className="py-2.5">
                    <dt className="text-xs font-medium uppercase tracking-wider text-[#57534E] dark:text-[#A8A29E]">
                      Motifler
                    </dt>
                    <dd className="mt-0.5 text-sm text-[#1C1917] dark:text-[#F5F2EB]">
                      {selected.item.motifs}
                    </dd>
                  </div>
                </dl>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
