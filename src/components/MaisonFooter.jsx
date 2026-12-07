import React from 'react';
import { ArrowUp, Phone, MapPin, MessageCircle } from 'lucide-react';
import { VaaFullLogo } from './VaaLogo';
import { MAISON_CONTACT, buildWhatsAppLink } from '../data/maisonCatalog';

export default function MaisonFooter() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="relative pt-20 pb-12 px-4 sm:px-8 lg:px-12 bg-[#FAF7F2] dark:bg-[#080706] border-t border-[#C5983E]/20 transition-colors duration-500">
      <div className="max-w-7xl mx-auto">
        {/* Top Row */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-10 pb-14 border-b border-[#C5983E]/20">
          <div className="flex flex-col items-start">
            <VaaFullLogo className="w-60 sm:w-72" />
            <p className="mt-4 text-xs sm:text-sm text-[#574B3F] dark:text-[#BDB09B] font-light max-w-md leading-relaxed">
              Natural &amp; Certified Lab-Grown Diamonds • Fancy Pink &amp;
              Coloured Solitaires • Exclusively Crafted On Order in{' '}
              {MAISON_CONTACT.addressFull}.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={buildWhatsAppLink('Direct Concierge Inquiry (Mumbai)')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#181512] dark:bg-[#E5C573] text-[#FAF7F2] dark:text-[#12100E] text-xs font-semibold shadow-sm hover:opacity-95 transition-opacity"
            >
              <MessageCircle className="w-4 h-4" strokeWidth={1.6} />
              <span>WhatsApp Concierge</span>
            </a>

            <a
              href={MAISON_CONTACT.phoneHref}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white dark:bg-white/5 border border-[#C5983E]/30 text-xs font-mono font-semibold text-[#181512] dark:text-white hover:border-[#C5983E] transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#9A7225] dark:text-[#E5C573]" strokeWidth={1.6} />
              <span>{MAISON_CONTACT.phoneDisplay}</span>
            </a>

            <button
              onClick={scrollToTop}
              className="p-3 rounded-full bg-white dark:bg-white/5 border border-[#C5983E]/25 text-[#7B5416] dark:text-[#E5C573] hover:border-[#C5983E] transition-colors cursor-pointer"
              aria-label="Return to top"
              title="Return to top"
            >
              <ArrowUp className="w-4 h-4" strokeWidth={1.6} />
            </button>
          </div>
        </div>

        {/* Links & Salon Metadata */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 py-12 border-b border-[#C5983E]/15 text-xs">
          <div className="space-y-3">
            <span className="font-mono uppercase tracking-[0.18em] text-[#9A7225] dark:text-[#E5C573] font-semibold block">
              Collections
            </span>
            <ul className="space-y-2 text-[#4F4438] dark:text-[#C5B9A5]">
              <li>
                <a href="#collections" className="hover:text-[#181512] dark:hover:text-white transition-colors">
                  Fancy Pink &amp; Pastel Diamonds
                </a>
              </li>
              <li>
                <a href="#collections" className="hover:text-[#181512] dark:hover:text-white transition-colors">
                  Tennis &amp; Line Bracelets
                </a>
              </li>
              <li>
                <a href="#collections" className="hover:text-[#181512] dark:hover:text-white transition-colors">
                  Bridal Collar Suites &amp; Solitaires
                </a>
              </li>
              <li>
                <a href="#turntable" className="hover:text-[#181512] dark:hover:text-white transition-colors">
                  360° Obsidian Turntable Reels
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <span className="font-mono uppercase tracking-[0.18em] text-[#9A7225] dark:text-[#E5C573] font-semibold block">
              Education &amp; Ordering
            </span>
            <ul className="space-y-2 text-[#4F4438] dark:text-[#C5B9A5]">
              <li>
                <a href="#guide" className="hover:text-[#181512] dark:hover:text-white transition-colors">
                  Natural vs. Lab-Grown Diamonds
                </a>
              </li>
              <li>
                <a href="#guide" className="hover:text-[#181512] dark:hover:text-white transition-colors">
                  10 Signature Cut Silhouettes
                </a>
              </li>
              <li>
                <a href="#guide" className="hover:text-[#181512] dark:hover:text-white transition-colors">
                  12-Month Birthstone Calendar
                </a>
              </li>
              <li>
                <a href="#concierge" className="hover:text-[#181512] dark:hover:text-white transition-colors">
                  Bespoke Commission Builder
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <span className="font-mono uppercase tracking-[0.18em] text-[#9A7225] dark:text-[#E5C573] font-semibold block">
              Mumbai Salon &amp; Hotline
            </span>
            <div className="space-y-2.5 text-[#4F4438] dark:text-[#C5B9A5]">
              <p className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#9A7225] dark:text-[#E5C573] shrink-0 mt-0.5" strokeWidth={1.6} />
                <span>{MAISON_CONTACT.addressFull}</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#9A7225] dark:text-[#E5C573] shrink-0" strokeWidth={1.6} />
                <a
                  href={MAISON_CONTACT.phoneHref}
                  className="font-mono font-semibold text-[#181512] dark:text-white hover:underline"
                >
                  {MAISON_CONTACT.phoneDisplay}
                </a>
              </p>
              <p className="text-[11px] font-mono text-[#7D6E5D]">
                By Appointment &bull; Bespoke Orders Pan-India
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-mono text-[#7D6E5D]">
          <p>
            &copy; {new Date().getFullYear()} {MAISON_CONTACT.brand} &mdash;{' '}
            {MAISON_CONTACT.tagline}. All rights reserved.
          </p>
          <span>{MAISON_CONTACT.addressFull}</span>
        </div>
      </div>
    </footer>
  );
}
