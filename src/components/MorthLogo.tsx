import React from 'react';

interface MorthLogoProps {
  className?: string;
  height?: number | string;
}

export const MorthLogo: React.FC<MorthLogoProps> = ({ className = '', height = 48 }) => {
  return (
    <div className={`flex items-center select-none ${className}`}>
      <img
        src="/morth-logo.svg"
        alt="Ministry of Road Transport and Highways - Government of India Approved RVSF"
        className="h-10 sm:h-12 md:h-13 w-auto object-contain transition-transform hover:scale-102"
        style={{ height }}
        loading="lazy"
        decoding="async"
      />
    </div>
  );
};
