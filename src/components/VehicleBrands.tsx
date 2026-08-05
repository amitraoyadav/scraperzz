import React from 'react';
import { Bike } from 'lucide-react';

interface VehicleBrandsProps {
  onSelectBrand: (brandName: string) => void;
}

export const VehicleBrands: React.FC<VehicleBrandsProps> = ({ onSelectBrand }) => {
  const brandBadges = [
    { name: 'Hero MotoCorp', count: '5,200+ Scrapped', model: 'Splendor, HF Deluxe, Passion' },
    { name: 'Honda 2-Wheelers', count: '4,800+ Scrapped', model: 'Activa, Shine, Dio, Unicorn' },
    { name: 'TVS Motor', count: '3,100+ Scrapped', model: 'Jupiter, Apache, XL100, Scooty' },
    { name: 'Bajaj Auto', count: '3,600+ Scrapped', model: 'Pulsar, Discover, Platina, Chetak' },
    { name: 'Royal Enfield', count: '1,400+ Scrapped', model: 'Bullet 350, Classic 350, Thunderbird' },
    { name: 'Suzuki 2W', count: '1,200+ Scrapped', model: 'Access 125, Gixxer, Burgman' },
    { name: 'Yamaha', count: '1,100+ Scrapped', model: 'FZ, R15, RayZR, Fascino' },
    { name: 'Mahindra 2W', count: '650+ Scrapped', model: 'Gusto, Centuro, Rodeo' },
    { name: 'LML / Kinetic', count: '890+ Scrapped', model: 'Select, Freedom, Luna' },
    { name: 'Piaggio / Vespa', count: '520+ Scrapped', model: 'Vespa, LX 125, Aprilia' },
    { name: 'KTM / Husqvarna', count: '340+ Scrapped', model: 'Duke 200, RC 390' },
    { name: 'Electric 2W', count: '450+ Scrapped', model: 'Hero Electric, Okinawa, Yo Bykes' }
  ];

  return (
    <section className="py-12 bg-white border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-2xl mx-auto mb-8">
          <div className="flex items-center justify-center gap-2 mb-1">
            <div className="h-px w-8 bg-emerald-500"></div>
            <span className="text-xs font-bold tracking-[0.2em] text-emerald-600 uppercase">
              ALL TWO-WHEELER BRANDS WELCOME
            </span>
          </div>
          <h3 className="text-2xl font-black text-slate-900 uppercase tracking-tight font-heading">
            Top Bike & Scooter Brands Scrapped
          </h3>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
          {brandBadges.map((b) => (
            <button
              key={b.name}
              onClick={() => onSelectBrand(b.name)}
              className="bg-slate-50 hover:bg-emerald-950 rounded-2xl p-3.5 border border-slate-200 hover:border-emerald-800 text-center transition-all duration-200 group flex flex-col items-center justify-center cursor-pointer shadow-2xs"
            >
              <div className="w-9 h-9 rounded-xl bg-white text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white flex items-center justify-center transition-colors mb-2 border border-slate-200 group-hover:border-emerald-500 shadow-2xs">
                <Bike className="w-4 h-4" />
              </div>
              <span className="font-extrabold text-xs uppercase tracking-wider text-slate-900 group-hover:text-white transition-colors">
                {b.name}
              </span>
              <span className="text-[10px] text-emerald-700 font-bold group-hover:text-emerald-400 transition-colors mt-0.5">
                {b.count}
              </span>
            </button>
          ))}
        </div>

      </div>
    </section>
  );
};
