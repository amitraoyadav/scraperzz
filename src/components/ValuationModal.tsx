import React from 'react';
import { X, CheckCircle2, ShieldCheck, Banknote, Sparkles, AlertTriangle, ArrowRight, Award } from 'lucide-react';
import { ValuationResult, QuoteRequest } from '../types';
import { triggerHapticFeedback } from '../utils/haptics';

interface ValuationModalProps {
  isOpen: boolean;
  onClose: () => void;
  valuation: ValuationResult | null;
  quoteRequest: QuoteRequest | null;
  onProceedToBooking: () => void;
}

export const ValuationModal: React.FC<ValuationModalProps> = ({
  isOpen,
  onClose,
  valuation,
  quoteRequest,
  onProceedToBooking
}) => {
  if (!isOpen || !valuation || !quoteRequest) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-sm overflow-y-auto">
      <div className="bg-white rounded-2xl max-w-2xl w-full shadow-2xl border border-slate-200 overflow-hidden relative my-8">
        
        {/* Modal Header */}
        <div className="bg-slate-900 text-white p-5 sm:p-6 flex items-start justify-between border-b border-slate-800">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <div className="h-px w-6 bg-amber-500"></div>
              <span className="text-[10px] font-bold tracking-[0.2em] text-amber-400 uppercase">
                OFFICIAL RVSF SCRAP QUOTE
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-white uppercase tracking-tight">
              Instant Valuation Result
            </h2>
            <p className="text-xs font-mono text-slate-400 mt-0.5">
              {quoteRequest.manufacturingYear} {quoteRequest.brand} {quoteRequest.model} ({quoteRequest.fuelType.toUpperCase()})
            </p>
          </div>

          <button
            onClick={() => {
              triggerHapticFeedback();
              onClose();
            }}
            className="p-2 min-h-[44px] min-w-[44px] rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors cursor-pointer flex items-center justify-center"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-5 sm:p-6 space-y-5 max-h-[75vh] overflow-y-auto">
          
          {/* Main Price Card */}
          <div className="bg-slate-900 text-white rounded-xl p-6 border border-slate-800 text-center relative overflow-hidden">
            <p className="text-[10px] font-mono font-bold text-amber-400 uppercase tracking-widest mb-1">
              ESTIMATED INSTANT PAYOUT (ON-THE-SPOT)
            </p>

            <div className="text-3xl sm:text-4xl font-mono font-black text-amber-400 tracking-tight my-2">
              ₹{valuation.estimatedMinPrice.toLocaleString('en-IN')} - ₹{valuation.estimatedMaxPrice.toLocaleString('en-IN')}
            </div>

            <p className="text-xs text-slate-400 flex items-center justify-center gap-1 font-mono">
              <Banknote className="w-4 h-4 text-amber-400" />
              <span>Paid via Instant UPI / Bank Transfer at doorstep before pickup</span>
            </p>

            {/* NGT Status Banner */}
            <div className="mt-4 inline-flex items-center gap-1.5 px-3 py-1 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30 text-xs font-mono font-bold uppercase">
              <AlertTriangle className="w-3.5 h-3.5 text-amber-400" />
              <span>{valuation.ndtStatus}</span>
            </div>
          </div>

          {/* Metal & Component Breakdown */}
          <div>
            <h4 className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-widest mb-2.5">
              Itemized Metal & Component Appraisal
            </h4>

            <div className="bg-slate-50 rounded-lg border border-slate-200 divide-y divide-slate-200 text-xs font-mono">
              <div className="p-3 flex justify-between items-center">
                <span className="text-slate-600">Estimated Curb Weight</span>
                <span className="font-bold text-slate-900">{valuation.estimatedWeightKg} kg</span>
              </div>
              <div className="p-3 flex justify-between items-center">
                <span className="text-slate-600">Base Steel Metal Recovery</span>
                <span className="font-bold text-slate-900">₹{valuation.breakdown.baseMetalValue.toLocaleString('en-IN')}</span>
              </div>
              <div className="p-3 flex justify-between items-center">
                <span className="text-slate-600">Engine & Mechanical Bonus</span>
                <span className="font-bold text-amber-600">+₹{valuation.breakdown.enginePartsBonus.toLocaleString('en-IN')}</span>
              </div>

              {valuation.breakdown.batteryBonus > 0 && (
                <div className="p-3 flex justify-between items-center">
                  <span className="text-slate-600">12V Battery Trade-in</span>
                  <span className="font-bold text-amber-600">+₹{valuation.breakdown.batteryBonus.toLocaleString('en-IN')}</span>
                </div>
              )}

              {valuation.breakdown.catalyticBonus > 0 && (
                <div className="p-3 flex justify-between items-center">
                  <span className="text-slate-600">Catalytic Converter Precious Metals</span>
                  <span className="font-bold text-amber-600">+₹{valuation.breakdown.catalyticBonus.toLocaleString('en-IN')}</span>
                </div>
              )}

              <div className="p-3 flex justify-between items-center bg-slate-100 font-bold text-slate-900">
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Doorstep Flatbed Towing
                </span>
                <span className="text-emerald-700 font-extrabold uppercase">FREE (₹0 CHARGED)</span>
              </div>
            </div>
          </div>

          {/* Gemini AI Expert Insight Appraisal */}
          {(valuation as any).aiInsights && (
            <div className="bg-slate-900 text-white rounded-lg p-4 text-xs border border-slate-800">
              <div className="flex items-center gap-2 text-amber-400 font-mono font-bold mb-1 uppercase tracking-wider">
                <Sparkles className="w-4 h-4 text-amber-400" />
                <span>Expert Scrap Note</span>
              </div>
              <p className="text-slate-300 leading-relaxed italic">
                "{(valuation as any).aiInsights}"
              </p>
            </div>
          )}

          {/* Scrappage Benefits & Tax Credit Box */}
          <div className="bg-amber-500/10 rounded-lg p-3.5 border border-amber-500/30 flex items-start gap-3">
            <Award className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
            <div className="text-xs text-slate-800">
              <p className="font-bold uppercase tracking-wide">Certificate of Deposit (COD) Perks:</p>
              <p className="mt-0.5 text-slate-600">
                Scrapping this vehicle entitles you to up to <strong>25% Road Tax concession</strong> on purchasing your next vehicle in India!
              </p>
            </div>
          </div>
        </div>

        {/* Modal Footer Actions */}
        <div className="bg-slate-50 p-4 sm:p-5 border-t border-slate-200 flex flex-col sm:flex-row gap-3 items-center justify-between">
          <button
            onClick={() => {
              triggerHapticFeedback();
              onClose();
            }}
            className="w-full sm:w-auto px-4 py-3 min-h-[48px] text-xs font-bold uppercase tracking-wider text-slate-600 hover:bg-slate-200 rounded-xl transition-all cursor-pointer active:scale-98"
          >
            Modify Vehicle Details
          </button>

          <button
            onClick={() => {
              triggerHapticFeedback([30, 50, 30]);
              onClose();
              onProceedToBooking();
            }}
            className="w-full sm:w-auto px-6 py-3.5 min-h-[48px] text-xs font-extrabold uppercase tracking-widest text-slate-900 bg-amber-500 hover:bg-amber-400 active:bg-amber-600 rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-98 shadow-md"
          >
            <span>CONFIRM & BOOK FREE PICKUP</span>
            <ArrowRight className="w-4 h-4 text-slate-900" />
          </button>
        </div>

      </div>
    </div>
  );
};
