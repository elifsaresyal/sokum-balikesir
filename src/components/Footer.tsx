import { Moon, Sun } from 'lucide-react';

interface FooterProps {
  isDark: boolean;
  onToggleTheme: () => void;
}

export function Footer({ isDark, onToggleTheme }: FooterProps) {
  return (
    <footer className="bg-[#F7F4EE] py-12 transition-colors duration-200 dark:bg-[#141210]">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 gap-8 border-b border-[#E2DBD0] pb-8 dark:border-[#2E2A26] md:grid-cols-12">
          <div className="md:col-span-6">
            <p className="font-serif text-xl font-semibold text-[#1C1917] dark:text-[#F5F2EB]">
              Balıkesir Mirası
            </p>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-[#57534E] dark:text-[#A8A29E]">
              Balıkesir’in Somut Olmayan Kültürel Miras unsurlarını, geleneksel el sanatlarını ve
              yöresel mutfak tariflerini bir araya getiren dijital kültür seçkisi.
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs font-semibold tracking-wider uppercase text-[#8B2635] dark:text-[#E07A88]">
              Bölümler
            </p>
            <ul className="mt-3 space-y-2 text-sm text-[#44403C] dark:text-[#D6D3CD]">
              <li>
                <a
                  href="#gelenekler"
                  className="hover:text-[#1C1917] hover:underline dark:hover:text-[#F5F2EB]"
                >
                  Yaşayan Gelenekler
                </a>
              </li>
              <li>
                <a
                  href="#el-sanatlari"
                  className="hover:text-[#1C1917] hover:underline dark:hover:text-[#F5F2EB]"
                >
                  El Sanatları Atölyesi
                </a>
              </li>
              <li>
                <a
                  href="#yoresel-tarifler"
                  className="hover:text-[#1C1917] hover:underline dark:hover:text-[#F5F2EB]"
                >
                  Yöresel Yemek Tarifleri
                </a>
              </li>
              <li>
                <a
                  href="#kultur-atlasi"
                  className="hover:text-[#1C1917] hover:underline dark:hover:text-[#F5F2EB]"
                >
                  İlçe Kültür Atlası
                </a>
              </li>
              <li>
                <a
                  href="#bilgi-testi"
                  className="hover:text-[#1C1917] hover:underline dark:hover:text-[#F5F2EB]"
                >
                  Bilgi Testi
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs font-semibold tracking-wider uppercase text-[#1E3A5F] dark:text-[#93B8E4]">
              Coğrafya ve Bellek
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#57534E] dark:text-[#A8A29E]">
              Karesi · Altıeylül · Dursunbey · Sındırgı · Gönen · Havran · Edremit · Burhaniye ·
              Bigadiç · Ayvalık
            </p>
          </div>
        </div>

        <div className="mt-6 flex flex-col items-start justify-between gap-3 text-xs text-[#57534E] dark:text-[#A8A29E] sm:flex-row sm:items-center">
          <p>Balıkesir Somut Olmayan Kültürel Miras Arşivi</p>
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={onToggleTheme}
              className="inline-flex items-center gap-1.5 font-medium text-[#1C1917] hover:underline dark:text-[#F5F2EB]"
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
            <a
              href="#ust"
              className="font-medium text-[#1E3A5F] hover:underline dark:text-[#93B8E4]"
            >
              Başa Dön ↑
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
