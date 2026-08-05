import React, { useState } from 'react';
import { MapPin, BookOpen, Search, CheckCircle2, FileText, ShieldCheck, ArrowRight, Sparkles, Building2, PhoneCall, ExternalLink } from 'lucide-react';

export const SeoCityAndBlogHub: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'cities' | 'blog'>('cities');
  const [selectedCityId, setSelectedCityId] = useState<string>('delhi');
  const [selectedBlogId, setSelectedBlogId] = useState<string>('blog-1');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Meta Title & Description Reference Data
  const cityPages = [
    {
      id: 'delhi',
      city: 'Delhi (All Zones)',
      title: 'Scrap Bike & Scooty in Delhi | Best Price, Free Pickup',
      description: 'Scrap your old two-wheeler in Delhi with free pickup and instant payment. Fully legal process with scrapping certificate.',
      areas: ['Dwarka', 'Najafgarh', 'South Extension', 'Janakpuri', 'Rohini', 'Connaught Place', 'Lajpat Nagar', 'Vasant Kunj'],
      avgPayout: '₹7,500 - ₹18,500',
      highlights: 'Direct pickup from Najafgarh HQ, 100% spot payment, RTO de-registration'
    },
    {
      id: 'noida',
      city: 'Noida',
      title: 'Scrap Old Bike in Noida | Doorstep Pickup, Instant Quote',
      description: 'Sell your scrap bike or scooty in Noida. Free doorstep pickup, fair pricing, and legal RTO deregistration support.',
      areas: ['Sector 18', 'Sector 62', 'Sector 137', 'Noida Expressway', 'Sector 50', 'Sector 76'],
      avgPayout: '₹7,200 - ₹17,000',
      highlights: 'Same-day doorstep pickup in Noida, instant UPI transfer before loading'
    },
    {
      id: 'greater-noida',
      city: 'Greater Noida',
      title: 'Bike Scrap Service in Greater Noida | Free Pickup',
      description: 'Scrap your old two-wheeler in Greater Noida with doorstep pickup and same-day payment. Fully legal process.',
      areas: ['Pari Chowk', 'Omega 1', 'Alpha 2', 'Knowledge Park', 'Gaur City', 'Techzone'],
      avgPayout: '₹7,000 - ₹16,500',
      highlights: 'Zero towing fee across Greater Noida, instant Certificate of Deposit'
    },
    {
      id: 'gurgaon',
      city: 'Gurgaon (Gurugram)',
      title: 'Scrap Bike & Scooty in Gurgaon | Fast, Free Pickup',
      description: 'Sell your old bike for scrap in Gurgaon. Instant quote, free doorstep pickup, and official scrapping certificate.',
      areas: ['DLF Phase 1-5', 'Sector 14', 'Sector 56', 'Sohna Road', 'Golf Course Road', 'Manesar'],
      avgPayout: '₹7,800 - ₹22,000',
      highlights: 'Fast 2-hour doorstep pickup, heavy metal & Bullet scrap specialists'
    },
    {
      id: 'faridabad',
      city: 'Faridabad',
      title: 'Old Bike Scrap Service in Faridabad | Best Price',
      description: 'Scrap your old scooty or bike in Faridabad with free pickup and instant cash payment. Legal and hassle-free.',
      areas: ['NIT Faridabad', 'Sector 15', 'Sector 21', 'Ballabhgarh', 'Greater Faridabad'],
      avgPayout: '₹7,000 - ₹16,000',
      highlights: 'Instant cash on pickup, chassis number destruction guarantee'
    },
    {
      id: 'ghaziabad',
      city: 'Ghaziabad',
      title: 'Scrap Bike & Scooty in Ghaziabad | Free Doorstep Pickup',
      description: 'Sell your old two-wheeler for scrap in Ghaziabad. Free pickup, fair scrap value, and RTO deregistration support.',
      areas: ['Indirapuram', 'Vaishali', 'Vasundhara', 'Raj Nagar Extension', 'Crossings Republik'],
      avgPayout: '₹7,200 - ₹16,800',
      highlights: 'Free pickup truck dispatch from NCR hub, official RVSF paperwork'
    }
  ];

  // Blog Content Plan — 10 Articles
  const blogPosts = [
    {
      id: 'blog-1',
      title: 'Delhi NCR Vehicle Scrapping Policy 2026 Explained',
      keyword: 'vehicle scrapping policy delhi ncr',
      category: 'Policy & Laws',
      date: 'August 2026',
      summary: 'Explain age limits (15-year petrol ban), why old vehicles are banned, and how the policy affects two-wheeler owners.',
      content: `Under National Green Tribunal (NGT) and Ministry of Road Transport & Highways (MoRTH) mandates, all petrol two-wheelers (motorcycles, scooters, scooties) older than 15 years are strictly prohibited from driving or parking on public roads in Delhi NCR. Driving an overage two-wheeler risks immediate impoundment by traffic police without monetary compensation. Scrapping your vehicle at a Government Authorized Registered Vehicle Scrapping Facility (RVSF) like Parivahan Scrappers guarantees complete legal protection, instant cash/UPI payment, and a digital Certificate of Deposit (COD) that unlocks up to 25% road tax discount on your new two-wheeler purchase.`
    },
    {
      id: 'blog-2',
      title: 'Documents Required to Scrap Your Old Bike in Delhi NCR',
      keyword: 'documents required for bike scrapping',
      category: 'Documentation',
      date: 'August 2026',
      summary: 'Step-by-step list of RC, ID proof, NOC, and what to do if RC is missing.',
      content: `To scrap your old motorcycle or scooter smoothly, keep the following documents ready:
1. Original Registration Certificate (RC) (If lost, a police missing report/FIR copy is acceptable).
2. Copy of Vehicle Owner's Aadhaar Card & PAN Card.
3. Bank Details / Cancelled Cheque / UPI ID for instant spot payout.
4. Self-declaration form confirming no active legal disputes or criminal cases on the vehicle.
Parivahan Scrappers handles all RTO deregistration paperwork and provides you with an official Chassis Cutting Certificate and Certificate of Deposit.`
    },
    {
      id: 'blog-3',
      title: 'How Is Scrap Value Calculated for Old Bikes and Scooties?',
      keyword: 'scrap value calculator bike',
      category: 'Valuation & Pricing',
      date: 'August 2026',
      summary: 'Explain weight, condition, make/model, and current metal rates affecting price.',
      content: `Two-wheeler scrap value is calculated scientifically based on four key factors:
1. Unladen Curb Weight: Standard commuter bikes weigh ~110kg, scooters ~105kg, and heavy bikes like Bullet/Classic weigh ~185kg.
2. Live Scrap Metal Rates: Daily market prices for frame steel (~₹36.50/kg), engine cast aluminum (~₹152/kg), and wiring copper (~₹650/kg).
3. Component Recovery: Intact engines, original alloy wheel rims, and 12V batteries fetch extra cash bonuses.
4. Condition: Running bikes get a 20% premium over non-running or heavily rusted frames.`
    },
    {
      id: 'blog-4',
      title: 'How to Scrap Your Old Bike in Noida: Complete Guide',
      keyword: 'scrap bike noida',
      category: 'City Guides',
      date: 'August 2026',
      summary: 'Noida-specific process, pickup areas, and local pricing factors.',
      content: `If you live in Noida Sector 18, Sector 62, Sector 137, or along the Noida Expressway, scrapping your end-of-life bike is 100% hassle-free. Parivahan Scrappers dispatches a dedicated two-wheeler pickup vehicle straight to your society or home. You receive 100% instant spot payment via UPI or IMPS prior to loading, alongside official RTO de-registration proof.`
    },
    {
      id: 'blog-5',
      title: 'How to Scrap Your Old Bike in Gurgaon: Complete Guide',
      keyword: 'scrap bike gurgaon',
      category: 'City Guides',
      date: 'August 2026',
      summary: 'Gurgaon-specific process, pickup areas, and local pricing factors.',
      content: `Residents of Gurgaon (DLF Phase 1-5, Sector 14, Sector 56, Sohna Road, Manesar) facing strict NGT enforcement against 15+ year old petrol bikes can schedule free doorstep pickup. Our team weighs engine components and frame metal transparently, paying top market rates instantly.`
    },
    {
      id: 'blog-6',
      title: 'How to Scrap Your Old Bike in Ghaziabad: Complete Guide',
      keyword: 'scrap bike ghaziabad',
      category: 'City Guides',
      date: 'August 2026',
      summary: 'Ghaziabad-specific process, pickup areas, and local pricing factors.',
      content: `Serving Indirapuram, Vaishali, Vasundhara, and Raj Nagar Extension, our Ghaziabad doorstep scrap team offers zero towing fees and immediate digital payout. Get your official Certificate of Deposit on the Vahan portal within days.`
    },
    {
      id: 'blog-7',
      title: 'What Happens If You Don\'t Scrap Your Old Vehicle in NCR?',
      keyword: 'old vehicle impounding rules delhi',
      category: 'Legal Warnings',
      date: 'August 2026',
      summary: 'Explain impounding risk, fines, and legal consequences of driving overage vehicles.',
      content: `Driving or parking an overage 15-year-old petrol two-wheeler in Delhi NCR carries severe consequences:
- Immediate impoundment by Delhi Traffic Police or RTO squads directly to scrap yards.
- No scrap payout or compensation provided to the owner once impounded.
- Heavy towing fines and court challans.
- Continued legal liability if an unorganized dealer buys your old bike and misuses it in hit-and-run crime.`
    },
    {
      id: 'blog-8',
      title: 'Can You Scrap an Accident-Damaged or Non-Running Scooty?',
      keyword: 'scrap non running scooty',
      category: 'Vehicle Condition',
      date: 'August 2026',
      summary: 'Reassure owners that damaged/non-running bikes still qualify, explain process.',
      content: `YES! Even if your scooter or motorcycle is non-running, heavily rusted, missing parts, or damaged in an accident, it still holds significant scrap value based on raw steel, aluminum, and copper metal weight. Parivahan Scrappers provides FREE doorstep towing so you don't spend a single rupee on transport.`
    },
    {
      id: 'blog-9',
      title: 'RC Cancellation After Scrapping: What You Need to Know',
      keyword: 'RC cancellation after scrapping',
      category: 'RTO Process',
      date: 'August 2026',
      summary: 'Explain Parivahan portal check, deregistration certificate, timelines.',
      content: `When your two-wheeler is scrapped at our RVSF facility, the chassis number is cut under camera supervision and submitted to the Parivahan Vahan database. The RTO marks your vehicle as 'Scrapped & Cancelled', issuing an official Certificate of Vehicle Scrapping that permanently frees you from all future road liabilities.`
    },
    {
      id: 'blog-10',
      title: 'Government Incentives for Scrapping Old Two-Wheelers',
      keyword: 'scrap incentive old vehicle india',
      category: 'Government Perks',
      date: 'August 2026',
      summary: 'Cover road tax rebate schemes and any state-specific benefits.',
      content: `Scrapping your old bike or scooter earns you a digital Certificate of Deposit (COD). Presenting this COD while buying a new two-wheeler unlocks:
1. Up to 25% concession on road tax for your new vehicle.
2. Complete waiver of new vehicle RTO registration fee.
3. Special trade-in discounts offered by major manufacturers like Hero, Honda, TVS, and Bajaj.`
    }
  ];

  const selectedCity = cityPages.find(c => c.id === selectedCityId) || cityPages[0];
  const selectedBlog = blogPosts.find(b => b.id === selectedBlogId) || blogPosts[0];

  const filteredBlogs = blogPosts.filter(b => 
    b.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    b.keyword.toLowerCase().includes(searchQuery.toLowerCase()) ||
    b.summary.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <section id="locations-blog" className="py-16 bg-slate-900 text-white border-b border-slate-800 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/30 px-3.5 py-1.5 rounded-full text-emerald-400 font-extrabold text-xs tracking-wider uppercase mb-3">
            <Sparkles className="w-4 h-4 text-emerald-400" />
            <span>DELHI NCR COVERAGE &amp; KNOWLEDGE HUB</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-black uppercase tracking-tight text-white font-heading">
            City Locations &amp; <span className="text-emerald-400">Scrappage Knowledge Base</span>
          </h2>
          <p className="mt-2 text-slate-300 text-sm sm:text-base font-medium">
            Authorized 2-wheeler scrapping services, doorstep pickup zones, and official RTO guidance across Delhi, Noida, Gurgaon, Ghaziabad &amp; NCR.
          </p>

          {/* Switcher Navigation Tabs */}
          <div className="flex items-center justify-center gap-2 mt-6 p-1.5 bg-slate-950 rounded-2xl border border-slate-800 max-w-md mx-auto">
            <button
              onClick={() => setActiveTab('cities')}
              className={`flex-1 py-2.5 px-4 rounded-xl text-xs font-extrabold uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer ${
                activeTab === 'cities'
                  ? 'bg-emerald-600 text-white shadow-lg'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <MapPin className="w-4 h-4" />
              <span>NCR City Hubs ({cityPages.length})</span>
            </button>

            <button
              onClick={() => setActiveTab('blog')}
              className={`flex-1 py-2.5 px-4 rounded-xl text-xs font-extrabold uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer ${
                activeTab === 'blog'
                  ? 'bg-emerald-600 text-white shadow-lg'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              <span>Guides &amp; Blog ({blogPosts.length})</span>
            </button>
          </div>
        </div>

        {/* TAB 1: NCR CITY LOCATIONS */}
        {activeTab === 'cities' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left City Selector List */}
            <div className="lg:col-span-4 space-y-2.5">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 px-1 mb-2 font-mono">
                Select Your NCR Pickup Zone:
              </h3>
              {cityPages.map((c) => (
                <button
                  key={c.id}
                  onClick={() => setSelectedCityId(c.id)}
                  className={`w-full text-left p-4 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${
                    selectedCityId === c.id
                      ? 'bg-emerald-950/80 border-emerald-500/80 text-white shadow-lg shadow-emerald-950/30'
                      : 'bg-slate-950/60 border-slate-800 text-slate-300 hover:bg-slate-800/80 hover:text-white'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-9 h-9 rounded-xl flex items-center justify-center font-bold text-xs ${
                      selectedCityId === c.id ? 'bg-emerald-600 text-white' : 'bg-slate-800 text-slate-400'
                    }`}>
                      <MapPin className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="font-extrabold text-sm uppercase tracking-wide font-heading">{c.city}</h4>
                      <p className="text-[11px] text-slate-400 font-mono">Est. Payout: {c.avgPayout}</p>
                    </div>
                  </div>
                  <ArrowRight className={`w-4 h-4 ${selectedCityId === c.id ? 'text-emerald-400' : 'text-slate-600'}`} />
                </button>
              ))}
            </div>

            {/* Right Active City Detail Card */}
            <div className="lg:col-span-8 bg-slate-950 rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-2xl space-y-6">
              <div className="border-b border-slate-800 pb-5">
                <div className="flex items-center gap-2 mb-2">
                  <span className="px-3 py-1 rounded-full text-[10px] font-mono font-bold uppercase bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                    SEO AUTHORIZED LANDING PAGE
                  </span>
                  <span className="text-xs text-slate-400 font-mono">Area Code: {selectedCity.id.toUpperCase()}</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-black text-white uppercase tracking-tight font-heading">
                  {selectedCity.title}
                </h3>
                <p className="text-slate-300 text-sm mt-2 leading-relaxed font-medium">
                  {selectedCity.description}
                </p>
              </div>

              {/* Highlights & Pickup Info */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-slate-900 p-4 rounded-2xl border border-slate-800 space-y-1">
                  <span className="text-[10px] font-mono font-bold uppercase text-emerald-400 tracking-wider">
                    ESTIMATED SPOT PAYOUT
                  </span>
                  <p className="text-xl font-black text-white font-mono">{selectedCity.avgPayout}</p>
                  <p className="text-xs text-slate-400 font-medium">100% Instant UPI / Cash before loading</p>
                </div>

                <div className="bg-slate-900 p-4 rounded-2xl border border-slate-800 space-y-1">
                  <span className="text-[10px] font-mono font-bold uppercase text-emerald-400 tracking-wider">
                    FREE DOORSTEP TOWING
                  </span>
                  <p className="text-sm font-bold text-white">₹0 Towing Charge Guaranteed</p>
                  <p className="text-xs text-slate-400 font-medium">{selectedCity.highlights}</p>
                </div>
              </div>

              {/* Popular Neighborhoods Covered */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2.5 font-mono">
                  Popular Doorstep Pickup Sectors &amp; Areas in {selectedCity.city}:
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedCity.areas.map((area) => (
                    <span
                      key={area}
                      className="px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-xs font-medium text-slate-300 flex items-center gap-1.5"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                      <span>{area}</span>
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-2">
                <a
                  href="#hero-quote-form"
                  className="w-full py-3.5 px-6 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-lg shadow-emerald-600/20 cursor-pointer font-sans"
                >
                  <PhoneCall className="w-4 h-4 text-white" />
                  <span>GET FREE SCRAP QUOTE FOR {selectedCity.city.toUpperCase()}</span>
                </a>
              </div>
            </div>

          </div>
        )}

        {/* TAB 2: BLOG & KNOWLEDGE BASE */}
        {activeTab === 'blog' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Search & Article Selector List */}
            <div className="lg:col-span-5 space-y-4">
              
              {/* Search Bar */}
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search articles, NGT rules, RC guide..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-2xl bg-slate-950 border border-slate-800 text-xs text-white focus:border-emerald-500 focus:outline-none placeholder:text-slate-500 font-medium"
                />
              </div>

              {/* Article List */}
              <div className="space-y-2.5 max-h-[500px] overflow-y-auto pr-1">
                {filteredBlogs.map((b) => (
                  <button
                    key={b.id}
                    onClick={() => setSelectedBlogId(b.id)}
                    className={`w-full text-left p-4 rounded-2xl border transition-all cursor-pointer space-y-1.5 ${
                      selectedBlogId === b.id
                        ? 'bg-emerald-950/80 border-emerald-500/80 text-white shadow-lg'
                        : 'bg-slate-950/60 border-slate-800 text-slate-300 hover:bg-slate-800/80'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-mono font-bold uppercase text-emerald-400 px-2 py-0.5 rounded bg-emerald-950 border border-emerald-800">
                        {b.category}
                      </span>
                      <span className="text-[10px] font-mono text-slate-400">{b.date}</span>
                    </div>

                    <h4 className="font-extrabold text-xs uppercase tracking-tight text-white font-heading leading-snug">
                      {b.title}
                    </h4>

                    <p className="text-[11px] text-slate-400 font-medium line-clamp-2 leading-relaxed">
                      {b.summary}
                    </p>
                  </button>
                ))}
              </div>
            </div>

            {/* Article Detail View */}
            <div className="lg:col-span-7 bg-slate-950 rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-2xl space-y-5">
              <div className="border-b border-slate-800 pb-4 space-y-2">
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 rounded-full text-[10px] font-mono font-bold uppercase bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                    {selectedBlog.category}
                  </span>
                  <span className="text-xs text-slate-400 font-mono">Target Keyword: {selectedBlog.keyword}</span>
                </div>

                <h3 className="text-xl sm:text-2xl font-black text-white uppercase tracking-tight font-heading leading-tight">
                  {selectedBlog.title}
                </h3>
              </div>

              {/* Article Content */}
              <div className="text-slate-300 text-xs sm:text-sm leading-relaxed font-medium space-y-4 whitespace-pre-line">
                {selectedBlog.content}
              </div>

              {/* Key Takeaways Box */}
              <div className="bg-slate-900 p-4 rounded-2xl border border-slate-800 space-y-2">
                <h4 className="font-extrabold text-xs uppercase tracking-wider text-emerald-400 flex items-center gap-1.5 font-heading">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span>RVSF Official Takeaway</span>
                </h4>
                <p className="text-xs text-slate-300 leading-relaxed font-medium">
                  Scrapping your old motorcycle or scooter through Parivahan Scrappers protects you from all future legal liabilities while guaranteeing maximum fair market metal valuation and instant doorstep payout across Delhi NCR.
                </p>
              </div>

              <div className="pt-2">
                <a
                  href="#hero-quote-form"
                  className="w-full py-3.5 px-6 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-lg shadow-emerald-600/20 cursor-pointer font-sans"
                >
                  <span>SCRAP YOUR BIKE NOW &amp; GET INSTANT PAYOUT</span>
                  <ArrowRight className="w-4 h-4 text-white" />
                </a>
              </div>
            </div>

          </div>
        )}

      </div>
    </section>
  );
};
