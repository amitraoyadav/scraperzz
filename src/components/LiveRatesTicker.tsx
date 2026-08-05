import React from 'react';
import { TrendingUp, Activity, CheckCircle2 } from 'lucide-react';
import { LIVE_SCRAP_RATES } from '../data/scrapData';

export const LiveRatesTicker: React.FC = () => {
  return (
    <section id="rates" className="py-12 bg-slate-50 border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <div className="h-px w-8 bg-amber-500"></div>
              <span className="text-xs font-bold tracking-[0.2em] text-amber-600 uppercase">
                DELHI NCR SCRAP METAL BENCHMARKS
              </span>
            </div>
            <h3 className="text-2xl font-black text-slate-900 uppercase tracking-tight">
              Live Scrap Market Rates
            </h3>
          </div>

          <div className="flex items-center gap-2 text-xs text-slate-500 font-mono">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
            <span>UPDATED TODAY • RVSF AUTHORIZED YARD INDEX</span>
          </div>
        </div>

        {/* Rates Cards Carousel / Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {LIVE_SCRAP_RATES.map((rate) => (
            <div
              key={rate.item}
              className="bg-slate-900 text-white rounded-xl p-4 border border-slate-800 hover:border-amber-500 transition-all shadow-sm flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-2 border-b border-slate-800 pb-2">
                  <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest">
                    {rate.unit}
                  </span>
                  <span className="inline-flex items-center gap-0.5 text-[10px] font-mono font-bold text-amber-400">
                    <TrendingUp className="w-3 h-3 text-amber-400" />
                    {rate.change}
                  </span>
                </div>

                <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider line-clamp-1">
                  {rate.item}
                </h4>
              </div>

              <div className="mt-4">
                <div className="text-xl font-mono font-extrabold text-amber-500">
                  ₹{rate.rateINR.toLocaleString('en-IN')}
                </div>

                <p className="text-[10px] text-slate-400 mt-1 flex items-center gap-1 font-mono">
                  <CheckCircle2 className="w-3 h-3 text-amber-500" /> Transparent Weight
                </p>
              </div>
            </div>
          ))}

          {/* Special Catalytic / Platinum Card */}
          <div className="bg-slate-900 text-white rounded-xl p-4 border border-amber-500/40 shadow-sm flex flex-col justify-between relative overflow-hidden">
            <div className="absolute top-0 right-0 w-20 h-20 bg-amber-500/10 rounded-full -mr-6 -mt-6"></div>
            <div>
              <div className="flex items-center justify-between mb-2 border-b border-slate-800 pb-2">
                <span className="text-[10px] font-mono font-bold text-amber-400 uppercase tracking-widest">
                  PRECIOUS METALS
                </span>
                <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
              </div>
              <h4 className="text-xs font-bold text-white uppercase tracking-wider">
                Catalytic Converter Recovery
              </h4>
            </div>

            <div className="mt-4">
              <div className="text-xl font-mono font-extrabold text-amber-400">
                ₹1,800 - ₹4,500
              </div>
              <p className="text-[10px] text-slate-400 font-mono mt-0.5">Extra Platinum Bonus Added</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
