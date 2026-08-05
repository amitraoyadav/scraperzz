import React, { useRef } from 'react';
import { Star, CheckCircle2, MapPin, ChevronLeft, ChevronRight, Hand } from 'lucide-react';
import { TESTIMONIALS } from '../data/scrapData';

export const Testimonials: React.FC = () => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = direction === 'left' ? -300 : 300;
      scrollContainerRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <section className="py-16 bg-white border-b border-slate-100 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-12">
          <div className="flex items-center justify-center gap-2 mb-2">
            <div className="h-px w-8 bg-amber-500"></div>
            <span className="text-xs font-bold tracking-[0.2em] text-amber-600 uppercase">
              CUSTOMER REVIEWS ACROSS DELHI NCR
            </span>
            <div className="h-px w-8 bg-amber-500"></div>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 uppercase tracking-tight font-heading">
            Trusted by 10,000+ Vehicle Owners
          </h2>
          <p className="mt-2 text-slate-500 text-sm sm:text-base font-medium">
            Read real feedback from vehicle owners who scrapped their old cars &amp; bikes with Parivahan Scrappers.
          </p>
        </div>

        {/* Mobile Swipe to Scroll Indicator Badge & Controls */}
        <div className="flex items-center justify-between bg-amber-500/10 border border-amber-400/30 rounded-2xl px-4 py-2.5 mb-4 text-xs font-bold text-slate-800">
          <div className="flex items-center gap-2">
            <Hand className="w-4 h-4 text-amber-600 animate-bounce" />
            <span className="font-sans text-xs font-extrabold text-amber-900">
              <span className="hidden sm:inline">Swipe or use arrows to explore reviews</span>
              <span className="sm:hidden">Swipe left / right to see all customer reviews</span>
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              onClick={() => scroll('left')}
              className="w-11 h-11 min-h-[44px] min-w-[44px] rounded-xl bg-white border border-amber-300 hover:bg-amber-100 text-amber-900 flex items-center justify-center shadow-2xs transition-all cursor-pointer active:scale-95"
              aria-label="Scroll reviews left"
            >
              <ChevronLeft className="w-5 h-5 text-amber-700" />
            </button>
            <button
              onClick={() => scroll('right')}
              className="w-11 h-11 min-h-[44px] min-w-[44px] rounded-xl bg-white border border-amber-300 hover:bg-amber-100 text-amber-900 flex items-center justify-center shadow-2xs transition-all cursor-pointer active:scale-95"
              aria-label="Scroll reviews right"
            >
              <ChevronRight className="w-5 h-5 text-amber-700" />
            </button>
          </div>
        </div>

        {/* Reviews Track: Touch Swipe Carousel on Mobile, Grid on Desktop */}
        <div
          ref={scrollContainerRef}
          className="flex overflow-x-auto snap-x snap-mandatory gap-4 pb-4 md:grid md:grid-cols-2 md:gap-6 md:overflow-visible md:pb-0 scrollbar-none scroll-smooth touch-pan-x"
        >
          {TESTIMONIALS.map((rev) => (
            <div
              key={rev.id}
              className="snap-center shrink-0 w-[86vw] sm:w-[420px] md:w-auto bg-white rounded-2xl p-6 border border-slate-200 hover:border-amber-500 shadow-sm transition-all duration-200 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-1 text-amber-500">
                    {Array.from({ length: rev.rating }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-500" />
                    ))}
                  </div>
                  <span className="text-[11px] font-mono font-extrabold text-slate-900 bg-amber-500/20 px-2.5 py-1 rounded-md border border-amber-500/30 uppercase">
                    {rev.payoutAmount}
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed mb-4 font-medium">
                  "{rev.comment}"
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <div>
                  <h4 className="font-extrabold text-xs uppercase tracking-wider text-slate-900 flex items-center gap-1.5 font-heading">
                    <span>{rev.name}</span>
                    {rev.verified && (
                      <CheckCircle2 className="w-4 h-4 text-amber-600" title="Verified Seller" />
                    )}
                  </h4>
                  <p className="text-[11px] text-slate-500 flex items-center gap-1 mt-0.5 font-mono">
                    <MapPin className="w-3.5 h-3.5 text-amber-600" />
                    <span>{rev.location} • {rev.vehicle}</span>
                  </p>
                </div>
                <span className="text-[10px] text-slate-400 font-mono font-bold">{rev.date}</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

