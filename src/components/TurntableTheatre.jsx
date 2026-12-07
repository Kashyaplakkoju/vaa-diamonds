import React, { useState, useMemo } from 'react';
import { Play, Pause, Volume2, VolumeX, ArrowUpRight, Film } from 'lucide-react';
import {
  TURNTABLE_CATEGORIES,
  TURNTABLE_REELS,
  buildWhatsAppLink,
} from '../data/maisonCatalog';
import { useReveal } from '../hooks/useReveal';

export default function TurntableTheatre() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [activeReelId, setActiveReelId] = useState(TURNTABLE_REELS[0].id);
  const [muted, setMuted] = useState(true);
  const [sectionRef, isVisible] = useReveal();

  const filteredReels = useMemo(() => {
    if (activeCategory === 'all') return TURNTABLE_REELS;
    return TURNTABLE_REELS.filter((r) => r.categoryKey === activeCategory);
  }, [activeCategory]);

  const currentReel = useMemo(
    () =>
      filteredReels.find((r) => r.id === activeReelId) ||
      filteredReels[0] ||
      TURNTABLE_REELS[0],
    [filteredReels, activeReelId]
  );

  const getCount = (catId) =>
    catId === 'all'
      ? TURNTABLE_REELS.length
      : TURNTABLE_REELS.filter((r) => r.categoryKey === catId).length;

  const handleSelectCategory = (catId) => {
    setActiveCategory(catId);
    const list =
      catId === 'all'
        ? TURNTABLE_REELS
        : TURNTABLE_REELS.filter((r) => r.categoryKey === catId);
    if (list.length > 0 && !list.some((r) => r.id === activeReelId)) {
      setActiveReelId(list[0].id);
    }
  };

  return (
    <section
      id="turntable"
      ref={sectionRef}
      className="relative py-24 sm:py-32 px-4 sm:px-8 lg:px-12 bg-[#F3EDE2] dark:bg-[#0D0B0A] border-t border-[#C5983E]/15 transition-colors duration-500"
    >
      <div
        className={`max-w-7xl mx-auto transition-all duration-700 ease-atelier ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}
      >
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/85 dark:bg-white/5 border border-[#C5983E]/30 text-[10px] font-mono uppercase tracking-[0.2em] text-[#7B5416] dark:text-[#E5C573] mb-3 shadow-sm">
              <Film className="w-3 h-3" strokeWidth={1.5} />
              <span>360° Macro Showcase</span>
            </div>
            <h2 className="font-editorial font-medium text-3xl sm:text-5xl lg:text-6xl text-[#181512] dark:text-[#F6F1E7] tracking-tight">
              Obsidian{' '}
              <span className="italic text-gold-metallic">Turntable Theatre</span>
            </h2>
          </div>

          <p className="max-w-md text-xs sm:text-sm text-[#574B3F] dark:text-[#BDB09B] font-light leading-relaxed">
            Inspect genuine fire, scintillation, and articulated clasp mechanics
            across {TURNTABLE_REELS.length} unretouched studio motion studies.
          </p>
        </div>

        {/* Main Double-Bezel Stage */}
        <div className="bezel-outer rounded-[2rem] p-2 sm:p-3">
          <div className="bezel-inner rounded-[1.6rem] p-4 sm:p-6 md:p-8 border border-[#C5983E]/15">
            {/* Filter Tabs */}
            <div className="flex flex-wrap items-center justify-between gap-3 pb-5 mb-6 border-b border-[#C5983E]/15">
              <div className="flex flex-wrap items-center gap-2">
                {TURNTABLE_CATEGORIES.map((cat) => {
                  const isActive = activeCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      onClick={() => handleSelectCategory(cat.id)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-mono transition-all duration-300 cursor-pointer flex items-center gap-2 ${
                        isActive
                          ? 'bg-[#181512] dark:bg-[#E5C573] text-[#FAF7F2] dark:text-[#12100E] font-semibold shadow-sm'
                          : 'bg-[#FAF7F2] dark:bg-white/5 text-[#574B3F] dark:text-[#CEC4B4] border border-[#C5983E]/20 hover:border-[#C5983E]/50'
                      }`}
                    >
                      <span>{cat.label}</span>
                      <span
                        className={`px-1.5 py-0.5 rounded-full text-[10px] ${
                          isActive
                            ? 'bg-[#C5983E]/30 dark:bg-black/15'
                            : 'bg-white dark:bg-white/10'
                        }`}
                      >
                        {getCount(cat.id)}
                      </span>
                    </button>
                  );
                })}
              </div>

              <span className="text-[11px] font-mono text-[#7B5416] dark:text-[#E5C573]">
                {filteredReels.length} Motion Studies
              </span>
            </div>

            {/* Split Cinema Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Left Player Stage */}
              <div className="lg:col-span-7 flex flex-col">
                <div className="relative rounded-2xl overflow-hidden bg-[#050505] border border-[#C5983E]/25 aspect-square sm:aspect-[4/3.6] flex items-center justify-center shadow-2xl">
                  <video
                    key={currentReel.id}
                    src={currentReel.video}
                    poster={currentReel.poster}
                    autoPlay
                    loop
                    muted={muted}
                    playsInline
                    controls
                    className="w-full h-full object-contain bg-[#050505]"
                  />

                  {/* Mute Quick Toggle Badge */}
                  <button
                    onClick={() => setMuted(!muted)}
                    className="absolute top-3.5 right-3.5 z-10 px-3 py-1.5 rounded-full bg-black/75 hover:bg-black text-white border border-white/15 backdrop-blur-md flex items-center gap-1.5 text-[10px] font-mono cursor-pointer transition-colors"
                    aria-label={muted ? 'Unmute video' : 'Mute video'}
                  >
                    {muted ? (
                      <>
                        <VolumeX className="w-3.5 h-3.5 text-[#E5C573]" strokeWidth={1.6} />
                        <span>Muted</span>
                      </>
                    ) : (
                      <>
                        <Volume2 className="w-3.5 h-3.5 text-[#E5C573]" strokeWidth={1.6} />
                        <span>Audio On</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Active Piece Summary Bar */}
                <div className="mt-4 p-4 sm:p-5 rounded-2xl bg-[#FAF7F2] dark:bg-white/[0.03] border border-[#C5983E]/20 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2 text-[10px] font-mono text-[#9A7225] dark:text-[#E5C573] mb-1">
                      <span className="px-2 py-0.5 rounded bg-[#C5983E]/15 border border-[#C5983E]/25 font-semibold">
                        {currentReel.category}
                      </span>
                      <span>{currentReel.metal}</span>
                      <span>&bull;</span>
                      <span>{currentReel.duration}</span>
                    </div>
                    <h3 className="font-editorial font-semibold text-xl sm:text-2xl text-[#181512] dark:text-white leading-snug">
                      {currentReel.title}
                    </h3>
                    <p className="text-xs text-[#574B3F] dark:text-[#B5A895] mt-1 font-light">
                      {currentReel.description}
                    </p>
                  </div>

                  <a
                    href={buildWhatsAppLink(
                      `Video Reel Inquiry: ${currentReel.title} (${currentReel.metal})`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 pl-4 pr-2 py-2 rounded-full bg-[#181512] dark:bg-[#E5C573] text-[#FAF7F2] dark:text-[#12100E] text-xs font-semibold shrink-0 group shadow-sm"
                  >
                    <span>Commission Similar</span>
                    <span className="w-6 h-6 rounded-full bg-[#C5983E] dark:bg-[#12100E] text-[#12100E] dark:text-[#E5C573] flex items-center justify-center transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                      <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.6} />
                    </span>
                  </a>
                </div>
              </div>

              {/* Right Scrollable Vault Queue */}
              <div className="lg:col-span-5 flex flex-col">
                <div className="flex items-center justify-between mb-3 px-1">
                  <span className="text-xs font-mono uppercase tracking-[0.18em] text-[#7B5416] dark:text-[#E5C573] font-semibold">
                    Studio Reels ({filteredReels.length})
                  </span>
                  <span className="text-[11px] font-mono text-[#6B5B47] dark:text-[#9E907C]">
                    Select to view 360° loop
                  </span>
                </div>

                <div className="space-y-2.5 max-h-[560px] overflow-y-auto pr-1.5">
                  {filteredReels.map((reel, idx) => {
                    const isSelected = reel.id === currentReel.id;
                    return (
                      <button
                        key={reel.id}
                        onClick={() => setActiveReelId(reel.id)}
                        className={`w-full shrink-0 text-left p-2.5 rounded-2xl border transition-all duration-300 cursor-pointer flex items-center gap-3 group ${
                          isSelected
                            ? 'bg-[#C5983E]/12 border-[#C5983E]/60 shadow-sm'
                            : 'bg-[#FAF7F2] dark:bg-white/[0.03] border-[#C5983E]/15 hover:border-[#C5983E]/40'
                        }`}
                      >
                        <div className="relative w-20 h-20 rounded-xl overflow-hidden bg-[#060606] shrink-0 border border-black/15 dark:border-white/10">
                          <img
                            src={reel.poster}
                            alt={reel.title}
                            loading="lazy"
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                          <div
                            className={`absolute inset-0 flex items-center justify-center ${
                              isSelected ? 'bg-black/25' : 'bg-black/35 group-hover:bg-black/15'
                            }`}
                          >
                            <div
                              className={`w-7 h-7 rounded-full flex items-center justify-center ${
                                isSelected
                                  ? 'bg-[#E5C573] text-[#12100E]'
                                  : 'bg-black/65 text-white'
                              }`}
                            >
                              {isSelected ? (
                                <Pause className="w-3 h-3" strokeWidth={2} />
                              ) : (
                                <Play className="w-3 h-3 fill-current ml-0.5" strokeWidth={1.8} />
                              )}
                            </div>
                          </div>
                          <span className="absolute bottom-1 right-1 px-1.5 py-0.5 rounded bg-black/80 text-[9px] font-mono text-white">
                            {reel.duration}
                          </span>
                        </div>

                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-2 mb-0.5">
                            <span className="text-[10px] font-mono uppercase tracking-wider text-[#9A7225] dark:text-[#E5C573] font-semibold truncate">
                              {reel.category}
                            </span>
                            <span className="text-[10px] font-mono text-[#8A7D6D] shrink-0">
                              {String(idx + 1).padStart(2, '0')}
                            </span>
                          </div>
                          <h4 className="font-editorial font-semibold text-base text-[#181512] dark:text-white leading-tight line-clamp-1">
                            {reel.title}
                          </h4>
                          <p className="text-[11px] font-mono text-[#6B5B47] dark:text-[#A99B87] mt-1 truncate">
                            {reel.metal}
                          </p>
                        </div>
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
