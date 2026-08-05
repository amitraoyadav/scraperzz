import React, { useState } from 'react';
import { CheckCircle2, RefreshCw, Zap, Scale, Sparkles, ArrowRight, Bike } from 'lucide-react';

interface ValuationCalculatorProps {
  onOpenQuote: () => void;
}

export const ValuationCalculator: React.FC<ValuationCalculatorProps> = ({ onOpenQuote }) => {
  const [weightKg, setWeightKg] = useState<number>(110); // standard bike/scooter weight
  const [steelRate, setSteelRate] = useState<number>(36); // INR per kg scrap metal
  const [hasBattery, setHasBattery] = useState<boolean>(true);
  const [hasSilencer, setHasSilencer] = useState<boolean>(true);
  const [hasAlloys, setHasAlloys] = useState<boolean>(true);
  const [engineState, setEngineState] = useState<'complete' | 'partial' | 'missing'>('complete');

  // Dynamic calculations for 2-wheelers
  const baseSteelVal = weightKg * steelRate;
  const batteryVal = hasBattery ? 550 : 0;
  const silencerVal = hasSilencer ? 950 : 0;
  const alloyVal = hasAlloys ? 1200 : 0;
  
  let engineVal = 3800;
  if (engineState === 'partial') engineVal = 1800;
  if (engineState === 'missing') engineVal = 0;

  const grandTotal = baseSteelVal + batteryVal + silencerVal + alloyVal + engineVal;

  return (
    <section id="calculator" className="py-16 bg-white border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="flex items-center justify-center gap-2 mb-2">
            <div className="h-px w-8 bg-emerald-500"></div>
            <span className="text-xs font-bold tracking-[0.2em] text-emerald-600 uppercase">
              INTERACTIVE BIKE SCRAP ESTIMATOR
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 uppercase tracking-tight font-heading">
            Calculate Bike Scrap Value Live
          </h2>
          <p className="mt-2 text-slate-600 text-sm sm:text-base font-medium">
            Adjust bike weight, component completeness, and scrap metal market rates to simulate your exact 2-wheeler payout.
          </p>
        </div>

        {/* Calculator Widget Grid */}
        <div className="bg-white rounded-3xl shadow-xl border border-slate-200 p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Controls Column */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Bike Weight Slider */}
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200">
              <div className="flex justify-between items-center mb-2">
                <label className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2">
                  <Scale className="w-4 h-4 text-emerald-600" />
                  <span>Estimated 2-Wheeler Weight (Kerb / Unladen)</span>
                </label>
                <span className="text-xs font-mono font-bold text-emerald-900 bg-emerald-100 px-3 py-0.5 rounded-lg border border-emerald-300">
                  {weightKg} kg
                </span>
              </div>
              <input
                type="range"
                min="70"
                max="300"
                step="5"
                value={weightKg}
                onChange={(e) => setWeightKg(Number(e.target.value))}
                className="w-full h-2 bg-slate-300 rounded-lg appearance-none cursor-pointer accent-emerald-600"
              />
              <div className="flex justify-between text-[10px] font-mono text-slate-500 mt-1">
                <span>70 kg (Scooty Pep)</span>
                <span>110 kg (Activa / Splendor)</span>
                <span>180 kg (Bullet 350)</span>
                <span>300 kg (Cruiser)</span>
              </div>
            </div>

            {/* Scrap Metal Market Rate Slider */}
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200">
              <div className="flex justify-between items-center mb-2">
                <label className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2">
                  <Zap className="w-4 h-4 text-emerald-600" />
                  <span>Scrap Metal Market Rate (₹ / kg)</span>
                </label>
                <span className="text-xs font-mono font-bold text-emerald-900 bg-emerald-100 px-3 py-0.5 rounded-lg border border-emerald-300">
                  ₹{steelRate} / kg
                </span>
              </div>
              <input
                type="range"
                min="28"
                max="48"
                step="1"
                value={steelRate}
                onChange={(e) => setSteelRate(Number(e.target.value))}
                className="w-full h-2 bg-slate-300 rounded-lg appearance-none cursor-pointer accent-emerald-600"
              />
              <div className="flex justify-between text-[10px] font-mono text-slate-500 mt-1">
                <span>₹28/kg (Standard)</span>
                <span>₹36/kg (NCR Benchmark)</span>
                <span>₹48/kg (Peak Metal Rate)</span>
              </div>
            </div>

            {/* Toggles & Parts Completeness */}
            <div>
              <label className="block text-[11px] font-bold text-slate-600 uppercase tracking-widest mb-3">
                Select Included 2-Wheeler Accessories
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <button
                  type="button"
                  onClick={() => setHasBattery(!hasBattery)}
                  className={`p-3 rounded-xl border text-left transition-all flex items-center justify-between cursor-pointer ${
                    hasBattery
                      ? 'bg-emerald-50 border-emerald-500 text-slate-900 shadow-2xs'
                      : 'bg-slate-50 border-slate-200 text-slate-500 hover:bg-slate-100'
                  }`}
                >
                  <div>
                    <p className="font-bold text-xs uppercase tracking-wider">12V Bike Battery</p>
                    <p className="text-[10px] font-mono font-bold text-emerald-700">+₹550 Payout</p>
                  </div>
                  <CheckCircle2 className={`w-4 h-4 ${hasBattery ? 'text-emerald-600' : 'text-slate-300'}`} />
                </button>

                <button
                  type="button"
                  onClick={() => setHasSilencer(!hasSilencer)}
                  className={`p-3 rounded-xl border text-left transition-all flex items-center justify-between cursor-pointer ${
                    hasSilencer
                      ? 'bg-emerald-50 border-emerald-500 text-slate-900 shadow-2xs'
                      : 'bg-slate-50 border-slate-200 text-slate-500 hover:bg-slate-100'
                  }`}
                >
                  <div>
                    <p className="font-bold text-xs uppercase tracking-wider">Original Exhaust / Silencer</p>
                    <p className="text-[10px] font-mono font-bold text-emerald-700">+₹950 Exhaust</p>
                  </div>
                  <CheckCircle2 className={`w-4 h-4 ${hasSilencer ? 'text-emerald-600' : 'text-slate-300'}`} />
                </button>

                <button
                  type="button"
                  onClick={() => setHasAlloys(!hasAlloys)}
                  className={`p-3 rounded-xl border text-left transition-all flex items-center justify-between cursor-pointer ${
                    hasAlloys
                      ? 'bg-emerald-50 border-emerald-500 text-slate-900 shadow-2xs'
                      : 'bg-slate-50 border-slate-200 text-slate-500 hover:bg-slate-100'
                  }`}
                >
                  <div>
                    <p className="font-bold text-xs uppercase tracking-wider">Alloy Wheels Set</p>
                    <p className="text-[10px] font-mono font-bold text-emerald-700">+₹1,200 Alloys</p>
                  </div>
                  <CheckCircle2 className={`w-4 h-4 ${hasAlloys ? 'text-emerald-600' : 'text-slate-300'}`} />
                </button>
              </div>
            </div>

            {/* Engine Status Selection */}
            <div>
              <label className="block text-[11px] font-bold text-slate-600 uppercase tracking-widest mb-2">
                Engine & Cylinder Block Status
              </label>
              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => setEngineState('complete')}
                  className={`py-2.5 px-3 text-xs font-bold uppercase tracking-wider rounded-xl border transition-all cursor-pointer ${
                    engineState === 'complete'
                      ? 'bg-slate-900 text-emerald-400 border-slate-900'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200 border-slate-200'
                  }`}
                >
                  Complete Engine (+₹3,800)
                </button>
                <button
                  type="button"
                  onClick={() => setEngineState('partial')}
                  className={`py-2.5 px-3 text-xs font-bold uppercase tracking-wider rounded-xl border transition-all cursor-pointer ${
                    engineState === 'partial'
                      ? 'bg-slate-900 text-emerald-400 border-slate-900'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200 border-slate-200'
                  }`}
                >
                  Partial Engine (+₹1,800)
                </button>
                <button
                  type="button"
                  onClick={() => setEngineState('missing')}
                  className={`py-2.5 px-3 text-xs font-bold uppercase tracking-wider rounded-xl border transition-all cursor-pointer ${
                    engineState === 'missing'
                      ? 'bg-slate-900 text-emerald-400 border-slate-900'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200 border-slate-200'
                  }`}
                >
                  Missing Engine (₹0)
                </button>
              </div>
            </div>

          </div>

          {/* Output Display Card Column (Sleek Dark Card) */}
          <div className="lg:col-span-5 bg-slate-950 text-white rounded-2xl p-6 sm:p-7 shadow-2xl relative overflow-hidden border border-slate-800">
            <div className="flex items-center justify-between pb-4 border-b border-slate-800 mb-5">
              <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest flex items-center gap-1.5 font-sans">
                <Sparkles className="w-4 h-4 text-emerald-400" />
                Live Bike Valuation
              </span>
              <button
                type="button"
                onClick={() => {
                  setWeightKg(110);
                  setSteelRate(36);
                  setHasBattery(true);
                  setHasSilencer(true);
                  setHasAlloys(true);
                  setEngineState('complete');
                }}
                className="text-[10px] font-mono text-slate-400 hover:text-white flex items-center gap-1 uppercase cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" /> Reset
              </button>
            </div>

            <div className="text-center py-5 bg-slate-900 rounded-xl border border-slate-800 mb-6">
              <p className="text-[11px] text-slate-400 uppercase tracking-wider font-bold mb-1">Estimated Instant Cash Payout</p>
              <div className="text-4xl sm:text-5xl font-mono font-black text-emerald-400 tracking-tight">
                ₹{Math.round(grandTotal).toLocaleString('en-IN')}
              </div>
              <p className="text-[10px] font-mono text-slate-400 mt-1 uppercase">Free Doorstep Pickup Across Delhi NCR</p>
            </div>

            {/* Visual Value Bar Stack */}
            <div className="space-y-3 text-xs font-mono">
              <div>
                <div className="flex justify-between text-slate-300 mb-1">
                  <span>Frame & Metal Weight ({weightKg}kg × ₹{steelRate})</span>
                  <span className="font-bold text-white">₹{Math.round(baseSteelVal).toLocaleString('en-IN')}</span>
                </div>
                <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                  <div className="bg-emerald-500 h-full rounded-full" style={{ width: `${Math.min(100, (baseSteelVal / grandTotal) * 100)}%` }}></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-slate-300 mb-1">
                  <span>Engine & Gearbox Recovery</span>
                  <span className="font-bold text-emerald-400">₹{engineVal.toLocaleString('en-IN')}</span>
                </div>
                <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                  <div className="bg-emerald-400 h-full rounded-full" style={{ width: `${Math.min(100, (engineVal / grandTotal) * 100)}%` }}></div>
                </div>
              </div>

              {(batteryVal > 0 || silencerVal > 0 || alloyVal > 0) && (
                <div>
                  <div className="flex justify-between text-slate-300 mb-1">
                    <span>Component Bonuses</span>
                    <span className="font-bold text-emerald-300">₹{(batteryVal + silencerVal + alloyVal).toLocaleString('en-IN')}</span>
                  </div>
                  <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                    <div className="bg-emerald-500/80 h-full rounded-full" style={{ width: `${Math.min(100, ((batteryVal + silencerVal + alloyVal) / grandTotal) * 100)}%` }}></div>
                  </div>
                </div>
              )}
            </div>

            {/* Call to Action Button */}
            <div className="mt-8 pt-4 border-t border-slate-800">
              <button
                type="button"
                onClick={onOpenQuote}
                className="w-full py-3.5 px-4 min-h-[48px] rounded-xl text-white font-extrabold text-xs tracking-widest uppercase bg-emerald-600 hover:bg-emerald-500 active:bg-emerald-700 transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-emerald-600/20 font-sans"
              >
                <Bike className="w-4 h-4 text-white" />
                <span>BOOK BIKE PICKUP NOW</span>
                <ArrowRight className="w-4 h-4 text-white" />
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
