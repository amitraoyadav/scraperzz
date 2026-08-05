import React from 'react';

interface GovtMinistryHeaderProps {
  className?: string;
}

export const GovtMinistryHeader: React.FC<GovtMinistryHeaderProps> = ({ className = '' }) => {
  return (
    <div 
      className={`m-[12px] bg-[#FFFFFF] rounded-[16px] shadow-[0_4px_20px_rgba(0,0,0,0.08)] border border-slate-100/80 min-h-[85px] sm:h-[90px] px-3 sm:px-5 py-2.5 flex items-center justify-between transition-all select-none ${className}`}
    >
      {/* Left Side: Emblem + RVSF Logo (Fixed 90px on mobile, responsive sm:w-auto) */}
      <div className="w-[90px] sm:w-auto shrink-0 flex items-center justify-center gap-1.5 sm:gap-3">
        {/* Ashoka Lion Emblem */}
        <div className="w-7 sm:w-10 h-11 sm:h-14 flex items-center justify-center shrink-0">
          <svg viewBox="0 0 100 120" className="w-full h-full object-contain">
            <path d="M 50 8 C 45 8 40 14 40 20 C 36 18 30 21 28 28 C 26 34 28 41 34 44 C 30 48 26 56 28 64 C 30 72 38 78 44 78 L 44 92 L 56 92 L 56 78 C 62 78 70 72 72 64 C 74 56 70 48 66 44 C 72 41 74 34 72 28 C 70 21 64 18 60 20 C 60 14 55 8 50 8 Z" fill="#111111" />
            <path d="M 32 26 C 26 24 20 30 18 38 C 16 46 20 54 26 56 C 22 62 20 70 24 78 C 28 86 36 90 42 90 L 42 78 C 36 78 32 72 30 66 C 28 60 30 54 34 52 C 28 48 26 40 28 34 C 30 30 34 28 38 30 Z" fill="#111111" />
            <path d="M 68 26 C 74 24 80 30 82 38 C 84 46 80 54 74 56 C 78 62 80 70 76 78 C 72 86 64 90 58 90 L 58 78 C 64 78 68 72 70 66 C 72 60 70 54 66 52 C 72 48 74 40 72 34 C 70 30 66 28 62 30 Z" fill="#111111" />
            <rect x="15" y="92" width="70" height="13" rx="2" fill="#111111" />
            <circle cx="50" cy="98.5" r="4.5" fill="#ffffff" />
            <circle cx="50" cy="98.5" r="3.5" fill="none" stroke="#111111" strokeWidth="1" />
            <text x="50" y="117" textAnchor="middle" font="900 9px 'Noto Sans Devanagari', Arial, sans-serif" fill="#111111">सत्यमेव जयते</text>
          </svg>
        </div>

        {/* RVSF Logo Block */}
        <div className="flex flex-col items-center justify-center shrink-0">
          <div className="flex items-center gap-0.5 sm:gap-1">
            {['R', 'V', 'S', 'F'].map((char) => (
              <div 
                key={char} 
                className="w-4 h-4 sm:w-6 sm:h-6 rounded-[3px] bg-[#1d5c96] border border-[#0d3a63] flex items-center justify-center text-white font-extrabold text-[9px] sm:text-[12px] font-sans"
              >
                {char}
              </div>
            ))}
          </div>
          <div className="text-[6px] sm:text-[8px] font-extrabold tracking-tight text-[#111111] uppercase font-sans mt-0.5 sm:mt-1 text-center leading-tight">
            <div>REGISTERED VEHICLE</div>
            <div>SCRAPPING FACILITY</div>
          </div>
        </div>
      </div>

      {/* Center: Thin Vertical Divider (#E5E5E5) */}
      <div className="h-10 sm:h-12 w-[1px] bg-[#E5E5E5] mx-2 sm:mx-4 shrink-0" />

      {/* Right Side: Serif Typography Ministry Name & Subtitle */}
      <div className="flex flex-col justify-center flex-grow min-w-0 pl-1">
        <h1 
          className="font-serif font-bold text-[18px] sm:text-[22px] md:text-[28px] text-[#111111] leading-tight tracking-tight truncate sm:whitespace-normal"
          style={{ fontFamily: "'Times New Roman', Times, Georgia, serif" }}
        >
          Ministry of Road Transport &amp; Highways
        </h1>
        <p 
          className="font-serif text-[13px] sm:text-[16px] md:text-[20px] text-[#555555] font-normal leading-tight mt-0.5 sm:mt-1 truncate sm:whitespace-normal"
          style={{ fontFamily: "'Times New Roman', Times, Georgia, serif" }}
        >
          Government of India
        </p>
      </div>
    </div>
  );
};
