import React, { useState, useEffect } from 'react';
import { Sun, Moon, ArrowUpRight, Menu, X, Phone } from 'lucide-react';
import { VaaEmblem } from './VaaLogo';
import { MAISON_CONTACT, buildWhatsAppLink } from '../data/maisonCatalog';

export default function MaisonNav({ theme = 'light', toggleTheme }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { name: 'Collections', href: '#collections' },
    { name: '360° Turntable', href: '#turntable' },
    { name: 'Diamond Guide', href: '#guide' },
    { name: 'Bespoke Order', href: '#concierge' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-3 sm:px-6 py-3 sm:py-4 transition-all duration-500 ease-atelier">
      <nav
        className={`max-w-7xl mx-auto rounded-full px-4 sm:px-6 py-2.5 flex items-center justify-between gap-3 transition-all duration-500 ease-atelier ${
          scrolled
            ? 'bg-white/90 dark:bg-[#12100E]/90 backdrop-blur-xl border border-[#C5983E]/25 shadow-[0_14px_40px_-14px_rgba(24,21,18,0.12)] dark:shadow-[0_16px_44px_-12px_rgba(0,0,0,0.8)]'
            : 'bg-white/75 dark:bg-[#12100E]/65 backdrop-blur-md border border-[#C5983E]/20'
        }`}
      >
        {/* Brand Identity */}
        <a href="#" className="flex items-center gap-2.5 group shrink-0">
          <div className="w-11 h-7 flex items-center justify-center transition-transform duration-500 ease-atelier group-hover:scale-105">
            <VaaEmblem className="w-11 h-7" />
          </div>
          <div className="leading-none">
            <span className="font-cinzel font-semibold text-sm sm:text-base tracking-[0.12em] text-gold-metallic block">
              VAA DIAMONDS
            </span>
            <span className="font-script text-sm sm:text-base text-[#3D3328] dark:text-[#DDD2C0] block -mt-0.5">
              Impression of Beauty
            </span>
          </div>
        </a>

        {/* Center Desktop Links */}
        <div className="hidden lg:flex items-center gap-1 shrink-0">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="px-3.5 py-1.5 rounded-full text-xs font-medium tracking-wide text-[#4A4036] dark:text-[#CEC4B4] hover:text-[#181512] dark:hover:text-white hover:bg-[#C5983E]/10 transition-all duration-300 ease-atelier"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Right Action Cluster */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href={MAISON_CONTACT.phoneHref}
            className="hidden xl:flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-mono text-[#6B5B47] dark:text-[#C5B9A5] bg-[#FAF7F2] dark:bg-white/5 border border-[#C5983E]/20 hover:border-[#C5983E]/50 transition-colors"
            title="Call Mumbai Salon"
          >
            <Phone className="w-3 h-3 text-[#A67C2E] dark:text-[#D9B75E]" strokeWidth={1.6} />
            <span>{MAISON_CONTACT.phoneDisplay}</span>
          </a>

          {/* Light / Obsidian Mode Toggle */}
          <button
            onClick={toggleTheme}
            className="p-2 sm:px-3 sm:py-1.5 rounded-full text-xs font-mono flex items-center gap-1.5 bg-[#FAF7F2] dark:bg-white/5 hover:bg-[#C5983E]/15 text-[#3D3328] dark:text-[#E5D9C3] border border-[#C5983E]/25 transition-all duration-300 cursor-pointer"
            aria-label="Toggle Light or Obsidian Theme"
            title={`Switch to ${theme === 'dark' ? 'Daylight Ivory' : 'Obsidian Velvet'} mode`}
          >
            {theme === 'dark' ? (
              <>
                <Sun className="w-3.5 h-3.5 text-[#E5C573]" strokeWidth={1.6} />
                <span className="hidden md:inline text-[11px]">Ivory</span>
              </>
            ) : (
              <>
                <Moon className="w-3.5 h-3.5 text-[#7B5416]" strokeWidth={1.6} />
                <span className="hidden md:inline text-[11px]">Obsidian</span>
              </>
            )}
          </button>

          {/* Button-in-Button Private Viewing CTA */}
          <a
            href={buildWhatsAppLink('Private Viewing & Bespoke Diamond Consultation (Mumbai)')}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex items-center gap-2 pl-4 pr-1.5 py-1.5 rounded-full text-xs font-semibold bg-[#181512] dark:bg-[#E5C573] text-[#FAF7F2] dark:text-[#12100E] hover:opacity-95 active:scale-[0.98] transition-all duration-300 ease-atelier group shadow-sm"
          >
            <span>Book Viewing</span>
            <span className="w-6 h-6 rounded-full bg-[#C5983E] dark:bg-[#12100E] text-[#12100E] dark:text-[#E5C573] flex items-center justify-center transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
              <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.75} />
            </span>
          </a>

          {/* Mobile Hamburger Morph Button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden relative w-10 h-10 rounded-full bg-[#FAF7F2] dark:bg-white/5 border border-[#C5983E]/25 flex items-center justify-center text-[#181512] dark:text-white cursor-pointer"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? (
              <X className="w-4 h-4 transition-transform duration-300 rotate-90" strokeWidth={1.6} />
            ) : (
              <Menu className="w-4 h-4" strokeWidth={1.6} />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Full-Width Glass Expansion */}
      {mobileOpen && (
        <div className="lg:hidden mt-2.5 max-w-7xl mx-auto p-5 rounded-3xl bg-white/95 dark:bg-[#12100E]/95 backdrop-blur-2xl border border-[#C5983E]/25 shadow-2xl">
          <div className="flex flex-col gap-1.5">
            {links.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="px-4 py-3 rounded-2xl text-sm font-medium text-[#2A241E] dark:text-[#EFE7DA] hover:bg-[#C5983E]/10 transition-colors"
              >
                {link.name}
              </a>
            ))}
            <div className="pt-3 mt-2 border-t border-[#C5983E]/20 flex flex-col gap-2.5">
              <div className="flex items-center justify-between px-3 text-xs font-mono text-[#6B5B47] dark:text-[#BDB09B]">
                <span>{MAISON_CONTACT.addressShort}</span>
                <a href={MAISON_CONTACT.phoneHref} className="font-bold text-[#9A7225] dark:text-[#E5C573]">
                  {MAISON_CONTACT.phoneDisplay}
                </a>
              </div>
              <a
                href={buildWhatsAppLink('Private Viewing & Bespoke Diamond Consultation (Mumbai)')}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-full bg-[#181512] dark:bg-[#E5C573] text-[#FAF7F2] dark:text-[#12100E] text-xs font-semibold"
              >
                <span>Book Private Viewing on WhatsApp</span>
                <ArrowUpRight className="w-4 h-4" strokeWidth={1.75} />
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
