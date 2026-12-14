import { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface HeaderProps {
  onOpenArchive: () => void;
}

const NAV_LINKS = [
  { href: '#gelenekler', label: 'Gelenekler' },
  { href: '#el-sanatlari', label: 'El Sanatları' },
  { href: '#yoresel-tarifler', label: 'Yöresel Tarifler' },
  { href: '#kultur-atlasi', label: 'Kültür Atlası' },
  { href: '#bilgi-testi', label: 'Bilgi Testi' },
];

export function Header({ onOpenArchive }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#E2DBD0] bg-[#F7F4EE]/95 backdrop-blur-sm transition-colors duration-200 dark:border-[#2E2A26] dark:bg-[#141210]/95">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-6 py-3.5">
        <a
          href="#ust"
          className="font-serif text-xl font-semibold tracking-tight text-[#1C1917] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E3A5F] dark:text-[#F5F2EB] dark:focus-visible:outline-[#93B8E4]"
        >
          Balıkesir Mirası
        </a>

        <nav
          aria-label="Ana gezinme"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-[#57534E] dark:text-[#A8A29E]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 py-1 transition-colors duration-150 hover:text-[#1C1917] hover:underline hover:underline-offset-8 hover:decoration-[#8B2635] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E3A5F] dark:hover:text-[#F5F2EB] dark:hover:decoration-[#E07A88]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenArchive}
            className="hidden sm:inline-flex items-center justify-center rounded-sm bg-[#1E3A5F] px-4 py-2 text-xs font-semibold tracking-wide text-[#FBF9F5] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#162C49] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A5F] dark:bg-[#2B4C7E] dark:hover:bg-[#365D96]"
          >
            Arşiv Dizini
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Menüyü kapat' : 'Menüyü aç'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[#D6CEBE] text-[#1C1917] md:hidden dark:border-[#3D3731] dark:text-[#F5F2EB]"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="border-t border-[#E2DBD0] bg-[#FBF9F5] px-6 py-4 md:hidden dark:border-[#2E2A26] dark:bg-[#1C1917]">
          <nav aria-label="Mobil gezinme" className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-1.5 text-sm font-medium text-[#1C1917] dark:text-[#F5F2EB]"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenArchive();
              }}
              className="mt-2 inline-flex items-center justify-center rounded-sm bg-[#1E3A5F] px-4 py-2.5 text-xs font-semibold text-[#FBF9F5] dark:bg-[#2B4C7E]"
            >
              Arşiv Dizini
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
