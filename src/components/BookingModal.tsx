import React, { useState } from 'react';
import { X, Calendar, Clock, MapPin, Phone, User, CheckCircle2, ShieldCheck, Truck, Banknote, AlertCircle } from 'lucide-react';
import { QuoteRequest, ValuationResult, Booking } from '../types';
import { triggerHapticFeedback } from '../utils/haptics';
import { submitLeadToGoogleSheets } from '../services/googleSheets';
import { createBooking } from '../services/bookingService';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  quoteRequest: QuoteRequest | null;
  valuation: ValuationResult | null;
  onBookingSuccess: (b: Booking) => void;
}

export const BookingModal: React.FC<BookingModalProps> = ({
  isOpen,
  onClose,
  quoteRequest,
  valuation,
  onBookingSuccess
}) => {
  const [name, setName] = useState<string>(quoteRequest?.ownerName || '');
  const [phone, setPhone] = useState<string>(quoteRequest?.phoneNumber || '');
  const [city, setCity] = useState<string>(quoteRequest?.city || 'Location B-12, Najafgarh, Dwarka (HQ)');
  const [address, setAddress] = useState<string>('');
  const [regNumber, setRegNumber] = useState<string>('');
  const [pickupDate, setPickupDate] = useState<string>(
    new Date(Date.now() + 86400000).toISOString().split('T')[0]
  );
  const [timeSlot, setTimeSlot] = useState<string>('10:00 AM - 01:00 PM');
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string>('');
  const [successMsg, setSuccessMsg] = useState<string>('');

  if (!isOpen || !valuation || !quoteRequest) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    triggerHapticFeedback([20, 50, 20]);
    if (!phone || !address) {
      setErrorMsg('Please enter your phone number and full pickup address.');
      return;
    }

    setIsSubmitting(true);
    setErrorMsg('');
    setSuccessMsg('');

    // Submit lead to Google Apps Script Web App
    const sheetRes = await submitLeadToGoogleSheets({
      formType: 'Pickup Booking',
      name: name || 'Valued Client',
      phone,
      city,
      address,
      vehicleType: quoteRequest.vehicleType,
      brand: quoteRequest.brand,
      model: quoteRequest.model,
      year: quoteRequest.manufacturingYear,
      regNumber,
      offeredPrice: valuation.estimatedMaxPrice,
      pickupDate,
      timeSlot
    });

    if (sheetRes.success) {
      setSuccessMsg('Booking details successfully saved to Google Sheets!');
    } else {
      setErrorMsg(sheetRes.error || 'Notice: Could not submit to Google Sheets, but processing booking...');
    }

    try {
      const newBooking = await createBooking({
        customerName: name || 'Valued Client',
        phoneNumber: phone,
        city,
        address,
        vehicleType: quoteRequest.vehicleType,
        brand: quoteRequest.brand,
        model: quoteRequest.model,
        year: quoteRequest.manufacturingYear,
        regNumber,
        offeredPrice: valuation.estimatedMaxPrice,
        pickupDate,
        pickupTimeSlot: timeSlot
      });

      setSuccessMsg('Booking details successfully saved to Google Sheets & system!');
      setAddress('');
      setRegNumber('');
      onBookingSuccess(newBooking);
      setTimeout(() => {
        onClose();
      }, 1000);
    } catch (err: any) {
      setErrorMsg('Error scheduling pickup. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-sm overflow-y-auto">
      <div className="bg-white rounded-xl max-w-xl w-full shadow-2xl border border-slate-200 overflow-hidden relative my-8">
        
        {/* Header */}
        <div className="bg-slate-900 text-white p-5 flex items-start justify-between border-b border-slate-800">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <div className="h-px w-6 bg-amber-500"></div>
              <span className="text-[10px] font-bold tracking-[0.2em] text-amber-400 uppercase">
                FREE DOORSTEP PICKUP SCHEDULE
              </span>
            </div>
            <h2 className="text-xl font-black text-white uppercase tracking-tight">
              Finalize Your Scrap Pickup
            </h2>
            <p className="text-xs font-mono text-slate-400 mt-0.5">
              Payout Offer: <strong className="text-amber-400">₹{valuation.estimatedMaxPrice.toLocaleString('en-IN')}</strong>
            </p>
          </div>

          <button
            onClick={onClose}
            className="p-2 min-h-[44px] min-w-[44px] rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors cursor-pointer flex items-center justify-center"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-5 space-y-4 text-xs">
          {errorMsg && (
            <div className="p-3 bg-red-50 text-red-700 rounded border border-red-200 font-mono font-bold">
              {errorMsg}
            </div>
          )}

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">Full Name</label>
              <div className="relative flex items-center min-h-[44px]">
                <User className="w-4 h-4 text-slate-400 absolute left-3" />
                <input
                  type="text"
                  required
                  placeholder="e.g. Ramesh Kumar"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full pl-9 pr-3 py-2.5 min-h-[44px] rounded-xl border border-slate-300 focus:border-slate-900 focus:outline-none font-medium text-xs"
                />
              </div>
            </div>

            <div>
              <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">Mobile / WhatsApp</label>
              <div className="relative flex items-center min-h-[44px]">
                <Phone className="w-4 h-4 text-slate-400 absolute left-3" />
                <input
                  type="tel"
                  required
                  placeholder="10-Digit Mobile"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full pl-9 pr-3 py-2.5 min-h-[44px] rounded-xl border border-slate-300 focus:border-slate-900 focus:outline-none font-mono font-bold text-xs"
                />
              </div>
            </div>
          </div>

          <div>
            <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">Pickup Address & Landmark</label>
            <div className="relative">
              <MapPin className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
              <textarea
                required
                rows={2}
                placeholder="House No., Street, Sector/Area, City, Pincode"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="w-full pl-9 pr-3 py-2.5 min-h-[56px] rounded-xl border border-slate-300 focus:border-slate-900 focus:outline-none font-medium text-xs"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">RC Registration No.</label>
              <input
                type="text"
                placeholder="e.g. UP16-AX-4821"
                value={regNumber}
                onChange={(e) => setRegNumber(e.target.value.toUpperCase())}
                className="w-full p-2.5 min-h-[44px] rounded-xl border border-slate-300 focus:border-slate-900 focus:outline-none font-mono font-bold uppercase text-xs"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">Pickup Date</label>
              <input
                type="date"
                required
                value={pickupDate}
                min={new Date().toISOString().split('T')[0]}
                onChange={(e) => setPickupDate(e.target.value)}
                className="w-full p-2.5 min-h-[44px] rounded-xl border border-slate-300 focus:border-slate-900 focus:outline-none font-mono text-xs"
              />
            </div>
          </div>

          <div>
            <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">Preferred Time Window</label>
            <select
              value={timeSlot}
              onChange={(e) => setTimeSlot(e.target.value)}
              className="w-full p-2.5 min-h-[44px] rounded-xl border border-slate-300 focus:border-slate-900 focus:outline-none font-medium text-xs"
            >
              <option value="09:00 AM - 12:00 PM">09:00 AM - 12:00 PM (Morning)</option>
              <option value="12:00 PM - 03:00 PM">12:00 PM - 03:00 PM (Afternoon)</option>
              <option value="03:00 PM - 06:00 PM">03:00 PM - 06:00 PM (Evening)</option>
              <option value="06:00 PM - 09:00 PM">06:00 PM - 09:00 PM (Night Emergency)</option>
            </select>
          </div>

          <div className="bg-slate-900 text-white p-3 rounded-lg border border-slate-800 text-xs flex items-start gap-2">
            <ShieldCheck className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-bold text-amber-400 uppercase tracking-wide">Parivahan Scrappers Guarantee:</p>
              <p className="mt-0.5 text-slate-300">
                Driver will present original RVSF card. Instant payment transfer done before vehicle is loaded on tow truck!
              </p>
            </div>
          </div>

          {successMsg && (
            <div className="p-3 bg-emerald-50 border border-emerald-300 text-emerald-800 rounded-xl text-xs font-bold flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
              <span>{successMsg}</span>
            </div>
          )}

          {errorMsg && (
            <div className="p-3 bg-red-50 border border-red-300 text-red-800 rounded-xl text-xs font-bold flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-red-600 flex-shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-3.5 px-4 min-h-[48px] rounded-xl text-slate-900 font-extrabold text-xs uppercase tracking-widest bg-amber-500 hover:bg-amber-400 active:bg-amber-600 transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-md disabled:opacity-75 disabled:cursor-not-allowed"
          >
            {isSubmitting ? (
              <span>GENERATING BOOKING REFERENCE...</span>
            ) : (
              <>
                <Truck className="w-4 h-4 text-slate-900" />
                <span>CONFIRM SCRAP PICKUP BOOKING</span>
              </>
            )}
          </button>
        </form>

      </div>
    </div>
  );
};
