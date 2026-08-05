import React, { useState } from 'react';
import { Bike, ShieldCheck, Banknote, Sparkles, Truck, CheckCircle2, PhoneCall, ArrowRight } from 'lucide-react';
import { QuoteRequest } from '../types';

interface BikeScrappingShowcaseProps {
  onCalculateQuote: (req: QuoteRequest) => void;
}

export const BikeScrappingShowcase: React.FC<BikeScrappingShowcaseProps> = ({ onCalculateQuote }) => {
  const [selectedBike, setSelectedBike] = useState<string>('Hero Splendor');

  const popularBikes = [
    {
      name: 'Hero Splendor / Passion',
      payout: '₹7,000 - ₹10,500',
      image: 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=800&q=80',
      badge: 'Most Popular 2W',
      desc: 'Top scrap rate for Hero 100cc-125cc motorcycles with complete engine aluminum alloy valuation.'
    },
    {
      name: 'Honda Activa / Dio / Jupiter',
      payout: '₹7,500 - ₹11,000',
      image: 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=800&q=80',
      badge: 'High Metal Value',
      desc: 'Heavy body sheet metal and aluminum engine alloy yield instant cash payout on scooters.'
    },
    {
      name: 'Bajaj Pulsar 150/180/220',
      payout: '₹8,500 - ₹13,500',
      image: 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=800&q=80',
      badge: 'Heavy Alloy Rate',
      desc: 'High scrap copper wiring, twin shock alloy, and disc brake assemblies.'
    },
    {
      name: 'Royal Enfield Bullet 350/500',
      payout: '₹14,000 - ₹24,000',
      image: 'https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=800&q=80',
      badge: 'Max Heavy Metal',
      desc: 'Cast iron engine block, heavy steel frame, and chrome fittings yield top-tier scrap value.'
    }
  ];

  const galleryImages = [
    {
      url: 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=800&q=80',
      title: 'Scrap Motorcycle Recovery & Pickup',
      subtitle: 'Free doorstep pickup across Delhi NCR'
    },
    {
      url: 'https://images.unsplash.com/photo-1588636394502-b06213702a46?auto=format&fit=crop&w=800&q=80',
      title: 'Industrial Hydraulic Metal Recycling Crane',
      subtitle: 'Official MoRTH RVSF Scrap Facility'
    },
    {
      url: 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=800&q=80',
      title: 'Scooter & Bike Engine Dismantling',
      subtitle: 'Eco-friendly metal recovery'
    },
    {
      url: 'https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=800&q=80',
      title: 'Vintage & Old Two-Wheeler Scrapping',
      subtitle: 'Instant RTO De-Registration Certificate'
    }
  ];

  const handleInstantBikeQuote = (bikeName: string) => {
    setSelectedBike(bikeName);
    onCalculateQuote({
      vehicleType: 'bike',
      brand: bikeName.split(' ')[0],
      model: bikeName,
      manufacturingYear: 2009,
      fuelType: 'petrol',
      condition: 'scrapped',
      city: 'Location B-12, Najafgarh, Dwarka (HQ)',
      hasRc: true,
      hasInsurance: false,
      hasBattery: true,
      hasCatalyticConverter: false,
      hasAlloys: true,
      ownerName: '',
      phoneNumber: ''
    });
  };

  return (
    <section className="py-14 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/30 px-3.5 py-1.5 rounded-full text-amber-700 font-extrabold text-xs tracking-wider uppercase mb-3">
            <Bike className="w-4 h-4 text-amber-600" />
            <span>SPECIALIZED 2-WHEELER SCRAPPING</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 uppercase tracking-tight">
            Authorized Bike & Scooter Scrapping
          </h2>
          <p className="mt-2 text-slate-600 text-sm sm:text-base font-medium">
            Have an old 15+ year old motorcycle, rusted scooter, or non-working two-wheeler? Get maximum scrap cash payout, instant doorstep pickup, and official RTO Certificate of Deposit (COD).
          </p>
        </div>

        {/* Popular Bike Scrap Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {popularBikes.map((bike) => (
            <div
              key={bike.name}
              className="bg-slate-50 rounded-xl overflow-hidden border border-slate-200/90 shadow-sm hover:shadow-md hover:border-amber-500 transition-all group flex flex-col justify-between"
            >
              <div>
                {/* Photo Header */}
                <div className="relative h-44 overflow-hidden bg-slate-900">
                  <img
                    src={bike.image}
                    alt={bike.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 opacity-90"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="absolute top-2 right-2 bg-amber-500 text-slate-950 text-[10px] font-black uppercase px-2.5 py-1 rounded shadow-sm font-mono">
                    {bike.badge}
                  </div>
                  <div className="absolute bottom-2 left-2 bg-slate-950/80 backdrop-blur-xs text-white text-xs font-bold px-2.5 py-1 rounded border border-slate-800 flex items-center gap-1.5">
                    <Bike className="w-3.5 h-3.5 text-amber-400" />
                    <span>Scrap Payout: {bike.payout}</span>
                  </div>
                </div>

                {/* Body Content */}
                <div className="p-4">
                  <h3 className="font-extrabold text-base text-slate-900 uppercase tracking-tight">
                    {bike.name}
                  </h3>
                  <p className="text-xs text-slate-500 mt-1.5 leading-relaxed font-medium">
                    {bike.desc}
                  </p>
                </div>
              </div>

              {/* Action */}
              <div className="p-4 pt-0">
                <button
                  onClick={() => handleInstantBikeQuote(bike.name)}
                  className="w-full py-2.5 px-3 bg-slate-900 hover:bg-amber-500 text-white hover:text-slate-950 font-extrabold text-xs uppercase tracking-wider rounded transition-colors flex items-center justify-center gap-1.5 cursor-pointer font-mono"
                >
                  <span>GET INSTANT QUOTE</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Bike Scrapping Facility & Scrap Crane Photo Gallery */}
        <div className="bg-slate-900 rounded-2xl p-6 sm:p-8 text-white border border-slate-800 shadow-xl">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-800">
            <div>
              <h3 className="text-xl font-black uppercase tracking-tight text-white flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-amber-400" />
                <span>Our Bike Scrapping Facility In Action</span>
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">
                Government Registered Facility (B-12, Najafgarh, Dwarka) equipped with hydraulic scrap metal compactors & chassis cutters.
              </p>
            </div>
            <a
              href="tel:+917799579531"
              className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs uppercase px-4 py-2.5 rounded flex items-center gap-2 font-mono whitespace-nowrap"
            >
              <PhoneCall className="w-4 h-4 text-slate-950" />
              <span>CALL FOR BIKE PICKUP (+91 77995 79531)</span>
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {galleryImages.map((img, idx) => (
              <div key={idx} className="relative rounded-lg overflow-hidden group h-48 border border-slate-800">
                <img
                  src={img.url}
                  alt={img.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  loading="lazy"
                  decoding="async"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent flex flex-col justify-end p-3">
                  <span className="text-amber-400 text-[10px] font-bold uppercase tracking-wider font-mono">
                    {img.subtitle}
                  </span>
                  <h4 className="text-xs font-bold text-white uppercase tracking-tight leading-tight mt-0.5">
                    {img.title}
                  </h4>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
