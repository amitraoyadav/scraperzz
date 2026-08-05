import React, { useState } from 'react';
import { ShieldCheck, Truck, Banknote, FileCheck, ArrowRight, Phone, Bike, Recycle, CheckCircle2, AlertCircle } from 'lucide-react';
import { QuoteRequest } from '../types';
import { POPULAR_CITIES } from '../data/scrapData';
import { WhatsAppIcon } from './WhatsAppIcon';
import { triggerHapticFeedback } from '../utils/haptics';
import { submitLeadToGoogleSheets } from '../services/googleSheets';

interface HeroProps {
  onCalculateQuote: (req: QuoteRequest) => void;
  isLoading: boolean;
}

export const Hero: React.FC<HeroProps> = ({ onCalculateQuote, isLoading }) => {
  const [vehicleCategory, setVehicleCategory] = useState<'motorcycle' | 'scooter'>('motorcycle');
  const [vehicleName, setVehicleName] = useState<string>('');
  const [customerName, setCustomerName] = useState<string>('');
  const [phoneNumber, setPhoneNumber] = useState<string>('');
  const [city, setCity] = useState<string>('Location B-12, Najafgarh, Dwarka (HQ)');
  const [isSubmittingLead, setIsSubmittingLead] = useState<boolean>(false);
  const [submitSuccess, setSubmitSuccess] = useState<boolean>(false);
  const [submitError, setSubmitError] = useState<string>('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    triggerHapticFeedback([20, 50, 20]);
    setIsSubmittingLead(true);
    setSubmitError('');
    setSubmitSuccess(false);

    const vehicleNameVal = vehicleName || (vehicleCategory === 'motorcycle' ? 'Hero Splendor' : 'Honda Activa');
    const customerNameVal = customerName || 'Valued Customer';
    const phoneNumberVal = phoneNumber || '';
    const cityVal = city || 'Location B-12, Najafgarh, Dwarka (HQ)';

    // Post form data as JSON to Google Apps Script Web App
    const res = await submitLeadToGoogleSheets({
      formType: 'Instant Quote Request',
      vehicleCategory,
      vehicle: vehicleNameVal,
      name: customerNameVal,
      phone: phoneNumberVal,
      city: cityVal,
    });

    setIsSubmittingLead(false);

    if (res.success) {
      setSubmitSuccess(true);
      // Reset form fields after successful submission
      setVehicleName('');
      setCustomerName('');
      setPhoneNumber('');

      setTimeout(() => {
        setSubmitSuccess(false);
      }, 5000);
    } else {
      setSubmitError(res.error || 'Failed to submit to Google Sheets. Please try again.');
    }

    onCalculateQuote({
      vehicleType: 'bike',
      brand: vehicleNameVal,
      model: vehicleNameVal,
      manufacturingYear: 2008,
      fuelType: 'petrol',
      condition: 'scrapped',
      city: cityVal,
      hasRc: true,
      hasInsurance: true,
      hasBattery: true,
      hasCatalyticConverter: false,
      hasAlloys: true,
      ownerName: customerNameVal,
      phoneNumber: phoneNumberVal || '7799579531'
    });
  };

  return (
    <div className="bg-gradient-to-b from-slate-100 via-slate-50 to-white border-b border-slate-200/80">
      
      {/* Hero Section Container */}
      <section className="relative pt-8 pb-12 lg:pt-12 lg:pb-16 overflow-hidden">
        
        {/* Decorative Background Glows */}
        <div className="absolute top-0 right-1/4 w-96 h-96 rounded-full bg-emerald-500/10 blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-10 w-80 h-80 rounded-full bg-amber-500/10 blur-3xl pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            
            {/* Left Hero Content */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              
              {/* Category & Scooter / Bike Badge */}
              <div className="inline-flex items-center gap-2 bg-emerald-100/90 border border-emerald-300 text-emerald-900 px-4 py-1.5 rounded-full shadow-2xs">
                <span className="text-base sm:text-lg">🛵 🏍️</span>
                <span className="font-extrabold text-xs sm:text-sm tracking-wide uppercase font-sans">
                  DELHI NCR BIKE &amp; SCOOTER SCRAPPING
                </span>
                <span className="bg-emerald-600 text-white text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full font-mono">
                  GOVT AUTHORIZED RVSF
                </span>
              </div>

              {/* Large Bold Headline */}
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-[1.12] font-heading">
                Sell Your Old Bike or Scooter in <span className="text-emerald-600 underline decoration-amber-400 decoration-4">30 Minutes</span>
              </h1>

              {/* Subheading */}
              <p className="text-slate-600 text-base sm:text-lg font-semibold leading-relaxed max-w-xl mx-auto lg:mx-0">
                Get instant spot cash at your home with 100% free doorstep towing pickup and official RTO de-registration.
              </p>

              {/* 3 Key Feature Chips */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1 max-w-xl mx-auto lg:mx-0">
                <div className="bg-white p-3 rounded-xl border border-slate-200/90 shadow-2xs flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-amber-100 text-amber-900 flex items-center justify-center font-black text-lg flex-shrink-0">
                    ⚡
                  </div>
                  <div className="text-left">
                    <h4 className="text-xs font-extrabold text-slate-900 leading-tight">30-Min Pickup</h4>
                    <p className="text-[11px] text-slate-500 font-medium">Free towing at home</p>
                  </div>
                </div>

                <div className="bg-white p-3 rounded-xl border border-slate-200/90 shadow-2xs flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-emerald-100 text-emerald-900 flex items-center justify-center font-black text-lg flex-shrink-0">
                    💰
                  </div>
                  <div className="text-left">
                    <h4 className="text-xs font-extrabold text-slate-900 leading-tight">Cash At Pickup</h4>
                    <p className="text-[11px] text-slate-500 font-medium">Spot UPI / Bank / Cash</p>
                  </div>
                </div>

                <div className="bg-white p-3 rounded-xl border border-slate-200/90 shadow-2xs flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-blue-100 text-blue-900 flex items-center justify-center font-black text-lg flex-shrink-0">
                    🛵
                  </div>
                  <div className="text-left">
                    <h4 className="text-xs font-extrabold text-slate-900 leading-tight">Any Condition</h4>
                    <p className="text-[11px] text-slate-500 font-medium">Running or rusted</p>
                  </div>
                </div>
              </div>

              {/* Two Action Buttons */}
              <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center justify-center lg:justify-start gap-3.5 pt-2">
                <a
                  href="#hero-quote-form"
                  onClick={() => triggerHapticFeedback()}
                  className="bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white font-extrabold text-sm sm:text-base tracking-wide px-8 py-3.5 min-h-[48px] rounded-xl shadow-lg shadow-emerald-600/25 transition-all flex items-center justify-center gap-2.5 hover:scale-102 active:scale-98 cursor-pointer font-sans"
                >
                  <Truck className="w-5 h-5 text-white" />
                  <span>Book Free Pickup</span>
                </a>

                <a
                  href="https://wa.me/917799579531?text=Hi%20Auto%20Scrap%20Industries,%20I%20want%20an%20instant%20scrap%20quote%20for%20my%20bike/scooter."
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => triggerHapticFeedback()}
                  className="bg-white hover:bg-slate-50 active:bg-slate-100 text-slate-900 font-extrabold text-sm sm:text-base tracking-wide px-8 py-3.5 min-h-[48px] rounded-xl transition-all flex items-center justify-center gap-2.5 border-2 border-slate-300 hover:border-slate-400 cursor-pointer shadow-2xs active:scale-98"
                >
                  <WhatsAppIcon className="w-5 h-5 fill-[#25D366]" />
                  <span>Get WhatsApp Quote</span>
                </a>
              </div>

            </div>

            {/* Right Floating White Card */}
            <div className="lg:col-span-5 relative">
              
              {/* Floating Quote Card */}
              <div
                id="hero-quote-form"
                className="bg-white rounded-3xl shadow-xl p-6 sm:p-7 border border-slate-200/80 relative overflow-hidden"
              >
                {/* Form Title */}
                <div className="mb-4 pb-3 border-b border-slate-100 flex items-center justify-between">
                  <div>
                    <h3 className="text-base font-extrabold text-slate-900 tracking-tight font-heading flex items-center gap-2">
                      <Bike className="w-5 h-5 text-emerald-600" />
                      <span>Bike / Scooter Valuation Calculator</span>
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5 font-medium">
                      Instant estimate for your motorcycle or scooty scrap.
                    </p>
                  </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                  
                  {/* Field 1: Vehicle Make & Model */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                      Bike / Scooter Make & Model *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Hero Splendor, Honda Activa, Pulsar, Bullet, Jupiter"
                      value={vehicleName}
                      onChange={(e) => setVehicleName(e.target.value)}
                      className="w-full text-xs p-3.5 min-h-[48px] rounded-xl bg-slate-50 border border-slate-200 text-slate-900 focus:bg-white focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 focus:outline-none placeholder:text-slate-400 font-medium transition-all"
                    />
                  </div>

                  {/* Field 2: City Dropdown */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                      Select Pickup Area / City *
                    </label>
                    <select
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full text-xs p-3.5 min-h-[48px] rounded-xl bg-slate-50 border border-slate-200 text-slate-900 font-medium focus:bg-white focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 focus:outline-none transition-all"
                    >
                      {POPULAR_CITIES.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Field 3: Full Name */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Enter your full name"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className="w-full text-xs p-3.5 min-h-[48px] rounded-xl bg-slate-50 border border-slate-200 text-slate-900 focus:bg-white focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 focus:outline-none placeholder:text-slate-400 font-medium transition-all"
                    />
                  </div>

                  {/* Field 4: Mobile Number */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                      Mobile Number *
                    </label>
                    <div className="flex items-center rounded-xl bg-slate-50 border border-slate-200 focus-within:bg-white focus-within:border-emerald-500 focus-within:ring-2 focus-within:ring-emerald-500/20 overflow-hidden transition-all min-h-[48px]">
                      <span className="px-3.5 py-3.5 min-h-[48px] text-xs font-bold text-slate-600 bg-slate-100 select-none font-mono border-r border-slate-200 flex items-center">
                        +91
                      </span>
                      <input
                        type="tel"
                        required
                        placeholder="10-digit phone number"
                        value={phoneNumber}
                        onChange={(e) => setPhoneNumber(e.target.value)}
                        className="w-full text-xs p-3.5 min-h-[48px] bg-transparent text-slate-900 font-mono font-bold focus:outline-none placeholder:text-slate-400"
                      />
                    </div>
                  </div>

                  {/* Success & Error Banners */}
                  {submitSuccess && (
                    <div className="p-3 bg-emerald-50 border border-emerald-300 text-emerald-800 rounded-xl text-xs font-bold flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                      <span>Lead details sent to Google Sheets &amp; quote calculated!</span>
                    </div>
                  )}

                  {submitError && (
                    <div className="p-3 bg-red-50 border border-red-300 text-red-800 rounded-xl text-xs font-bold flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 text-red-600 flex-shrink-0" />
                      <span>{submitError}</span>
                    </div>
                  )}

                  {/* Submit Action Button */}
                  <button
                    type="submit"
                    disabled={isLoading || isSubmittingLead}
                    className="w-full py-3.5 px-4 min-h-[48px] rounded-xl text-white font-extrabold text-sm uppercase tracking-wider bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md shadow-emerald-600/20 hover:shadow-emerald-600/30 disabled:opacity-75 disabled:cursor-not-allowed"
                  >
                    {isLoading || isSubmittingLead ? (
                      <span className="flex items-center gap-2">
                        <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                        <span>{isSubmittingLead ? 'Sending to Google Sheets...' : 'Calculating Quote...'}</span>
                      </span>
                    ) : (
                      <>
                        <span>Get Instant Quote</span>
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>

                  <p className="text-[11px] text-center text-slate-500 flex items-center justify-center gap-1 font-medium pt-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Free Doorstep Towing Across Delhi NCR</span>
                  </p>
                </form>

              </div>
            </div>

          </div>

        </div>

      </section>

      {/* Row of 4 Clean Feature Cards Below Hero */}
      <div className="bg-white border-t border-slate-200/90 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            
            <div className="bg-emerald-50/60 border border-emerald-200/80 rounded-2xl p-5 text-center transition-all hover:shadow-md hover:-translate-y-0.5">
              <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center text-2xl mx-auto mb-3 shadow-2xs">
                ⚡
              </div>
              <h3 className="text-sm font-extrabold text-slate-900 uppercase font-heading">30 Min Pickup</h3>
              <p className="text-xs text-slate-600 font-medium mt-1">Quick doorstep towing from home anywhere in Delhi NCR.</p>
            </div>

            <div className="bg-amber-50/60 border border-amber-200/80 rounded-2xl p-5 text-center transition-all hover:shadow-md hover:-translate-y-0.5">
              <div className="w-12 h-12 rounded-xl bg-amber-100 text-amber-900 flex items-center justify-center text-2xl mx-auto mb-3 shadow-2xs">
                💰
              </div>
              <h3 className="text-sm font-extrabold text-slate-900 uppercase font-heading">Cash At Pickup</h3>
              <p className="text-xs text-slate-600 font-medium mt-1">100% spot payment via Cash, UPI or Bank Transfer.</p>
            </div>

            <div className="bg-blue-50/60 border border-blue-200/80 rounded-2xl p-5 text-center transition-all hover:shadow-md hover:-translate-y-0.5">
              <div className="w-12 h-12 rounded-xl bg-blue-100 text-blue-900 flex items-center justify-center text-2xl mx-auto mb-3 shadow-2xs">
                🛵
              </div>
              <h3 className="text-sm font-extrabold text-slate-900 uppercase font-heading">Any Condition</h3>
              <p className="text-xs text-slate-600 font-medium mt-1">Running, non-running, rusted or accidental accepted.</p>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 text-center transition-all hover:shadow-md hover:-translate-y-0.5">
              <div className="w-12 h-12 rounded-xl bg-slate-200 text-slate-800 flex items-center justify-center text-2xl mx-auto mb-3 shadow-2xs">
                📄
              </div>
              <h3 className="text-sm font-extrabold text-slate-900 uppercase font-heading">Easy Process</h3>
              <p className="text-xs text-slate-600 font-medium mt-1">Hassle-free legal documentation & Certificate of Deposit.</p>
            </div>

          </div>
        </div>
      </div>

    </div>
  );
};
