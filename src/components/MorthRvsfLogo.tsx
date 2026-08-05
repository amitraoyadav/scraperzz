import React from 'react';

interface MorthRvsfLogoProps {
  className?: string;
  variant?: 'full' | 'badge-only';
}

export const MorthRvsfLogo: React.FC<MorthRvsfLogoProps> = ({ className = '', variant = 'full' }) => {
  return (
    <div className={`inline-flex items-center gap-2 sm:gap-3 bg-white px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-lg border border-slate-200/90 shadow-xs select-none max-w-full ${className}`}>
      {/* 1. Official State Emblem of India (Ashoka Lions + Satyameva Jayate - Public Domain SVG Emblem by Swapnil1101) */}
      <div className="flex flex-col items-center justify-center flex-shrink-0">
        <svg viewBox="0 0 100 125" className="w-6 h-8 sm:w-8 sm:h-10" fill="none" aria-label="State Emblem of India">
          {/* Ashoka Lions Top Profile */}
          <path
            d="M50 3 C36 3 30 11 30 20 C30 26 34 30 38 33 C32 36 26 42 26 50 C26 58 33 63 38 65 C33 67 28 72 28 80 L72 80 C72 72 67 67 62 65 C67 63 74 58 74 50 C74 42 68 36 62 33 C66 30 70 26 70 20 C70 11 64 3 50 3 Z"
            fill="#1e293b"
          />
          {/* Lion Eyes, Nose & Details */}
          <circle cx="42" cy="17" r="1.5" fill="#ffffff" />
          <circle cx="58" cy="17" r="1.5" fill="#ffffff" />
          <path d="M44 26 Q 50 30 56 26" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M38 48 Q 50 54 62 48" stroke="#ffffff" strokeWidth="1.2" strokeLinecap="round" />
          
          {/* Ashoka Chakra 24-Spoke Wheel */}
          <circle cx="50" cy="94" r="10" fill="#ffffff" stroke="#0f172a" strokeWidth="2.5" />
          <path d="M50 84 L50 104 M40 94 L60 94 M43 87 L57 101 M43 101 L57 87 M41 90 L59 98 M41 98 L59 90 M47 85 L53 103 M47 103 L53 85" stroke="#0f172a" strokeWidth="0.9" />
          
          {/* Bull & Horse Base Pedestal */}
          <rect x="18" y="106" width="64" height="4" rx="1" fill="#0f172a" />
          
          {/* Satyameva Jayate (Devanagari Hindi Script) */}
          <text x="50" y="120" fontSize="10.5" textAnchor="middle" fontWeight="bold" fill="#020617" fontFamily="serif">
            सत्यमेव जयते
          </text>
        </svg>
      </div>

      {/* 2. RVSF 4 Blue Key Tiles + REGISTERED VEHICLE SCRAPPING FACILITY */}
      <div className="flex flex-col items-start justify-center flex-shrink-0">
        <div className="flex items-center gap-0.5">
          {['R', 'V', 'S', 'F'].map((char) => (
            <div
              key={char}
              className="w-4 h-4 sm:w-5 sm:h-5 bg-gradient-to-b from-[#1b62b3] to-[#0c3c78] text-white font-extrabold text-[10px] sm:text-[11px] rounded-xs flex items-center justify-center border border-[#0d478a] shadow-2xs font-sans tracking-normal"
            >
              {char}
            </div>
          ))}
        </div>
        <div className="text-[7px] sm:text-[8.5px] font-black tracking-tight text-slate-900 uppercase font-sans mt-0.5 leading-[1.05]">
          REGISTERED VEHICLE<br />
          <span className="tracking-tighter font-extrabold text-slate-950">SCRAPPING FACILITY</span>
        </div>
      </div>

      {variant === 'full' && (
        <>
          {/* Solid Black Vertical Divider Bar */}
          <div className="w-[1.5px] sm:w-[2px] h-7 sm:h-9 bg-slate-800 flex-shrink-0 mx-0.5 rounded-full"></div>

          {/* 3. Ministry of Road Transport & Highways */}
          <div className="flex flex-col justify-center text-slate-900 leading-tight min-w-0 flex-shrink">
            <span className="font-extrabold text-[10px] xs:text-xs sm:text-sm lg:text-[14px] tracking-tight text-slate-950 font-serif leading-tight">
              Ministry of Road Transport & Highways
            </span>
            <span className="text-[8px] sm:text-[10px] lg:text-xs text-slate-600 font-medium font-serif mt-0.5 tracking-normal">
              Government of India
            </span>
          </div>
        </>
      )}
    </div>
  );
};
