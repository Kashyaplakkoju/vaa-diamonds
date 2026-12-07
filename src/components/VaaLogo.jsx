import React from 'react';

export function VaaEmblem({ className = 'w-12 h-7' }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 240 132"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="vaaEmblemGold" x1="15%" y1="0%" x2="85%" y2="100%">
          <stop offset="0%" stopColor="#9A7225" />
          <stop offset="32%" stopColor="#D9B75E" />
          <stop offset="55%" stopColor="#F2DD9B" />
          <stop offset="78%" stopColor="#C5983E" />
          <stop offset="100%" stopColor="#8A611C" />
        </linearGradient>
      </defs>

      {/* Three 4-Point Diamond Sparkles */}
      <path d="M120 5 L122.4 13.6 L131 16 L122.4 18.4 L120 27 L117.6 18.4 L109 16 L117.6 13.6 Z" fill="url(#vaaEmblemGold)" />
      <path d="M97 19 L98.3 23.7 L103 25 L98.3 26.3 L97 31 L95.7 26.3 L91 25 L95.7 23.7 Z" fill="url(#vaaEmblemGold)" />
      <path d="M143 19 L144.3 23.7 L149 25 L144.3 26.3 L143 31 L141.7 26.3 L137 25 L141.7 23.7 Z" fill="url(#vaaEmblemGold)" />

      {/* Symmetrical Flowing Arch Crest & Curled Wing Loops */}
      <path
        d="M44 65 C30 65, 29 53, 41 53 C57 53, 74 34, 120 34 C166 34, 183 53, 199 53 C211 53, 210 65, 196 65 C186 65, 180 58, 179 56"
        stroke="url(#vaaEmblemGold)"
        strokeWidth="2.3"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M44 65 C54 65, 60 58, 61 56"
        stroke="url(#vaaEmblemGold)"
        strokeWidth="2.3"
        strokeLinecap="round"
        fill="none"
      />

      {/* Inner Flanking Pavilion Curves */}
      <path d="M54 78 Q68 69 75 59" stroke="url(#vaaEmblemGold)" strokeWidth="1.5" strokeLinecap="round" fill="none" />
      <path d="M62 82 Q73 75 79 68" stroke="url(#vaaEmblemGold)" strokeWidth="1.2" strokeLinecap="round" fill="none" opacity="0.85" />
      <path d="M186 78 Q172 69 165 59" stroke="url(#vaaEmblemGold)" strokeWidth="1.5" strokeLinecap="round" fill="none" />
      <path d="M178 82 Q167 75 161 68" stroke="url(#vaaEmblemGold)" strokeWidth="1.2" strokeLinecap="round" fill="none" opacity="0.85" />

      {/* Geometric Brilliant-Cut Diamond */}
      <g stroke="url(#vaaEmblemGold)" strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round" fill="none">
        <polygon points="94,48 146,48 164,65 120,111 76,65" />
        <line x1="76" y1="65" x2="164" y2="65" />
        <polyline points="94,48 103,65 120,48 137,65 146,48" strokeWidth="1.9" />
        <line x1="87" y1="65" x2="106" y2="48" strokeWidth="1.6" />
        <line x1="153" y1="65" x2="134" y2="48" strokeWidth="1.6" />
        <line x1="103" y1="65" x2="120" y2="111" strokeWidth="1.9" />
        <line x1="137" y1="65" x2="120" y2="111" strokeWidth="1.9" />
        <line x1="120" y1="48" x2="120" y2="111" strokeWidth="1.5" opacity="0.8" />
      </g>
    </svg>
  );
}

export function VaaFullLogo({ className = 'w-64' }) {
  return (
    <div className={`inline-flex flex-col items-center select-none ${className}`}>
      <VaaEmblem className="w-[54%] h-auto -mb-1" />
      <span className="font-cinzel font-semibold text-xl sm:text-2xl tracking-[0.14em] text-gold-metallic uppercase leading-none">
        VAA DIAMONDS
      </span>
      <div className="flex items-center gap-2.5 w-full mt-1.5">
        <span className="flex-1 h-[1px] bg-gradient-to-r from-transparent via-[#C5983E]/70 to-[#C5983E]" />
        <span className="font-script text-xl sm:text-2xl text-[#221C16] dark:text-[#F4ECE0] leading-none px-1 whitespace-nowrap">
          Impression of Beauty
        </span>
        <span className="flex-1 h-[1px] bg-gradient-to-l from-transparent via-[#C5983E]/70 to-[#C5983E]" />
      </div>
    </div>
  );
}
