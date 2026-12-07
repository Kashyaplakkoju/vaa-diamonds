import React, { useState, useMemo } from 'react';
import { Sparkles, ArrowUpRight, X, MessageCircle, Eye } from 'lucide-react';
import {
  COLLECTION_CATEGORIES,
  JEWELLERY_PIECES,
  buildWhatsAppLink,
} from '../data/maisonCatalog';
import { useReveal } from '../hooks/useReveal';

export default function CollectionsGallery() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedPiece, setSelectedPiece] = useState(null);
  const [sectionRef, isVisible] = useReveal();

  const filteredPieces = useMemo(() => {
    if (activeCategory === 'all') return JEWELLERY_PIECES;
    return JEWELLERY_PIECES.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const getCount = (catId) =>
    catId === 'all'
      ? JEWELLERY_PIECES.length
      : JEWELLERY_PIECES.filter((p) => p.category === catId).length;

  // Cards with pure white product backgrounds render best with object-contain inside ivory mat
  const whiteMatIds = new Set([
    'pink-cushion-halo-studs',
    'pink-pear-drops',
    'haute-marquise-collar',
    'royal-chandelier-suite',
  ]);

  return (
    <section
      id="collections"
      ref={sectionRef}
      className="relative py-24 sm:py-32 px-4 sm:px-8 lg:px-12 border-t border-[#C5983E]/15"
    >
      <div
        className={`max-w-7xl mx-auto transition-all duration-700 ease-atelier ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}
      >
        {/* Editorial Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/80 dark:bg-white/5 border border-[#C5983E]/25 text-[10px] font-mono uppercase tracking-[0.2em] text-[#7B5416] dark:text-[#E5C573] mb-3 shadow-sm">
              <Sparkles className="w-3 h-3" strokeWidth={1.5} />
              <span>Curated Vault</span>
            </div>
            <h2 className="font-editorial font-medium text-3xl sm:text-5xl lg:text-6xl text-[#181512] dark:text-[#F6F1E7] tracking-tight">
              Signature <span className="italic text-gold-metallic">Creations</span>
            </h2>
          </div>

          <p className="max-w-md text-xs sm:text-sm text-[#574B3F] dark:text-[#BDB09B] font-light leading-relaxed">
            Every photograph captures an authentic VAA craft piece. Select any
            creation to inspect its cut geometry or commission a made-to-measure
            edition in Mumbai.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center gap-2 mb-10">
          {COLLECTION_CATEGORIES.map((cat) => {
            const active = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 rounded-full text-xs font-mono transition-all duration-300 ease-atelier cursor-pointer flex items-center gap-2 ${
                  active
                    ? 'bg-[#181512] dark:bg-[#E5C573] text-[#FAF7F2] dark:text-[#12100E] font-semibold shadow-md'
                    : 'bg-white/85 dark:bg-white/5 text-[#574B3F] dark:text-[#CEC4B4] border border-[#C5983E]/20 hover:border-[#C5983E]/50'
                }`}
              >
                <span>{cat.label}</span>
                <span
                  className={`px-1.5 py-0.5 rounded-full text-[10px] ${
                    active
                      ? 'bg-[#C5983E]/30 dark:bg-black/15'
                      : 'bg-[#FAF7F2] dark:bg-white/10'
                  }`}
                >
                  {getCount(cat.id)}
                </span>
              </button>
            );
          })}
        </div>

        {/* Asymmetric Editorial Masonry-Feel Grid with Double-Bezel Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {filteredPieces.map((piece, idx) => {
            const isWhiteMat = whiteMatIds.has(piece.id);
            const isHeroSpan =
              activeCategory === 'all' && idx === 0
                ? 'sm:col-span-2 lg:col-span-2'
                : '';

            return (
              <article
                key={piece.id}
                className={`bezel-outer rounded-[1.85rem] p-1.5 transition-all duration-500 ease-atelier hover:-translate-y-1 group ${isHeroSpan}`}
              >
                <div className="bezel-inner rounded-[1.5rem] overflow-hidden h-full flex flex-col justify-between border border-black/[0.04] dark:border-white/[0.05]">
                  {/* Image Viewport */}
                  <div
                    onClick={() => setSelectedPiece(piece)}
                    className={`relative overflow-hidden cursor-pointer ${
                      isHeroSpan
                        ? 'aspect-[4/3] lg:aspect-[16/10]'
                        : 'aspect-[4/4.3]'
                    } ${isWhiteMat ? 'bg-white p-4 sm:p-6' : 'bg-[#12100E]'}`}
                  >
                    <img
                      src={piece.image}
                      alt={piece.title}
                      loading="lazy"
                      className={`w-full h-full transition-transform duration-700 ease-atelier group-hover:scale-[1.04] ${
                        isWhiteMat ? 'object-contain' : 'object-cover'
                      }`}
                    />

                    {/* Subtle Floating Corner Inspect Pill */}
                    <div className="absolute top-3.5 left-3.5 px-2.5 py-1 rounded-full bg-white/90 dark:bg-[#12100E]/85 backdrop-blur-md border border-[#C5983E]/25 text-[10px] font-mono uppercase tracking-wider text-[#7B5416] dark:text-[#E5C573]">
                      {piece.categoryLabel}
                    </div>

                    <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 px-3 py-1.5 rounded-full bg-[#181512]/85 text-white text-[11px] font-mono flex items-center gap-1.5 backdrop-blur-md">
                      <Eye className="w-3.5 h-3.5 text-[#E5C573]" strokeWidth={1.5} />
                      <span>Inspect</span>
                    </div>
                  </div>

                  {/* Card Details */}
                  <div className="p-5 sm:p-6 flex flex-col justify-between flex-1 gap-4">
                    <div>
                      <h3 className="font-editorial font-semibold text-xl sm:text-2xl text-[#181512] dark:text-[#F6F1E7] leading-tight">
                        {piece.title}
                      </h3>
                      <p className="text-[11px] font-mono text-[#9A7225] dark:text-[#D9B75E] mt-1">
                        {piece.cut} &bull; {piece.metal}
                      </p>
                      <p className="text-xs text-[#5B4F43] dark:text-[#B5A895] font-light leading-relaxed mt-2.5 line-clamp-2">
                        {piece.description}
                      </p>
                    </div>

                    <div className="pt-3.5 border-t border-[#C5983E]/15 flex items-center justify-between gap-3">
                      <button
                        onClick={() => setSelectedPiece(piece)}
                        className="text-xs font-medium text-[#181512] dark:text-[#E5D9C3] hover:text-[#9A7225] dark:hover:text-[#E5C573] transition-colors cursor-pointer"
                      >
                        View Details
                      </button>

                      <a
                        href={buildWhatsAppLink(`${piece.title} (${piece.cut})`)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#FAF7F2] dark:bg-white/5 hover:bg-[#181512] dark:hover:bg-[#E5C573] text-[#181512] dark:text-[#E5C573] hover:text-white dark:hover:text-[#12100E] border border-[#C5983E]/30 text-[11px] font-semibold transition-all duration-300"
                      >
                        <span>Inquire</span>
                        <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.6} />
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Lightbox Quick-View Modal */}
      {selectedPiece && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/75 backdrop-blur-md"
          onClick={() => setSelectedPiece(null)}
        >
          <div
            className="bezel-outer rounded-[2rem] p-2 max-w-4xl w-full max-h-[92vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bezel-inner rounded-[1.6rem] overflow-hidden grid grid-cols-1 md:grid-cols-2 relative">
              <button
                onClick={() => setSelectedPiece(null)}
                className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-white/90 dark:bg-[#181512]/90 border border-[#C5983E]/30 flex items-center justify-center text-[#181512] dark:text-white cursor-pointer hover:scale-105 transition-transform"
                aria-label="Close modal"
              >
                <X className="w-4 h-4" strokeWidth={1.6} />
              </button>

              <div
                className={`aspect-square flex items-center justify-center ${
                  whiteMatIds.has(selectedPiece.id)
                    ? 'bg-white p-6'
                    : 'bg-[#0D0B0A]'
                }`}
              >
                <img
                  src={selectedPiece.image}
                  alt={selectedPiece.title}
                  className={`w-full h-full ${
                    whiteMatIds.has(selectedPiece.id)
                      ? 'object-contain'
                      : 'object-cover'
                  }`}
                />
              </div>

              <div className="p-6 sm:p-8 flex flex-col justify-between gap-6">
                <div className="space-y-4">
                  <span className="inline-block px-3 py-1 rounded-full bg-[#C5983E]/15 text-[#7B5416] dark:text-[#E5C573] text-[10px] font-mono uppercase tracking-[0.18em] font-semibold">
                    {selectedPiece.categoryLabel}
                  </span>
                  <h3 className="font-editorial font-semibold text-2xl sm:text-3xl text-[#181512] dark:text-[#F6F1E7] leading-tight">
                    {selectedPiece.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#4F4438] dark:text-[#C5B9A5] font-light leading-relaxed">
                    {selectedPiece.description}
                  </p>

                  <div className="p-4 rounded-2xl bg-[#FAF7F2] dark:bg-white/[0.03] border border-[#C5983E]/20 space-y-2.5 text-xs font-mono">
                    <div className="flex justify-between gap-4">
                      <span className="text-[#6B5B47] dark:text-[#9E907C]">Cut &amp; Setting:</span>
                      <span className="text-right font-semibold text-[#181512] dark:text-white">
                        {selectedPiece.cut}
                      </span>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span className="text-[#6B5B47] dark:text-[#9E907C]">Precious Metal:</span>
                      <span className="text-right font-semibold text-[#181512] dark:text-white">
                        {selectedPiece.metal}
                      </span>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span className="text-[#6B5B47] dark:text-[#9E907C]">Availability:</span>
                      <span className="text-right font-semibold text-[#9A7225] dark:text-[#E5C573]">
                        {selectedPiece.origin}
                      </span>
                    </div>
                  </div>
                </div>

                <a
                  href={buildWhatsAppLink(
                    `Inquiry for ${selectedPiece.title} (${selectedPiece.cut}, ${selectedPiece.metal})`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2.5 py-3.5 px-6 rounded-full bg-[#181512] dark:bg-[#E5C573] text-[#FAF7F2] dark:text-[#12100E] text-xs sm:text-sm font-semibold hover:opacity-95 transition-opacity"
                >
                  <MessageCircle className="w-4 h-4" strokeWidth={1.6} />
                  <span>Request Custom Quote on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
