import React, { useState } from 'react';
import { X, Search, CheckCircle2, Clock, Truck, Banknote, ShieldCheck, Download, Printer, FileText } from 'lucide-react';
import { Booking } from '../types';
import { triggerHapticFeedback } from '../utils/haptics';
import { getBookingById } from '../services/bookingService';

interface TrackBookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialBooking?: Booking | null;
}

export const TrackBookingModal: React.FC<TrackBookingModalProps> = ({
  isOpen,
  onClose,
  initialBooking
}) => {
  const [searchId, setSearchId] = useState<string>(initialBooking?.id || '');
  const [booking, setBooking] = useState<Booking | null>(initialBooking || null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string>('');

  if (!isOpen) return null;

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    triggerHapticFeedback();
    if (!searchId.trim()) return;

    setIsLoading(true);
    setErrorMsg('');

    try {
      const found = await getBookingById(searchId.trim());
      if (found) {
        setBooking(found);
      } else {
        setErrorMsg('Booking ID not found. Try sample ID: ASI-2026-9842');
        setBooking(null);
      }
    } catch (err: any) {
      setErrorMsg('Error tracking booking. Please verify reference ID.');
    } finally {
      setIsLoading(false);
    }
  };

  const statusSteps = [
    { key: 'SCHEDULED', label: 'Pickup Scheduled', desc: 'Tow vehicle assigned' },
    { key: 'PICKED_UP', label: 'Vehicle Picked Up', desc: 'Free doorstep flatbed towing' },
    { key: 'PAYMENT_COMPLETED', label: 'Payment Completed', desc: '100% Instant UPI / Bank Transfer' },
    { key: 'CHASSIS_CUT', label: 'Chassis Number Cut', desc: 'RVSF dismantling supervision' },
    { key: 'COD_ISSUED', label: 'COD Issued', desc: 'Vahan Portal Scrapping Certificate' }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-sm overflow-y-auto">
      <div className="bg-white rounded-xl max-w-2xl w-full shadow-2xl border border-slate-200 overflow-hidden relative my-8">
        
        {/* Header */}
        <div className="bg-slate-900 text-white p-5 flex items-start justify-between border-b border-slate-800">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <div className="h-px w-6 bg-amber-500"></div>
              <span className="text-[10px] font-bold tracking-[0.2em] text-amber-400 uppercase">
                VAHAN PORTAL REAL-TIME SYNC
              </span>
            </div>
            <h2 className="text-xl font-black text-white uppercase tracking-tight">
              Track Vehicle Scrap Status & Certificate
            </h2>
          </div>

          <button
            onClick={onClose}
            className="p-2 min-h-[44px] min-w-[44px] rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors cursor-pointer flex items-center justify-center"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-5 sm:p-6 space-y-5">
          
          {/* Search Box */}
          <form onSubmit={handleSearch} className="flex gap-2">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
              <input
                type="text"
                placeholder="Enter Booking ID (e.g. ASI-2026-9842)"
                value={searchId}
                onChange={(e) => setSearchId(e.target.value)}
                className="w-full pl-9 pr-3 py-2.5 text-xs rounded border border-slate-300 focus:border-slate-900 focus:outline-none font-mono font-bold uppercase"
              />
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="px-5 py-2.5 min-h-[44px] text-xs font-extrabold uppercase tracking-widest text-slate-900 bg-amber-500 hover:bg-amber-400 active:bg-amber-600 rounded-xl transition-colors flex items-center justify-center gap-1.5 cursor-pointer shadow-2xs"
            >
              {isLoading ? 'SEARCHING...' : 'TRACK'}
            </button>
          </form>

          {/* Quick Sample Button */}
          {!booking && (
            <div className="text-center text-xs text-slate-500 font-mono">
              <span>Try sample reference ID: </span>
              <button
                type="button"
                onClick={async () => {
                  setSearchId('ASI-2026-9842');
                  const found = await getBookingById('ASI-2026-9842');
                  if (found) setBooking(found);
                }}
                className="font-mono font-bold text-slate-900 underline cursor-pointer"
              >
                ASI-2026-9842
              </button>
            </div>
          )}

          {errorMsg && (
            <div className="p-3 bg-red-50 text-red-700 rounded border border-red-200 text-xs font-mono font-bold text-center">
              {errorMsg}
            </div>
          )}

          {/* Booking Details View */}
          {booking && (
            <div className="space-y-5 border-t border-slate-100 pt-4">
              
              {/* Reference Banner */}
              <div className="bg-slate-900 text-white rounded-lg p-4 border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                <div>
                  <p className="text-slate-400 text-[10px] font-mono">BOOKING REFERENCE:</p>
                  <h3 className="text-base font-black text-amber-400 font-mono">{booking.id}</h3>
                  <p className="text-slate-300 font-mono text-[11px] mt-0.5">
                    {booking.vehicleDetails.year} {booking.vehicleDetails.brand} {booking.vehicleDetails.model}
                    {booking.vehicleDetails.regNumber && ` (${booking.vehicleDetails.regNumber})`}
                  </p>
                </div>

                <div className="sm:text-right font-mono">
                  <span className="inline-block bg-amber-500/20 text-amber-300 font-bold px-3 py-1 rounded border border-amber-500/30 text-xs">
                    Payout: ₹{booking.offeredPrice.toLocaleString('en-IN')}
                  </span>
                  <p className="text-[10px] text-slate-400 mt-1">Date: {booking.pickupDate}</p>
                </div>
              </div>

              {/* Status Timeline */}
              <div>
                <h4 className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-widest mb-3">
                  Scrappage & Legal De-Registration Timeline
                </h4>

                <div className="space-y-2">
                  {statusSteps.map((step) => {
                    return (
                      <div
                        key={step.key}
                        className="flex items-center gap-3 bg-slate-50 p-2.5 rounded border border-slate-200 text-xs"
                      >
                        <div className="w-5 h-5 rounded bg-amber-500 text-slate-900 flex items-center justify-center font-bold text-xs flex-shrink-0">
                          ✓
                        </div>
                        <div className="flex-1">
                          <p className="font-bold text-slate-900 uppercase tracking-wide">{step.label}</p>
                          <p className="text-[10px] text-slate-500">{step.desc}</p>
                        </div>
                        <span className="text-[10px] font-mono font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded uppercase">
                          COMPLETED
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Certificate & Proof Box */}
              <div className="bg-slate-900 text-white rounded-lg p-4 border border-slate-800 text-xs space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <FileText className="w-5 h-5 text-amber-400" />
                    <div>
                      <h4 className="font-bold text-white uppercase tracking-wide">Certificate of Deposit (COD)</h4>
                      <p className="text-[10px] text-slate-400 font-mono">MoRTH Standard • Vahan Registered</p>
                    </div>
                  </div>
                  <span className="font-mono text-amber-400 font-bold">{booking.codCertificateNumber}</span>
                </div>

                <div className="flex gap-2 pt-1">
                  <button
                    onClick={() => alert(`Downloading Certificate of Deposit (${booking.codCertificateNumber}) PDF...`)}
                    className="flex-1 py-2 bg-amber-500 hover:bg-amber-400 font-extrabold uppercase tracking-widest text-slate-900 rounded text-xs transition-colors cursor-pointer"
                  >
                    Download COD PDF
                  </button>
                  <button
                    onClick={() => window.print()}
                    className="px-4 py-2 bg-slate-800 hover:bg-slate-700 font-bold text-slate-300 rounded text-xs transition-colors cursor-pointer"
                  >
                    Print
                  </button>
                </div>
              </div>

            </div>
          )}

        </div>

      </div>
    </div>
  );
};
