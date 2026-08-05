import React from 'react';
import { PhoneCall, Truck, Banknote, ShieldCheck, CheckCircle, Sparkles } from 'lucide-react';

export const ScrappingProcess: React.FC = () => {
  const steps = [
    {
      step: '01',
      title: 'Get Instant Bike Quote',
      desc: 'Submit your 2-wheeler details online or call our helpline (+91 77995 79531) to receive an instant transparent scrap quote based on live metal rates.',
      icon: PhoneCall,
    },
    {
      step: '02',
      title: 'Free Doorstep Pickup',
      desc: 'Our 2-wheeler pickup vehicle arrives at your doorstep anywhere in Dwarka, Najafgarh, Gurgaon, Noida, Delhi NCR at zero towing cost.',
      icon: Truck,
    },
    {
      step: '03',
      title: 'Instant Spot Payment',
      desc: '100% immediate payment is transferred directly to your bank account via instant UPI, IMPS, or Cash before your bike is loaded.',
      icon: Banknote,
    },
    {
      step: '04',
      title: 'RTO De-Registration & COD',
      desc: 'Your bike chassis number is cut under camera supervision. You receive the official Certificate of Deposit (COD) & Legal Assurance Letter.',
      icon: ShieldCheck,
    }
  ];

  return (
    <section id="process" className="py-16 bg-white border-b border-slate-200/80 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 bg-emerald-100 border border-emerald-300 px-3.5 py-1.5 rounded-full text-emerald-800 font-extrabold text-xs tracking-wider uppercase mb-3">
            <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
            <span>TRUST THE PROCESS</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 uppercase tracking-tight font-heading">
            How Bike Scrapping Works
          </h2>
          <p className="mt-2 text-slate-600 text-sm sm:text-base font-medium">
            From instant 2-wheeler valuation to official government RTO de-registration, experience a 100% legal, fast, and transparent workflow.
          </p>
        </div>

        {/* Process Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {steps.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="bg-slate-50 rounded-2xl p-6 border border-slate-200 hover:border-emerald-500 hover:shadow-lg transition-all duration-200 relative group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center shadow-md shadow-emerald-600/20">
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <span className="text-3xl font-mono font-black text-slate-300 group-hover:text-emerald-600 transition-colors">
                      {item.step}
                    </span>
                  </div>

                  <h3 className="text-base font-extrabold text-slate-900 uppercase tracking-wide mb-2 font-heading">
                    {item.title}
                  </h3>

                  <p className="text-xs text-slate-600 leading-relaxed font-medium">
                    {item.desc}
                  </p>
                </div>

                <div className="mt-6 pt-3 border-t border-slate-200 flex items-center text-[10px] font-mono font-bold text-slate-500 uppercase tracking-widest">
                  <CheckCircle className="w-3.5 h-3.5 text-emerald-600 mr-1.5" />
                  <span>100% RVSF Compliant</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Process Visual Banner */}
        <div className="mt-12 bg-slate-950 rounded-3xl p-6 sm:p-8 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl border border-slate-800">
          <div className="space-y-1 text-center md:text-left">
            <h4 className="text-lg font-extrabold uppercase tracking-wide text-white flex items-center justify-center md:justify-start gap-2 font-heading">
              <ShieldCheck className="w-5 h-5 text-emerald-400" />
              <span>Govt Authorized 2-Wheeler RVSF Scrapping Facility</span>
            </h4>
            <p className="text-xs text-slate-300 max-w-xl font-medium">
              Strict compliance with Ministry of Road Transport & Highways (MoRTH) & Central Motor Vehicle Rules. Zero legal liability.
            </p>
          </div>

          <a
            href="#hero-quote-form"
            className="px-6 py-3.5 bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs uppercase tracking-wider rounded-xl transition-all flex-shrink-0 shadow-md font-sans"
          >
            Get Free Bike Quote
          </a>
        </div>

      </div>
    </section>
  );
};
