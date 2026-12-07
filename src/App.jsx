import React, { useState, useEffect } from 'react';
import MaisonNav from './components/MaisonNav';
import HeroAtelier from './components/HeroAtelier';
import CollectionsGallery from './components/CollectionsGallery';
import TurntableTheatre from './components/TurntableTheatre';
import DiamondAtelierGuide from './components/DiamondAtelierGuide';
import BespokeConcierge from './components/BespokeConcierge';
import MaisonFooter from './components/MaisonFooter';

export default function App() {
  const [theme, setTheme] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('vaa-theme') || 'light';
    }
    return 'light';
  });

  useEffect(() => {
    const metaColorScheme = document.querySelector('meta[name="color-scheme"]');
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
      document.documentElement.classList.remove('light');
      if (metaColorScheme) metaColorScheme.content = 'dark';
    } else {
      document.documentElement.classList.remove('dark');
      document.documentElement.classList.add('light');
      if (metaColorScheme) metaColorScheme.content = 'light';
    }
    localStorage.setItem('vaa-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] dark:bg-[#090807] text-[#181512] dark:text-[#F4EFE6] selection:bg-[#C5983E] selection:text-[#12100E] overflow-x-hidden transition-colors duration-500">
      {/* Fixed Pointer-Events-None Paper Grain Texture */}
      <div className="atelier-grain" aria-hidden="true" />

      <MaisonNav theme={theme} toggleTheme={toggleTheme} />

      <main className="w-full max-w-full overflow-x-hidden">
        <HeroAtelier />
        <CollectionsGallery />
        <TurntableTheatre />
        <DiamondAtelierGuide />
        <BespokeConcierge />
      </main>

      <MaisonFooter />
    </div>
  );
}
