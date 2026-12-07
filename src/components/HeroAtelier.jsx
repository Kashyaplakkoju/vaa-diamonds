import React, { useState } from 'react';
import { ArrowUpRight, Sparkles, Play, ShieldCheck, Gem, MapPin } from 'lucide-react';
import { MAISON_CONTACT, buildWhatsAppLink } from '../data/maisonCatalog';

const HERO_SPOTLIGHTS = [
  {
    id: 'video-bracelet',
    type: 'video',
    label: '360° Line Turntable',
    title: '18K Rose Gold Diamond Line Bracelet',
    caption: 'Live studio turntable rotation • Exclusively crafted on order',
    video: '/videos/rosegold-classic-tennis.mp4',
    poster: '/video-posters/rosegold-classic-tennis.jpg',
    image: '/video-posters/rosegold-classic-tennis.jpg',
  },
  {
    id: 'photo-collar',
    type: 'image',
    label: 'High Jewellery Suite',
    title: 'Botanical Marquise Collar Suite',
    caption: 'Graduated marquise & pear cluster • 18K White Gold / Platinum',
    image: '/images/haute-marquise-collar-necklace.webp',
  },
  {
    id: 'photo-pink-ring',
    type: 'image',
    label: 'Fancy Pink Solitaire',
    title: 'Morgan-Rose Cathedral Solitaire',
    caption: '18K Rose Gold • Marquise shoulder gallery',
    image: '/images/pink-solitaire-ring-profile.webp',
  },
];

