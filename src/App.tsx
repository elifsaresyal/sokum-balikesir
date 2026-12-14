/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { TraditionsSection } from './components/TraditionsSection';
import { CraftsSection } from './components/CraftsSection';
import { RecipesSection } from './components/RecipesSection';
import { DistrictAtlasSection } from './components/DistrictAtlasSection';
import { QuizSection } from './components/QuizSection';
import { Footer } from './components/Footer';
import { DetailModal, InspectableItem } from './components/DetailModal';
import { ArchiveSearchModal } from './components/ArchiveSearchModal';

export default function App() {
  const [inspectedItem, setInspectedItem] = useState<InspectableItem | null>(null);
  const [archiveOpen, setArchiveOpen] = useState(false);
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    const saved = window.localStorage.getItem('balikesir-theme');
    if (saved === 'dark') return true;
    if (saved === 'light') return false;
    return window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false;
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    window.localStorage.setItem('balikesir-theme', isDark ? 'dark' : 'light');
  }, [isDark]);

  const toggleTheme = () => setIsDark((prev) => !prev);

  return (
    <div className="min-h-screen bg-[#F7F4EE] text-[#1C1917] transition-colors duration-200 dark:bg-[#141210] dark:text-[#F5F2EB]">
      <Header onOpenArchive={() => setArchiveOpen(true)} />

      <main>
        <HeroSection isDark={isDark} onToggleTheme={toggleTheme} />
        <TraditionsSection
          onSelectTradition={(item) => setInspectedItem({ kind: 'tradition', item })}
        />
        <CraftsSection onSelectCraft={(item) => setInspectedItem({ kind: 'craft', item })} />
        <RecipesSection />
        <DistrictAtlasSection />
        <QuizSection />
      </main>

      <Footer isDark={isDark} onToggleTheme={toggleTheme} />

      <DetailModal selected={inspectedItem} onClose={() => setInspectedItem(null)} />
      <ArchiveSearchModal isOpen={archiveOpen} onClose={() => setArchiveOpen(false)} />
    </div>
  );
}
