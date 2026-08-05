import React, { useState } from 'react';
import { AlertOctagon, CheckCircle2, XCircle, ShieldCheck, Flame, Bike } from 'lucide-react';

export const NgtPolicyBanner: React.FC = () => {
  const [testYear, setTestYear] = useState<number>(2009);
  const [isChecked, setIsChecked] = useState<boolean>(true);

  const currentYear = new Date().getFullYear();
  const age = currentYear - testYear;

  const isBanned = age >= 15;

  return (
    <section id="policy" className="py-16 bg-slate-950 text-white border-b border-slate-800 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Left Policy Details Column */}
          <div className="lg:col-span-7 space-y-5">
            <div className="flex items-center gap-2">
              <div className="h-px w-8 bg-emerald-500"></div>
              <span className="text-xs font-bold tracking-[0.2em] text-emerald-400 uppercase">
                DELHI NCR 2-WHEELER SCRAPPAGE POLICY
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-black uppercase tracking-tight leading-tight font-heading">
              NGT & MoRTH Rule: <span className="text-emerald-400">15-Year Old Bike & Scooter Ban</span>
            </h2>

            <p className="text-slate-300 text-sm sm:text-base leading-relaxed font-medium">
              As per directives of the National Green Tribunal (NGT) & Ministry of Road Transport and Highways (MoRTH):
            </p>

            <div className="space-y-3 pt-1 text-xs sm:text-sm">
              <div className="flex items-start gap-3 bg-slate-900 p-4 rounded-2xl border border-slate-800">
                <AlertOctagon className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold uppercase tracking-wider text-white font-heading">Prohibition on Public Roads & Parking</h4>
                  <p className="text-slate-400 text-xs mt-1 font-medium">2-Wheelers (motorcycles, scooters, mopeds) over 15 years old parked or running in Delhi, Noida, Gurgaon, Ghaziabad, or Faridabad are impounded directly to scrap yards without compensation.</p>
                </div>
              </div>

              <div className="flex items-start gap-3 bg-slate-900 p-4 rounded-2xl border border-slate-800">
                <ShieldCheck className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold uppercase tracking-wider text-white font-heading">Official RVSF 2-Wheeler Scrapping</h4>
                  <p className="text-slate-400 text-xs mt-1 font-medium">Scrapping your old bike at Parivahan Scrappers gives you instant spot payout + official Certificate of Deposit (COD) & chassis destruction proof for complete legal protection.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Interactive Eligibility Checker */}
          <div className="lg:col-span-5">
            <div className="bg-white text-slate-900 rounded-3xl p-6 sm:p-7 shadow-2xl border border-slate-200 space-y-4">
              <div className="border-b border-slate-100 pb-3">
                <h3 className="font-extrabold text-base uppercase tracking-wider text-slate-900 flex items-center gap-2 font-heading">
                  <Flame className="w-5 h-5 text-emerald-600" />
                  <span>Check Bike NGT Status</span>
                </h3>
                <p className="text-xs text-slate-500 font-medium">Instant Delhi NCR 2-wheeler scrap eligibility check</p>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                    Select Bike Manufacturing Year
                  </label>
                  <select
                    value={testYear}
                    onChange={(e) => {
                      setTestYear(Number(e.target.value));
                      setIsChecked(true);
                    }}
                    className="w-full text-xs p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 font-mono font-bold focus:bg-white focus:border-emerald-500 focus:outline-none"
                  >
                    {Array.from({ length: 25 }, (_, i) => currentYear - i).map((y) => (
                      <option key={y} value={y}>
                        Year {y} ({currentYear - y} Years Old)
                      </option>
                    ))}
                  </select>
                </div>

                {isChecked && (
                  <div
                    className={`p-4 rounded-2xl border transition-all ${
                      isBanned
                        ? 'bg-red-50 border-red-200 text-red-950'
                        : 'bg-emerald-50 border-emerald-200 text-emerald-950'
                    }`}
                  >
                    <div className="flex items-center gap-2 mb-1">
                      {isBanned ? (
                        <XCircle className="w-5 h-5 text-red-600 flex-shrink-0" />
                      ) : (
                        <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0" />
                      )}
                      <h4 className="font-extrabold text-xs uppercase tracking-wider font-heading">
                        {isBanned
                          ? `ILLEGAL TO RUN IN DELHI NCR (${age} YRS OLD)`
                          : `LEGALLY VALID (${age} YRS OLD)`}
                      </h4>
                    </div>
                    <p className="text-xs leading-relaxed font-medium">
                      {isBanned
                        ? `Your ${testYear} bike/scooter is ${age} years old. Under NGT rules, 2-wheelers over 15 years cannot be driven or parked on public roads in Delhi NCR. Scrap now for instant cash payout!`
                        : `Your ${testYear} bike/scooter is ${age} years old and currently legal to drive. You can still choose voluntary scrapping for a Certificate of Deposit (COD).`}
                    </p>
                  </div>
                )}

                <a
                  href="#hero-quote-form"
                  className="w-full py-3.5 px-4 rounded-xl text-white font-extrabold text-xs uppercase tracking-wider bg-emerald-600 hover:bg-emerald-700 transition-all flex items-center justify-center gap-2 shadow-md shadow-emerald-600/20 font-sans"
                >
                  <Bike className="w-4 h-4 text-white" />
                  <span>Get Bike Scrap Offer</span>
                </a>

              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
