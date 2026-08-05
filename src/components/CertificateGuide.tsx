import React from 'react';
import { Award, Percent, FileText, Bike } from 'lucide-react';

export const CertificateGuide: React.FC = () => {
  return (
    <section className="py-16 bg-slate-950 text-white border-b border-slate-800 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="bg-slate-950 rounded-3xl p-6 sm:p-10 border border-slate-800 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center gap-2">
                <div className="h-px w-8 bg-emerald-500"></div>
                <span className="text-xs font-bold tracking-[0.2em] text-emerald-400 uppercase">
                  MoRTH GOVERNMENT VEHICLE SCRAPPAGE POLICY
                </span>
              </div>

              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black uppercase tracking-tight leading-tight font-heading">
                Save Money on Your New 2-Wheeler with <span className="text-emerald-400">Certificate of Deposit (COD)</span>
              </h2>

              <p className="text-slate-300 text-xs sm:text-sm leading-relaxed font-medium">
                When you scrap your old end-of-life motorcycle, scooter, or 2-wheeler at Parivahan Scrappers (Govt Authorized RVSF), an official digital Certificate of Deposit is generated directly on the Government Vahan Portal.
              </p>

              {/* Benefits Checklist */}
              <div className="space-y-3 pt-2 text-xs sm:text-sm">
                <div className="flex items-start gap-3 bg-slate-900 p-3.5 rounded-2xl border border-slate-800">
                  <Percent className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold uppercase tracking-wider text-white font-heading">Up to 25% Road Tax Concession</h4>
                    <p className="text-slate-400 text-xs font-medium">State governments grant up to 25% rebate on motor vehicle road tax for new two-wheeler purchases.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 bg-slate-900 p-3.5 rounded-2xl border border-slate-800">
                  <Award className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold uppercase tracking-wider text-white font-heading">New 2-Wheeler Manufacturer Discount</h4>
                    <p className="text-slate-400 text-xs font-medium">Major 2-wheeler makers (Hero, Honda, TVS, Bajaj, Royal Enfield) provide invoice discounts against a valid COD.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 bg-slate-900 p-3.5 rounded-2xl border border-slate-800">
                  <FileText className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold uppercase tracking-wider text-white font-heading">Full Waiver of Registration Fee</h4>
                    <p className="text-slate-400 text-xs font-medium">RTO waives off the new vehicle registration fee completely when presenting your scrapping certificate.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Graphic Sample COD Card */}
            <div className="lg:col-span-5 bg-white text-slate-900 rounded-3xl p-6 shadow-2xl border border-slate-200">
              <div className="flex items-center justify-between pb-3 border-b border-slate-200">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-xl bg-emerald-600 text-white flex items-center justify-center font-bold text-xs font-mono">
                    RVSF
                  </div>
                  <div>
                    <h4 className="font-extrabold text-xs uppercase tracking-wider text-slate-900 font-heading">CERTIFICATE OF DEPOSIT</h4>
                    <p className="text-[10px] text-slate-500 font-medium">MoRTH Standard Voucher (2-Wheeler)</p>
                  </div>
                </div>
                <span className="bg-emerald-100 text-emerald-800 text-[10px] font-mono font-bold px-2 py-0.5 rounded-md border border-emerald-300 uppercase">
                  VERIFIED
                </span>
              </div>

              <div className="py-4 space-y-2 text-xs font-mono">
                <div className="flex justify-between border-b border-slate-100 pb-1.5">
                  <span className="text-slate-500">Certificate No:</span>
                  <span className="font-bold text-slate-900">COD-RVSF-ND-2026-9941</span>
                </div>
                <div className="flex justify-between border-b border-slate-100 pb-1.5">
                  <span className="text-slate-500">Scrapping Yard:</span>
                  <span className="font-bold text-slate-900">Parivahan Scrappers</span>
                </div>
                <div className="flex justify-between border-b border-slate-100 pb-1.5">
                  <span className="text-slate-500">Status:</span>
                  <span className="font-bold text-emerald-700">Chassis Cut & Cancelled</span>
                </div>
                <div className="flex justify-between border-b border-slate-100 pb-1.5">
                  <span className="text-slate-500">Tax Concession:</span>
                  <span className="font-bold text-slate-900">Valid for 3 Years</span>
                </div>
              </div>

              <a
                href="#hero-quote-form"
                className="w-full py-3.5 mt-2 flex items-center justify-center gap-2 font-extrabold text-xs uppercase tracking-widest text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl transition-colors shadow-md shadow-emerald-600/20 font-sans"
              >
                <Bike className="w-4 h-4 text-white" />
                <span>CLAIM YOUR COD SCRAP QUOTE</span>
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
