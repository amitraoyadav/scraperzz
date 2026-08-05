import React from 'react';
import { Bike, ShieldCheck } from 'lucide-react';

interface BrandLogoProps {
  className?: string;
  light?: boolean;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ className = '', light = false }) => {
  return (
    <div className={`flex items-center gap-2.5 select-none ${className}`}>
      {/* Bike/Scooter Icon Badge */}
      <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-emerald-600 to-emerald-700 text-white flex items-center justify-center shadow-md shadow-emerald-600/20 flex-shrink-0 border border-emerald-500">
        <Bike className="w-5 h-5 sm:w-6 sm:h-6 stroke-[2.2]" />
      </div>

      {/* Brand Typography */}
      <div className="flex flex-col justify-center min-w-0">
        <div className="flex items-center gap-1.5 leading-none">
          <span className={`font-black text-sm sm:text-base tracking-tight uppercase font-heading ${light ? 'text-white' : 'text-slate-900'}`}>
            PARIVAHAN
          </span>
          <span className="font-black text-sm sm:text-base tracking-tight uppercase text-emerald-600 font-heading">
            SCRAPPERS
          </span>
        </div>
        <div className="flex items-center gap-1 mt-0.5">
          <span className="text-[9px] sm:text-[10px] font-bold tracking-widest uppercase text-emerald-700 font-sans">
            Bike &amp; Scooter Scrapping • Delhi NCR
          </span>
          <ShieldCheck className="w-3 h-3 text-emerald-600 hidden sm:inline" />
        </div>
      </div>
    </div>
  );
};

