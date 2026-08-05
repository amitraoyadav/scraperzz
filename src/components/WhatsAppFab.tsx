import React from 'react';
import { WhatsAppIcon } from './WhatsAppIcon';
import { triggerHapticFeedback } from '../utils/haptics';

export const WhatsAppFab: React.FC = () => {
  const handleClick = () => {
    triggerHapticFeedback([30, 50, 30]);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center group">
      {/* Subtle Pulsing Ring Background for High Visibility */}
      <span className="absolute -inset-1 rounded-full bg-[#25D366] opacity-75 animate-ping pointer-events-none"></span>

      <a
        href="https://wa.me/917799579531?text=Hi%20Parivahan%20Scrappers,%20I%20want%20to%20scrap%20my%20vehicle/bike."
        target="_blank"
        rel="noreferrer"
        onClick={handleClick}
        className="relative bg-[#25D366] hover:bg-[#20ba5a] active:bg-[#128C7E] text-white font-extrabold text-xs uppercase tracking-wider py-3.5 px-4 sm:px-5 rounded-full shadow-2xl flex items-center gap-2.5 border-2 border-white transition-all transform hover:scale-105 active:scale-95 font-mono min-h-[50px] cursor-pointer"
        title="Chat with Scrap Expert on WhatsApp (+91 77995 79531)"
        aria-label="Chat on WhatsApp with Parivahan Scrappers"
      >
        {/* Glowing Online Status Indicator */}
        <span className="relative flex h-2.5 w-2.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-200 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-white"></span>
        </span>

        <WhatsAppIcon className="w-5 h-5 fill-white text-white flex-shrink-0" />
        
        <div className="flex flex-col text-left leading-tight">
          <span className="text-[11px] font-black tracking-wide">WHATSAPP US</span>
          <span className="text-[9px] opacity-90 font-mono tracking-wider hidden sm:block">+91 77995 79531</span>
        </div>
      </a>
    </div>
  );
};
