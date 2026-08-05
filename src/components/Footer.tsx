import React from 'react';
import { ShieldCheck, Phone, Mail, MapPin, ArrowUp } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { WhatsAppIcon } from './WhatsAppIcon';
import { triggerHapticFeedback } from '../utils/haptics';

interface FooterProps {
  onOpenQuote: () => void;
  onOpenAiBot: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenQuote, onOpenAiBot }) => {
  const scrollToTop = () => {
    triggerHapticFeedback();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-950 text-slate-300 relative pt-12 pb-8 border-t border-slate-800">
      
      {/* Floating WhatsApp Sticky Action Button (Bottom-Right, Green Circle) */}
      <a
        href="https://wa.me/917799579531?text=Hi%20Auto%20Scrap%20Industries,%20I%20want%20to%20scrap%20my%20bike/scooter."
        target="_blank"
        rel="noreferrer"
        onClick={() => triggerHapticFeedback()}
        className="fixed bottom-6 right-6 z-50 bg-[#25D366] hover:bg-[#20ba5a] text-white p-3.5 min-h-[52px] min-w-[52px] rounded-full shadow-2xl flex items-center justify-center transition-all transform hover:scale-110 active:scale-95 border-2 border-white/20 group cursor-pointer"
        title="Chat on WhatsApp (+91 77995 79531)"
      >
        <WhatsAppIcon className="w-7 h-7 fill-white" />
        <span className="sr-only">WhatsApp Chat</span>
      </a>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Header Row: Left = MoRTH Short Logo | Middle = PARIVAHAN SCRAPPERS | Right = Contact */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-10 border-b border-slate-800 items-center">
          
          {/* LEFT SIDE: Ministry of Road Transport Short Logo */}
          <div className="lg:col-span-3 flex flex-col items-center lg:items-start text-center lg:text-left space-y-2">
            <span className="text-[10px] uppercase font-extrabold tracking-widest text-emerald-400 font-mono">
              Government Partner
            </span>
            <img
              src="/morth-logo-short-light.svg"
              alt="Ministry of Road Transport & Highways - Govt of India"
              className="h-11 sm:h-13 w-auto object-contain"
              loading="lazy"
              decoding="async"
            />
            <p className="text-[11px] text-slate-400 font-medium max-w-xs">
              MoRTH &amp; Parivahan Authorized Registered Vehicle Scrapping Facility
            </p>
          </div>

          {/* MIDDLE (CENTERED): PARIVAHAN SCRAPPERS Identity */}
          <div className="lg:col-span-6 flex flex-col items-center text-center space-y-3 px-2 border-y lg:border-y-0 lg:border-x border-slate-800/80 py-6 lg:py-0">
            <div className="inline-flex justify-center">
              <BrandLogo light={true} />
            </div>

            <p className="text-slate-300 text-xs sm:text-sm font-semibold max-w-lg leading-relaxed">
              Delhi NCR’s premier authorized 2-wheeler scrapping facility. Instant cash payouts, free doorstep pickup &amp; official RTO de-registration certificates.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-2 text-xs">
              <span className="inline-flex items-center gap-1 text-emerald-400 font-bold bg-emerald-950/80 px-3 py-1 rounded-full border border-emerald-800/80">
                <MapPin className="w-3.5 h-3.5 text-emerald-400" /> HQ: B-12, Najafgarh, Dwarka, Delhi NCR
              </span>
              <span className="inline-flex items-center gap-1 text-amber-300 font-bold bg-amber-950/60 px-3 py-1 rounded-full border border-amber-800/60">
                <ShieldCheck className="w-3.5 h-3.5 text-amber-400" /> Authorized RVSF
              </span>
            </div>
          </div>

          {/* RIGHT SIDE: Quick Contact & Call Button */}
          <div className="lg:col-span-3 flex flex-col items-center lg:items-end text-center lg:text-right space-y-2.5">
            <h4 className="text-xs uppercase font-extrabold tracking-wider text-slate-400">
              24/7 Helpline &amp; Pickup
            </h4>
            <a
              href="tel:+917799579531"
              onClick={() => triggerHapticFeedback()}
              className="text-lg sm:text-xl font-black text-emerald-400 hover:text-emerald-300 transition-colors font-mono flex items-center gap-2 min-h-[44px]"
            >
              <Phone className="w-4 h-4 text-emerald-400" />
              <span>+91 77995 79531</span>
            </a>
            <p className="text-[11px] text-slate-400 font-medium">
              Free Towing • Spot Payment at Doorstep
            </p>
            <button
              onClick={() => {
                triggerHapticFeedback();
                onOpenQuote();
              }}
              className="px-5 py-3 min-h-[44px] bg-emerald-600 hover:bg-emerald-500 active:bg-emerald-700 text-white font-extrabold text-xs uppercase tracking-wider rounded-xl transition-all cursor-pointer shadow-md font-sans mt-1 active:scale-95"
            >
              Book Free Towing
            </button>
          </div>

        </div>

        {/* JOINT VENTURE BANNER (Below AUTO SCRAP INDUSTRY) */}
        <div className="my-8 p-4 rounded-2xl bg-gradient-to-r from-emerald-950 via-slate-900 to-emerald-950 border-2 border-emerald-600/60 shadow-lg text-center">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-2.5 sm:gap-4 text-center">
            <span className="bg-amber-400 text-slate-950 text-xs font-black uppercase px-2.5 py-1 rounded font-mono shadow-2xs">
              GOVT APPROVED
            </span>
            <h3 className="text-sm sm:text-base font-black text-white tracking-wide font-heading uppercase">
              JOINT VENTURE OF PARIVAAHAN VEHICLE &amp; GOVT OF INDIA SCRAPPING
            </h3>
          </div>
          <p className="text-xs text-emerald-200/90 font-medium mt-1.5 max-w-3xl mx-auto">
            Authorized RVSF Partner issuing official digital Certificate of Deposit (COD) on the Parivahan Vahan Portal with guaranteed road tax concessions &amp; complete RTO legal immunity.
          </p>
        </div>

        {/* Links Navigation Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 py-8 border-b border-slate-800 text-xs sm:text-sm">
          
          {/* Services */}
          <div>
            <h4 className="font-extrabold text-white text-xs uppercase tracking-wider mb-3 font-heading text-emerald-400">Scrapping Services</h4>
            <ul className="space-y-2 text-xs text-slate-400 font-medium">
              <li><a href="#hero-quote-form" className="hover:text-emerald-400 transition-colors py-1 inline-block min-h-[36px]">Bike &amp; Motorcycle Scrapping</a></li>
              <li><a href="#hero-quote-form" className="hover:text-emerald-400 transition-colors py-1 inline-block min-h-[36px]">Scooter &amp; Scooty Scrapping</a></li>
              <li><a href="#hero-quote-form" className="hover:text-emerald-400 transition-colors py-1 inline-block min-h-[36px]">30-Min Doorstep Pickup</a></li>
              <li><a href="#rates" className="hover:text-emerald-400 transition-colors py-1 inline-block min-h-[36px]">Spot Cash / UPI Payment</a></li>
            </ul>
          </div>

          {/* RTO & Govt Rules */}
          <div>
            <h4 className="font-extrabold text-white text-xs uppercase tracking-wider mb-3 font-heading text-emerald-400">Govt Rules &amp; RTO</h4>
            <ul className="space-y-2 text-xs text-slate-400 font-medium">
              <li><a href="#policy" className="hover:text-emerald-400 transition-colors py-1 inline-block min-h-[36px]">NGT 15-Yr Petrol Bike Rule</a></li>
              <li><a href="#rates" className="hover:text-emerald-400 transition-colors py-1 inline-block min-h-[36px]">RTO Certificate of Deposit (COD)</a></li>
              <li><a href="#faq" className="hover:text-emerald-400 transition-colors py-1 inline-block min-h-[36px]">Required Documents List</a></li>
              <li><a href="#policy" className="hover:text-emerald-400 transition-colors py-1 inline-block min-h-[36px]">Legal Immunity Certificate</a></li>
            </ul>
          </div>

          {/* Delhi NCR Coverage */}
          <div>
            <h4 className="font-extrabold text-white text-xs uppercase tracking-wider mb-3 font-heading text-emerald-400">Coverage Areas</h4>
            <ul className="space-y-2 text-xs text-slate-400 font-medium">
              <li className="py-1">Dwarka &amp; Najafgarh (HQ)</li>
              <li className="py-1">Gurugram &amp; Manesar</li>
              <li className="py-1">Noida &amp; Greater Noida</li>
              <li className="py-1">Ghaziabad &amp; Faridabad</li>
            </ul>
          </div>

          {/* Direct Help */}
          <div>
            <h4 className="font-extrabold text-white text-xs uppercase tracking-wider mb-3 font-heading text-emerald-400">Direct Support</h4>
            <ul className="space-y-2 text-xs text-slate-400 font-medium">
              <li className="text-white font-bold py-1">HQ: B-12, Najafgarh, Dwarka</li>
              <li><a href="tel:+917799579531" onClick={() => triggerHapticFeedback()} className="text-emerald-400 font-mono font-bold py-1 inline-block min-h-[36px]">+91 77995 79531</a></li>
              <li><a href="mailto:info@autoscrapindustries.in" className="hover:text-emerald-400 py-1 inline-block min-h-[36px]">info@autoscrapindustries.in</a></li>
              <li>
                <button
                  onClick={() => {
                    triggerHapticFeedback();
                    onOpenAiBot();
                  }}
                  className="text-amber-300 font-bold hover:underline cursor-pointer py-1.5 min-h-[44px] flex items-center gap-1 active:scale-95"
                >
                  🤖 Chat with AI ScrapBot
                </button>
              </li>
            </ul>
          </div>

        </div>

        {/* VERY BOTTOM OF THE PAGE */}
        <div className="pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          
          {/* Bottom Left: Short MoRTH Logo */}
          <div className="flex items-center gap-3">
            <img
              src="/morth-logo-short-light.svg"
              alt="Ministry of Road Transport Logo"
              className="h-8 w-auto object-contain opacity-90"
              loading="lazy"
              decoding="async"
            />
            <div className="text-[11px]">
              <p className="font-bold text-slate-200">MoRTH &amp; Parivahan Authorized</p>
              <p className="text-slate-500">Government of India Approved RVSF</p>
            </div>
          </div>

          {/* Bottom Center: Joint Venture Text */}
          <div className="text-center font-extrabold text-[11px] text-emerald-300 uppercase tracking-wide bg-emerald-950/60 px-4 py-1.5 rounded-full border border-emerald-800/60">
            Joint Venture of Parivahan Vehicle &amp; Govt of India Scrapping
          </div>

          {/* Bottom Right: Copyright & Top */}
          <div className="flex items-center gap-3 text-slate-500 text-[11px]">
            <span>© {new Date().getFullYear()} Parivahan Scrappers</span>
            <span>•</span>
            <button onClick={scrollToTop} className="hover:text-white flex items-center gap-1 cursor-pointer font-bold text-slate-300 py-2 min-h-[44px]">
              Top <ArrowUp className="w-3 h-3" />
            </button>
          </div>

        </div>

      </div>
    </footer>
  );
};

