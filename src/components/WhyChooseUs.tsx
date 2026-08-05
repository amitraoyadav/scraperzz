import React from 'react';
import { ShieldCheck, Banknote, Truck, FileCheck, Award, Scale, BookOpen, Monitor, Users, DollarSign } from 'lucide-react';

export const WhyChooseUs: React.FC = () => {
  // 4 highlight cards
  const fourCorePillars = [
    {
      icon: DollarSign,
      title: 'Best Price',
      desc: 'On-time up-front payment via online payment or cash'
    },
    {
      icon: BookOpen,
      title: 'Documentation',
      desc: 'Handling of all legal 2-wheeler documentation in complete transparency'
    },
    {
      icon: Monitor,
      title: 'Online Evaluation',
      desc: 'Our bike valuation agents will contact and assist you immediately.'
    },
    {
      icon: Users,
      title: 'Expert Advice',
      desc: 'Know about bike scrapping process and NGT 2-wheeler guidelines.'
    }
  ];

  const features = [
    {
      icon: ShieldCheck,
      title: 'Govt Authorized RVSF Facility',
      desc: '100% authorized bike, scooter, and 2-wheeler dismantling yard operating strictly under MoRTH guidelines.',
      badge: '100% Legal'
    },
    {
      icon: Banknote,
      title: '100% Instant Payment',
      desc: 'Spot payment via UPI (GPay, PhonePe, Paytm), IMPS bank transfer, or cash directly before bike pickup.',
      badge: 'Zero Waiting'
    },
    {
      icon: Truck,
      title: 'Free Doorstep Towing',
      desc: 'Doorstep pickup vehicle arrives at your location anywhere in Delhi NCR free of charge.',
      badge: '₹0 Towing Fee'
    },
    {
      icon: FileCheck,
      title: 'Legal Protection Guarantee',
      desc: 'Official bike chassis number cutting proof and legal assurance letter protecting you from future misuse liability.',
      badge: 'Zero Risk'
    },
    {
      icon: Award,
      title: 'Certificate of Deposit (COD)',
      desc: 'Digital COD issued directly on Vahan portal to claim up to 25% road tax discount on your new vehicle purchase.',
      badge: 'Save Thousands'
    },
    {
      icon: Scale,
      title: 'Transparent Weight Valuation',
      desc: 'Fair market pricing based on daily live steel, aluminum, copper, and alloy scrap market rates.',
      badge: 'Best Rates'
    }
  ];

  return (
    <section id="about" className="py-16 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="flex items-center justify-center gap-2 mb-2">
            <div className="h-px w-8 bg-emerald-500"></div>
            <span className="text-xs font-bold tracking-[0.2em] text-emerald-600 uppercase">
              OUR GUARANTEE
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 uppercase tracking-tight font-heading">
            Premier Bike & Scooter Scrapping Partner
          </h2>
          <p className="mt-2 text-slate-600 text-sm sm:text-base font-medium">
            Authorized Registered Vehicle Scrapping Facility (RVSF) serving Dwarka, Najafgarh, Gurgaon, Noida, Delhi NCR, and nationwide.
          </p>
        </div>

        {/* 4 Core Red Circle Pillar Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {fourCorePillars.map((p) => {
            const Icon = p.icon;
            return (
              <div
                key={p.title}
                className="bg-white rounded-2xl p-6 border border-slate-200 shadow-2xs hover:shadow-md transition-all text-center flex flex-col items-center justify-center group"
              >
                {/* Red Circle Icon Container */}
                <div className="w-16 h-16 rounded-full border-2 border-emerald-600 flex items-center justify-center mb-4 group-hover:bg-emerald-50 transition-colors">
                  <Icon className="w-7 h-7 text-emerald-600" />
                </div>
                <h3 className="font-extrabold text-slate-900 text-base uppercase tracking-tight mb-1 font-heading">
                  {p.title}
                </h3>
                <p className="text-xs text-slate-600 font-medium leading-relaxed">
                  {p.desc}
                </p>
              </div>
            );
          })}
        </div>

        {/* Detailed 6 Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f) => {
            const Icon = f.icon;
            return (
              <div
                key={f.title}
                className="bg-white rounded-2xl p-6 border border-slate-200 shadow-2xs hover:border-emerald-300 transition-all space-y-3 relative overflow-hidden"
              >
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center border border-emerald-200">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-extrabold font-mono uppercase tracking-wider px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200">
                    {f.badge}
                  </span>
                </div>

                <h3 className="text-base font-extrabold text-slate-900 tracking-tight font-heading">
                  {f.title}
                </h3>

                <p className="text-xs text-slate-600 leading-relaxed font-medium">
                  {f.desc}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
