import React, { useState } from 'react';
import { Phone, MessageCircle, MapPin, Check, ArrowUpRight, Sparkles } from 'lucide-react';
import { MAISON_CONTACT, buildWhatsAppLink } from '../data/maisonCatalog';
import { useReveal } from '../hooks/useReveal';

export default function BespokeConcierge() {
  const [formType, setFormType] = useState('Solitaire Ring');
  const [origin, setOrigin] = useState('Natural Earth-Mined Diamond');
  const [metal, setMetal] = useState('18K Rose Gold');
  const [cutShape, setCutShape] = useState('Oval Brilliant');
  const [caratNote, setCaratNote] = useState('1.5ct – 2.5ct Statement');
  const [sectionRef, isVisible] = useReveal();

  const summaryMessage = `Bespoke Inquiry: ${formType} | ${origin} | ${cutShape} | ${metal} | Preference: ${caratNote}`;

  return (
    <section
      id="concierge"
      ref={sectionRef}
      className="relative py-24 sm:py-32 px-4 sm:px-8 lg:px-12 bg-[#F3EDE2] dark:bg-[#0D0B0A] border-t border-[#C5983E]/15 transition-colors duration-500"
    >
      <div
        className={`max-w-7xl mx-auto transition-all duration-700 ease-atelier ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}
      >
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/85 dark:bg-white/5 border border-[#C5983E]/30 text-[10px] font-mono uppercase tracking-[0.2em] text-[#7B5416] dark:text-[#E5C573] mb-3 shadow-sm">
              <Sparkles className="w-3 h-3" strokeWidth={1.5} />
              <span>Made Exclusively On Order</span>
            </div>
            <h2 className="font-editorial font-medium text-3xl sm:text-5xl lg:text-6xl text-[#181512] dark:text-[#F6F1E7] tracking-tight">
              Bespoke{' '}
              <span className="italic text-gold-metallic">Private Concierge</span>
            </h2>
          </div>

          <p className="max-w-md text-xs sm:text-sm text-[#574B3F] dark:text-[#BDB09B] font-light leading-relaxed">
            Configure your preferred silhouette, diamond origin, cut, and gold
            alloy below to connect directly with our Mumbai curator.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Builder Controls */}
          <div className="lg:col-span-7 bezel-outer rounded-[2rem] p-2">
            <div className="bezel-inner rounded-[1.6rem] p-5 sm:p-8 space-y-6">
              {/* Step 1: Creation Type */}
              <div>
                <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#9A7225] dark:text-[#E5C573] font-semibold block mb-3">
                  01 &bull; Select Creation Form
                </span>
                <div className="flex flex-wrap gap-2">
                  {[
                    'Solitaire Ring',
                    'Tennis Bracelet',
                    'Toi et Moi / Eternity Band',
                    'Halo Studs / Drops',
                    'Bridal Collar Necklace',
                  ].map((opt) => (
                    <button
                      key={opt}
                      onClick={() => setFormType(opt)}
                      className={`px-3.5 py-2 rounded-xl text-xs font-medium transition-all cursor-pointer border ${
                        formType === opt
                          ? 'bg-[#181512] dark:bg-[#E5C573] text-[#FAF7F2] dark:text-[#12100E] border-transparent shadow-sm'
                          : 'bg-[#FAF7F2] dark:bg-white/[0.03] text-[#3D3328] dark:text-[#D5C9B5] border-[#C5983E]/20 hover:border-[#C5983E]/50'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>

              {/* Step 2: Diamond Origin */}
              <div>
                <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#9A7225] dark:text-[#E5C573] font-semibold block mb-3">
                  02 &bull; Diamond Origin &amp; Hue
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {[
                    'Natural Earth-Mined Diamond',
                    'Certified Lab-Grown Diamond',
                    'Fancy Pink / Yellow / Blue Diamond',
                    'Gemstone & Diamond Combination',
                  ].map((opt) => {
                    const active = origin === opt;
                    return (
                      <button
                        key={opt}
                        onClick={() => setOrigin(opt)}
                        className={`p-3 rounded-xl border text-left text-xs font-medium flex items-center justify-between gap-2 cursor-pointer transition-all ${
                          active
                            ? 'bg-[#C5983E]/12 border-[#C5983E]/70 text-[#181512] dark:text-white font-semibold'
                            : 'bg-[#FAF7F2] dark:bg-white/[0.03] border-[#C5983E]/20 text-[#4F4438] dark:text-[#C5B9A5]'
                        }`}
                      >
                        <span>{opt}</span>
                        {active && (
                          <Check className="w-3.5 h-3.5 text-[#9A7225] dark:text-[#E5C573] shrink-0" strokeWidth={2} />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 3: Precious Metal & Cut */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#9A7225] dark:text-[#E5C573] font-semibold block mb-2.5">
                    03 &bull; Precious Metal
                  </span>
                  <div className="flex flex-col gap-2">
                    {[
                      '18K Rose Gold',
                      '18K Yellow Gold',
                      '950 Platinum / White Gold',
                    ].map((opt) => (
                      <button
                        key={opt}
                        onClick={() => setMetal(opt)}
                        className={`px-3.5 py-2.5 rounded-xl border text-left text-xs font-medium cursor-pointer transition-all ${
                          metal === opt
                            ? 'bg-[#181512] dark:bg-[#E5C573] text-[#FAF7F2] dark:text-[#12100E] border-transparent font-semibold'
                            : 'bg-[#FAF7F2] dark:bg-white/[0.03] border-[#C5983E]/20 text-[#4F4438] dark:text-[#C5B9A5]'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#9A7225] dark:text-[#E5C573] font-semibold block mb-2.5">
                    04 &bull; Preferred Cut
                  </span>
                  <select
                    value={cutShape}
                    onChange={(e) => setCutShape(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF7F2] dark:bg-[#191613] border border-[#C5983E]/30 text-xs text-[#181512] dark:text-white font-medium mb-3 focus:outline-none focus:border-[#C5983E]"
                  >
                    {[
                      'Oval Brilliant',
                      'Round Brilliant',
                      'Emerald Step-Cut',
                      'Marquise Navette',
                      'Pear Teardrop',
                      'Cushion Cut',
                      'Radiant Cut',
                      'Asscher Cut',
                      'Heart Cut',
                    ].map((shape) => (
                      <option key={shape} value={shape}>
                        {shape}
                      </option>
                    ))}
                  </select>

                  <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#9A7225] dark:text-[#E5C573] font-semibold block mb-1.5">
                    Target Carat / Scale
                  </span>
                  <select
                    value={caratNote}
                    onChange={(e) => setCaratNote(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF7F2] dark:bg-[#191613] border border-[#C5983E]/30 text-xs text-[#181512] dark:text-white font-medium focus:outline-none focus:border-[#C5983E]"
                  >
                    {[
                      'Under 1.0ct Everyday Elegance',
                      '1.5ct – 2.5ct Statement',
                      '3.0ct+ Collector / Solitaire',
                      '5ct – 15ct Line Bracelet',
                      'Full Bridal High Jewellery Suite',
                    ].map((range) => (
                      <option key={range} value={range}>
                        {range}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* Right Mumbai Salon Dossier Card */}
          <div className="lg:col-span-5 bezel-outer rounded-[2rem] p-2">
            <div className="bezel-inner rounded-[1.6rem] p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div className="space-y-5">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#9A7225] dark:text-[#E5C573] font-semibold">
                    Bespoke Specification
                  </span>
                  <h3 className="font-editorial font-semibold text-2xl sm:text-3xl text-[#181512] dark:text-white mt-1">
                    {formType}
                  </h3>
                </div>

                <div className="p-4 rounded-2xl bg-[#FAF7F2] dark:bg-white/[0.03] border border-[#C5983E]/20 space-y-2.5 text-xs font-mono">
                  <div className="flex justify-between gap-4">
                    <span className="text-[#6B5B47] dark:text-[#9E907C]">Origin:</span>
                    <span className="text-right font-semibold text-[#181512] dark:text-white">
                      {origin}
                    </span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-[#6B5B47] dark:text-[#9E907C]">Cut:</span>
                    <span className="text-right font-semibold text-[#181512] dark:text-white">
                      {cutShape}
                    </span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-[#6B5B47] dark:text-[#9E907C]">Alloy:</span>
                    <span className="text-right font-semibold text-[#181512] dark:text-white">
                      {metal}
                    </span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-[#6B5B47] dark:text-[#9E907C]">Scale:</span>
                    <span className="text-right font-semibold text-[#9A7225] dark:text-[#E5C573]">
                      {caratNote}
                    </span>
                  </div>
                </div>

                {/* Mumbai Address & Direct Mobile */}
                <div className="pt-2 space-y-3 border-t border-[#C5983E]/15 text-xs">
                  <div className="flex items-start gap-2.5">
                    <MapPin className="w-4 h-4 text-[#9A7225] dark:text-[#E5C573] shrink-0 mt-0.5" strokeWidth={1.6} />
                    <div>
                      <span className="font-semibold text-[#181512] dark:text-white block">
                        Mumbai Private Salon
                      </span>
                      <span className="text-[#574B3F] dark:text-[#BDB09B]">
                        {MAISON_CONTACT.addressFull}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Phone className="w-4 h-4 text-[#9A7225] dark:text-[#E5C573] shrink-0" strokeWidth={1.6} />
                    <a
                      href={MAISON_CONTACT.phoneHref}
                      className="font-mono font-bold text-[#181512] dark:text-white hover:text-[#9A7225] dark:hover:text-[#E5C573]"
                    >
                      {MAISON_CONTACT.phoneDisplay}
                    </a>
                  </div>
                </div>
              </div>

              <div className="space-y-2.5 pt-2">
                <a
                  href={buildWhatsAppLink(summaryMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2.5 py-3.5 px-6 rounded-full bg-[#181512] dark:bg-[#E5C573] text-[#FAF7F2] dark:text-[#12100E] text-xs sm:text-sm font-semibold shadow-md group"
                >
                  <MessageCircle className="w-4 h-4" strokeWidth={1.7} />
                  <span>Send Specification on WhatsApp</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={1.7} />
                </a>

                <a
                  href={MAISON_CONTACT.phoneHref}
                  className="w-full flex items-center justify-center gap-2 py-3 px-6 rounded-full bg-[#FAF7F2] dark:bg-white/5 hover:bg-white dark:hover:bg-white/10 text-[#181512] dark:text-white border border-[#C5983E]/30 text-xs font-mono font-semibold transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-[#9A7225] dark:text-[#E5C573]" strokeWidth={1.6} />
                  <span>Call Direct ({MAISON_CONTACT.phoneDisplay})</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
