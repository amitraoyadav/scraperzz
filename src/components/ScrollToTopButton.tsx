import React, { useState, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';
import { triggerHapticFeedback } from '../utils/haptics';

export const ScrollToTopButton: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 400) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility, { passive: true });
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    triggerHapticFeedback();
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  if (!isVisible) return null;

  return (
    <button
      onClick={scrollToTop}
      aria-label="Scroll to top of page"
      title="Scroll to top"
      className="fixed bottom-22 right-6 z-40 bg-slate-900/90 hover:bg-slate-900 text-white p-3 min-h-[48px] min-w-[48px] rounded-full shadow-xl border border-slate-700/80 backdrop-blur-md flex items-center justify-center transition-all transform hover:scale-110 active:scale-95 cursor-pointer animate-fade-in"
    >
      <ArrowUp className="w-5 h-5 text-amber-400" />
    </button>
  );
};