export default function HeroAtelier() {
  const [spotlightIndex, setSpotlightIndex] = useState(0);
  const activeSlide = HERO_SPOTLIGHTS[spotlightIndex];

  return (
    <section className="relative min-h-[100dvh] flex flex-col justify-center pt-28 sm:pt-32 pb-16 sm:pb-24 px-4 sm:px-8 lg:px-12 overflow-hidden">
      {/* Subtle Radial Champagne Halo */}
      <div
        className="absolute -top-32 right-0 w-[680px] h-[680px] rounded-full pointer-events-none opacity-45 dark:opacity-20 blur-[130px]"
        style={{
          background:
            'radial-gradient(circle, rgba(212,175,55,0.28) 0%, rgba(197,152,62,0.08) 55%, transparent 75%)',
        }}
      />

      <div className="max-w-7xl mx-auto w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Editorial Typography & Value Story */}
          <div className="lg:col-span-6 space-y-6 sm:space-y-8">
            {/* Eyebrow Micro-Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/80 dark:bg-white/5 border border-[#C5983E]/30 text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.2em] text-[#7B5416] dark:text-[#E5C573] shadow-sm">
              <Sparkles className="w-3.5 h-3.5" strokeWidth={1.5} />
              <span>Mumbai Bespoke Maison &bull; Made On Order</span>
            </div>

            {/* Monumental Editorial Display Headline */}
            <h1 className="font-editorial font-medium text-4xl sm:text-6xl lg:text-[4.25rem] xl:text-[4.75rem] leading-[1.03] tracking-tight text-[#181512] dark:text-[#F6F1E7]">
              Impression of{' '}
              <span className="block italic font-semibold text-gold-metallic">
                Eternal Brilliance.
              </span>
            </h1>

            {/* Honest Concise Story */}
            <p className="max-w-xl text-sm sm:text-base md:text-lg text-[#4F4438] dark:text-[#C5B9A5] font-light leading-relaxed">
              Crafted individually in{' '}
              <strong className="font-medium text-[#181512] dark:text-white">
                Mumbai, Maharashtra
              </strong>
              , VAA Diamonds curates rare fancy-coloured solitaires, articulated
              tennis bracelets, and bridal high jewellery in both natural
              earth-mined and certified lab-grown diamonds.
            </p>

            {/* Tactile CTA Pair with Button-in-Button Architecture */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-1">
              <a
                href="#collections"
                className="inline-flex items-center justify-between sm:justify-center gap-3 pl-6 pr-2 py-2.5 rounded-full bg-[#181512] dark:bg-[#E5C573] text-[#FAF7F2] dark:text-[#12100E] text-xs sm:text-sm font-semibold active:scale-[0.98] transition-all duration-500 ease-atelier group shadow-lg shadow-black/10"
              >
                <span>Explore Collections</span>
                <span className="w-8 h-8 rounded-full bg-[#C5983E] dark:bg-[#12100E] text-[#12100E] dark:text-[#E5C573] flex items-center justify-center transition-transform duration-500 ease-atelier group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:scale-105">
                  <ArrowUpRight className="w-4 h-4" strokeWidth={1.6} />
                </span>
              </a>

              <a
                href={buildWhatsAppLink(
                  'Private Diamond Consultation & Custom Order (Mumbai)'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full bg-white dark:bg-white/5 hover:bg-[#FAF7F2] dark:hover:bg-white/10 text-[#181512] dark:text-[#F4EFE6] border border-[#C5983E]/35 text-xs sm:text-sm font-medium active:scale-[0.98] transition-all duration-500 ease-atelier shadow-sm"
              >
                <Play className="w-3.5 h-3.5 text-[#9A7225] dark:text-[#E5C573]" strokeWidth={1.6} />
                <span>Book Private Viewing</span>
              </a>
            </div>

            {/* Subtle Trust Credentials Strip */}
            <div className="pt-6 border-t border-[#C5983E]/20 grid grid-cols-1 xs:grid-cols-3 gap-4 sm:gap-6 text-xs">
              <div className="flex items-start gap-2.5">
                <Gem className="w-4 h-4 text-[#A67C2E] dark:text-[#E5C573] shrink-0 mt-0.5" strokeWidth={1.4} />
                <div>
                  <span className="font-semibold text-[#181512] dark:text-white block">
                    Natural &amp; Lab-Grown
                  </span>
                  <span className="text-[11px] text-[#6B5B47] dark:text-[#A99B87]">
                    Certified grading clarity
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <ShieldCheck className="w-4 h-4 text-[#A67C2E] dark:text-[#E5C573] shrink-0 mt-0.5" strokeWidth={1.4} />
                <div>
                  <span className="font-semibold text-[#181512] dark:text-white block">
                    Exclusively On Order
                  </span>
                  <span className="text-[11px] text-[#6B5B47] dark:text-[#A99B87]">
                    Bespoke size &amp; carat specs
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#A67C2E] dark:text-[#E5C573] shrink-0 mt-0.5" strokeWidth={1.4} />
                <div>
                  <span className="font-semibold text-[#181512] dark:text-white block">
                    Mumbai Concierge
                  </span>
                  <a
                    href={MAISON_CONTACT.phoneHref}
                    className="text-[11px] font-mono text-[#9A7225] dark:text-[#E5C573] hover:underline"
                  >
                    {MAISON_CONTACT.phoneDisplay}
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Double-Bezel Museum Vitrine Showcase */}
          <div className="lg:col-span-6">
            <div className="bezel-outer rounded-[2rem] p-2 sm:p-2.5">
              <div className="rounded-[1.6rem] overflow-hidden bg-[#0D0B0A] border border-white/10 shadow-2xl">
                {/* Media Frame */}
                <div className="relative aspect-[4/4.2] sm:aspect-square bg-[#0A0908] overflow-hidden">
                  {activeSlide.type === 'video' ? (
                    <video
                      key={activeSlide.video}
                      src={activeSlide.video}
                      poster={activeSlide.poster}
                      autoPlay
                      loop
                      muted
                      playsInline
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <img
                      src={activeSlide.image}
                      alt={activeSlide.title}
                      className={`w-full h-full ${
                        activeSlide.id === 'photo-collar'
                          ? 'object-contain bg-white p-4 sm:p-6'
                          : 'object-cover'
                      } transition-transform duration-700 ease-atelier hover:scale-[1.03]`}
                    />
                  )}

                  {/* Subtle Top Spotlight Tag */}
                  <div className="absolute top-4 left-4 z-10 px-3 py-1 rounded-full bg-black/70 backdrop-blur-md border border-[#E5C573]/30 text-[10px] font-mono uppercase tracking-[0.18em] text-[#E5C573]">
                    {activeSlide.label}
                  </div>

                  {/* Bottom Info Glass Strip */}
                  <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-4 p-3.5 sm:p-4 rounded-2xl bg-black/75 backdrop-blur-md border border-white/10 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <h2 className="font-editorial font-semibold text-base sm:text-xl text-white truncate">
                        {activeSlide.title}
                      </h2>
                      <p className="text-[11px] text-[#C8BBA7] truncate">
                        {activeSlide.caption}
                      </p>
                    </div>
                    <a
                      href={buildWhatsAppLink(activeSlide.title)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3.5 py-2 rounded-full bg-[#E5C573] text-[#12100E] text-[11px] font-semibold shrink-0 hover:bg-[#F2DD9B] transition-colors"
                    >
                      Inquire
                    </a>
                  </div>
                </div>

                {/* Showcase Selector Strip */}
                <div className="p-2.5 sm:p-3 bg-[#12100E] border-t border-white/10 grid grid-cols-3 gap-2">
                  {HERO_SPOTLIGHTS.map((slide, idx) => {
                    const isSelected = idx === spotlightIndex;
                    return (
                      <button
                        key={slide.id}
                        onClick={() => setSpotlightIndex(idx)}
                        className={`flex items-center gap-2 p-1.5 sm:p-2 rounded-xl border text-left transition-all duration-300 cursor-pointer ${
                          isSelected
                            ? 'bg-[#E5C573]/15 border-[#E5C573]/60 text-white'
                            : 'bg-white/[0.03] border-white/5 text-[#A79B8A] hover:border-white/20 hover:text-white'
                        }`}
                      >
                        <img
                          src={slide.poster || slide.image}
                          alt={slide.label}
                          className="w-9 h-9 rounded-lg object-cover shrink-0 bg-black"
                        />
                        <span className="text-[10px] sm:text-[11px] font-mono leading-tight line-clamp-2">
                          {slide.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
