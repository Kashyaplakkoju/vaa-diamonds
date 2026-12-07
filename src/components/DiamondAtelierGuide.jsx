import React, { useState } from 'react';
import { Gem, Sparkles, Compass, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { BIRTHSTONES, buildWhatsAppLink } from '../data/maisonCatalog';
import { useReveal } from '../hooks/useReveal';

const CUT_SHAPES = [
  { name: 'Cushion', note: 'Pillow-soft rounded corners delivering vintage romantic fire.' },
  { name: 'Princess', note: 'Architectural square profile with bold edge-to-edge sparkle.' },
  { name: 'Heart', note: 'Precision cleft symmetry crafted for heirloom gestures.' },
  { name: 'Marquise', note: 'Elongated navette silhouette that maximizes visual carat spread.' },
  { name: 'Oval', note: 'Graceful elongated facets offering timeless finger & wrist lengthening.' },
  { name: 'Pear', note: 'Luminous teardrop fusion pairing brilliant depth with pointed grace.' },
  { name: 'Radiant', note: 'Trimmed rectangular frame engineered for intense crushed-ice shimmer.' },
  { name: 'Emerald', note: 'Clean parallel step-facets emphasizing high crystal clarity.' },
  { name: 'Asscher', note: 'Square octagonal step-cut renowned for hypnotic concentric reflections.' },
];

export default function DiamondAtelierGuide() {
  const [activeTab, setActiveTab] = useState('origin'); // 'origin' | 'cuts' | 'birthstones'
  const [selectedCut, setSelectedCut] = useState(CUT_SHAPES[4]);
  const [selectedMonth, setSelectedMonth] = useState(BIRTHSTONES[3]); // April Diamond default
  const [sectionRef, isVisible] = useReveal();

  return (
    <section
      id="guide"
      ref={sectionRef}
      className="relative py-24 sm:py-32 px-4 sm:px-8 lg:px-12 border-t border-[#C5983E]/15"
    >
      <div
        className={`max-w-7xl mx-auto transition-all duration-700 ease-atelier ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}
      >
        {/* Header & Tab Switcher */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/85 dark:bg-white/5 border border-[#C5983E]/30 text-[10px] font-mono uppercase tracking-[0.2em] text-[#7B5416] dark:text-[#E5C573] mb-3 shadow-sm">
              <Compass className="w-3 h-3" strokeWidth={1.5} />
              <span>Collector Education</span>
            </div>
            <h2 className="font-editorial font-medium text-3xl sm:text-5xl lg:text-6xl text-[#181512] dark:text-[#F6F1E7] tracking-tight">
              The Diamond{' '}
              <span className="italic text-gold-metallic">Know-How</span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {[
              { id: 'origin', label: 'Natural vs. Lab-Grown' },
              { id: 'cuts', label: 'Diamond Cut Architecture' },
              { id: 'birthstones', label: 'Birthstones by Month' },
            ].map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-4 py-2 rounded-full text-xs font-mono transition-all duration-300 cursor-pointer ${
                    active
                      ? 'bg-[#181512] dark:bg-[#E5C573] text-[#FAF7F2] dark:text-[#12100E] font-semibold shadow-sm'
                      : 'bg-white/85 dark:bg-white/5 text-[#574B3F] dark:text-[#CEC4B4] border border-[#C5983E]/20 hover:border-[#C5983E]/50'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* TAB 1: NATURAL VS LAB-GROWN */}
        {activeTab === 'origin' && (
          <div className="bezel-outer rounded-[2rem] p-2 sm:p-3">
            <div className="bezel-inner rounded-[1.6rem] p-5 sm:p-8 md:p-10 space-y-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-7 space-y-4">
                  <div className="rounded-2xl overflow-hidden border border-[#C5983E]/20 shadow-lg bg-[#0D0B0A]">
                    <img
                      src="/images/guide-rough-vs-polished-dark.webp"
                      alt="Natural vs Lab-Grown Rough Crystal and Polished Diamond Comparison"
                      className="w-full h-auto object-cover"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="rounded-2xl overflow-hidden border border-[#C5983E]/20">
                      <img
                        src="/images/guide-natural-vs-lab-top.webp"
                        alt="Top-down optical brilliance comparison"
                        className="w-full h-auto object-cover"
                      />
                    </div>
                    <div className="rounded-2xl overflow-hidden border border-[#C5983E]/20 bg-[#1B1D1F]">
                      <img
                        src="/images/guide-natural-vs-lab-dark.webp"
                        alt="Rough octahedron versus lab-grown brilliant crystal"
                        className="w-full h-auto object-cover"
                      />
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-5 space-y-6">
                  <div>
                    <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#9A7225] dark:text-[#E5C573] font-semibold">
                      Transparent Sourcing
                    </span>
                    <h3 className="font-editorial font-semibold text-2xl sm:text-4xl text-[#181512] dark:text-white mt-1.5 leading-tight">
                      Identical Optical Physics. Your Choice of Origin.
                    </h3>
                    <p className="text-xs sm:text-sm text-[#574B3F] dark:text-[#C5B9A5] font-light leading-relaxed mt-3">
                      Both earth-mined natural diamonds and laboratory-grown
                      diamonds share the exact same crystalline carbon lattice,
                      10 Mohs hardness, and prismatic light dispersion. We supply
                      both transparently so you commission according to heirloom
                      rarity or expansive carat ambition.
                    </p>
                  </div>

                  <div className="space-y-3 text-xs">
                    {[
                      '100% pure carbon crystal structure with identical fire & hardness',
                      'Graded across Cut, Clarity, Colour & Carat standards',
                      'Available across loose parcels, solitaires, and full bridal suites',
                    ].map((pt) => (
                      <div key={pt} className="flex items-start gap-2.5">
                        <CheckCircle2
                          className="w-4 h-4 text-[#9A7225] dark:text-[#E5C573] shrink-0 mt-0.5"
                          strokeWidth={1.6}
                        />
                        <span className="text-[#2E2720] dark:text-[#E5D9C3]">
                          {pt}
                        </span>
                      </div>
                    ))}
                  </div>

                  <a
                    href={buildWhatsAppLink(
                      'Compare Natural vs Certified Lab-Grown Diamonds Consultation'
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 pl-5 pr-2 py-2 rounded-full bg-[#181512] dark:bg-[#E5C573] text-[#FAF7F2] dark:text-[#12100E] text-xs font-semibold group"
                  >
                    <span>Discuss Loose Stones With Our Curator</span>
                    <span className="w-7 h-7 rounded-full bg-[#C5983E] dark:bg-[#12100E] text-[#12100E] dark:text-[#E5C573] flex items-center justify-center transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                      <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.6} />
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: 10 DIAMOND CUTS ARCHITECTURE */}
        {activeTab === 'cuts' && (
          <div className="bezel-outer rounded-[2rem] p-2 sm:p-3">
            <div className="bezel-inner rounded-[1.6rem] p-5 sm:p-8 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-6 rounded-2xl overflow-hidden border border-[#C5983E]/25 bg-white">
                <img
                  src="/images/guide-diamond-cut-bracelets.webp"
                  alt="Diamond Cut Shapes Line Bracelet Guide: Cushion, Princess, Heart, Marquise, Oval, Pear, Radiant, Emerald, Asscher"
                  className="w-full h-auto object-contain"
                />
              </div>

              <div className="lg:col-span-6 space-y-6">
                <div>
                  <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#9A7225] dark:text-[#E5C573] font-semibold">
                    Cut Proportions
                  </span>
                  <h3 className="font-editorial font-semibold text-2xl sm:text-4xl text-[#181512] dark:text-white mt-1">
                    Choose Your Silhouette
                  </h3>
                  <p className="text-xs sm:text-sm text-[#574B3F] dark:text-[#C5B9A5] font-light mt-2 leading-relaxed">
                    Whether commissioned as a solitaire ring or matched end-to-end
                    into an articulated line bracelet, every cut bends light
                    differently. Select a shape to inspect its character:
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {CUT_SHAPES.map((cut) => {
                    const active = selectedCut.name === cut.name;
                    return (
                      <button
                        key={cut.name}
                        onClick={() => setSelectedCut(cut)}
                        className={`px-3.5 py-1.5 rounded-full text-xs font-mono transition-all cursor-pointer ${
                          active
                            ? 'bg-[#181512] dark:bg-[#E5C573] text-[#FAF7F2] dark:text-[#12100E] font-semibold'
                            : 'bg-[#FAF7F2] dark:bg-white/5 text-[#574B3F] dark:text-[#CEC4B4] border border-[#C5983E]/25 hover:border-[#C5983E]/60'
                        }`}
                      >
                        {cut.name}
                      </button>
                    );
                  })}
                </div>

                <div className="p-5 rounded-2xl bg-[#FAF7F2] dark:bg-white/[0.03] border border-[#C5983E]/25 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-editorial font-semibold text-2xl text-[#181512] dark:text-white">
                      {selectedCut.name} Cut
                    </span>
                    <Gem className="w-4 h-4 text-[#9A7225] dark:text-[#E5C573]" strokeWidth={1.5} />
                  </div>
                  <p className="text-xs sm:text-sm text-[#4F4438] dark:text-[#C5B9A5] font-light leading-relaxed">
                    {selectedCut.note}
                  </p>
                  <div className="pt-2">
                    <a
                      href={buildWhatsAppLink(
                        `Bespoke ${selectedCut.name}-Cut Diamond Bracelet or Solitaire`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-[#9A7225] dark:text-[#E5C573] hover:underline"
                    >
                      <span>Commission a {selectedCut.name}-Cut Piece</span>
                      <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.6} />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: BIRTHSTONES BY MONTH */}
        {activeTab === 'birthstones' && (
          <div className="bezel-outer rounded-[2rem] p-2 sm:p-3">
            <div className="bezel-inner rounded-[1.6rem] p-5 sm:p-8 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5 rounded-2xl overflow-hidden border border-[#C5983E]/25 bg-[#F8F3EA]">
                <img
                  src="/images/guide-birthstones-calendar.webp"
                  alt="Birthstones by Month Fine Jewellery Calendar"
                  className="w-full h-auto object-contain"
                />
              </div>

              <div className="lg:col-span-7 space-y-6">
                <div>
                  <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#9A7225] dark:text-[#E5C573] font-semibold">
                    Personal Milestones
                  </span>
                  <h3 className="font-editorial font-semibold text-2xl sm:text-4xl text-[#181512] dark:text-white mt-1">
                    Bespoke Birthstone Editions
                  </h3>
                  <p className="text-xs sm:text-sm text-[#574B3F] dark:text-[#C5B9A5] font-light mt-2 leading-relaxed">
                    Commemorate a birth month, anniversary, or family milestone
                    by framing natural gemstones in 18K gold and diamond halos.
                  </p>
                </div>

                <div className="grid grid-cols-3 sm:grid-cols-4 gap-2.5">
                  {BIRTHSTONES.map((item) => {
                    const active = selectedMonth.month === item.month;
                    return (
                      <button
                        key={item.month}
                        onClick={() => setSelectedMonth(item)}
                        className={`p-3 rounded-2xl border text-left transition-all cursor-pointer ${
                          active
                            ? 'bg-[#181512] dark:bg-[#E5C573] border-transparent text-[#FAF7F2] dark:text-[#12100E] shadow-md'
                            : 'bg-[#FAF7F2] dark:bg-white/[0.03] border-[#C5983E]/20 text-[#181512] dark:text-[#EFE7DA] hover:border-[#C5983E]/50'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-[10px] font-mono opacity-80">
                            {item.month}
                          </span>
                          <span
                            className={`w-2.5 h-2.5 rounded-full bg-gradient-to-br ${item.hue}`}
                          />
                        </div>
                        <span className="font-editorial font-semibold text-base block leading-tight">
                          {item.stone}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="p-4 sm:p-5 rounded-2xl bg-[#FAF7F2] dark:bg-white/[0.03] border border-[#C5983E]/25 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#9A7225] dark:text-[#E5C573] font-semibold">
                      {selectedMonth.month} Edition &bull; {selectedMonth.stone}
                    </span>
                    <p className="font-editorial font-medium text-xl text-[#181512] dark:text-white mt-0.5">
                      {selectedMonth.meaning}
                    </p>
                  </div>
                  <a
                    href={buildWhatsAppLink(
                      `Bespoke ${selectedMonth.month} ${selectedMonth.stone} & Diamond Creation`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#181512] dark:bg-[#E5C573] text-[#FAF7F2] dark:text-[#12100E] text-xs font-semibold shrink-0"
                  >
                    <Sparkles className="w-3.5 h-3.5" strokeWidth={1.6} />
                    <span>Commission {selectedMonth.stone}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
