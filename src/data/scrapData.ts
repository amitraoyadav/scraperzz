import { FaqItem, MetalRate, Review } from '../types';

export const VEHICLE_BRANDS = {
  bike: [
    { name: 'Hero MotoCorp / Hero Honda', models: ['Splendor / Splendor Plus', 'HF Deluxe', 'Passion Pro / Plus', 'Karizma / Karizma ZMR', 'CBZ / Extreme', 'Glamour', 'Pleasure / Maestro'] },
    { name: 'Honda 2-Wheelers', models: ['Activa (3G/4G/5G/6G/125)', 'CB Shine / SP 125', 'CB Unicorn 150/160', 'Dio', 'Stunner', 'Dream Yuga', 'Aviator'] },
    { name: 'TVS Motor', models: ['Jupiter 110/125', 'Apache RTR 160/180/200', 'Scooty Pep+ / Zest', 'XL 100 Heavy Duty', 'Star City Plus', 'Victor', 'Ntorq 125'] },
    { name: 'Bajaj Auto', models: ['Pulsar 150/180/220', 'Discover 100/125/135', 'Platina', 'Avenger 150/220', 'CT 100', 'Classic Chetak Scooter'] },
    { name: 'Royal Enfield', models: ['Bullet 350 / 500', 'Classic 350 / 500', 'Thunderbird 350/500', 'Electra', 'Standard 350'] },
    { name: 'Yamaha', models: ['FZ / FZ-S / FZ-25', 'R15 V1/V2/V3', 'RayZR / Fascino', 'Enticer', 'Crux / Libero', 'RX 100 / RX 135'] },
    { name: 'Suzuki 2-Wheelers', models: ['Access 125', 'Gixxer 155/250', 'Burgman Street', 'Slingshot', 'Zeus'] },
    { name: 'Mahindra 2W & LML', models: ['Gusto', 'Centuro', 'Rodeo', 'LML Select / Freedom', 'Kinetic Honda / Luna'] },
    { name: 'Vespa / Piaggio & KTM', models: ['Vespa LX 125', 'Aprilia SR 150', 'KTM Duke 200/390', 'KTM RC 200'] },
    { name: 'Electric 2-Wheelers', models: ['Hero Electric', 'Okinawa', 'Yo Bykes', 'Ather / Ola', 'Pure EV'] },
    { name: 'Other Bike / Scooter', models: ['Custom Vintage / Moped / Scooter'] }
  ]
};

export const POPULAR_CITIES = [
  'Location B-12, Najafgarh, Dwarka (HQ)',
  'Dwarka & West Delhi',
  'Najafgarh & South West Delhi',
  'Delhi NCR (All Zones)',
  'Gurugram (Gurgaon)',
  'Noida & Greater Noida',
  'Ghaziabad & Indirapuram',
  'Faridabad & Manesar'
];

export const LIVE_SCRAP_RATES: MetalRate[] = [
  { item: 'Bike Frame Steel Scrap', unit: '₹ / kg', rateINR: 36.50, trend: 'up', change: '+₹1.50 today' },
  { item: 'Cast Aluminum Engine Cylinder Block', unit: '₹ / kg', rateINR: 152.00, trend: 'up', change: '+₹4.00 this week' },
  { item: '2-Wheeler Alloy Wheel Rims', unit: '₹ / kg', rateINR: 145.00, trend: 'up', change: '+₹2.50 today' },
  { item: 'Bike Wiring Harness Copper', unit: '₹ / kg', rateINR: 650.00, trend: 'up', change: '+₹15.00 today' },
  { item: '12V Bike Lead Battery', unit: '₹ / piece', rateINR: 550.00, trend: 'stable', change: 'Std 2W Battery' },
  { item: 'Original Silencer / Exhaust Pipe', unit: '₹ / piece', rateINR: 950.00, trend: 'up', change: 'Chrome/Steel Scrap' },
  { item: 'Bike/Scooter Tire Rubber', unit: '₹ / tire', rateINR: 80.00, trend: 'stable', change: 'Recyclable Rubber' }
];

export const TESTIMONIALS: Review[] = [
  {
    id: 'rev-1',
    name: 'Rajesh Sharma',
    location: 'Noida Sector 62',
    vehicle: 'Hero Honda Splendor (2007 Petrol)',
    rating: 5,
    date: '2 Days ago',
    comment: 'Scrapped my 16-year old Splendor with Parivahan Scrappers. Got ₹8,500 instant UPI payment right outside my house before they loaded the bike on the pickup truck. They gave me the official RTO Scrapping Assurance Letter within 2 days!',
    payoutAmount: '₹8,500 Paid',
    verified: true
  },
  {
    id: 'rev-2',
    name: 'Vikas Malhotra',
    location: 'Gurugram Sector 54',
    vehicle: 'Honda Activa 3G (2008)',
    rating: 5,
    date: '1 Week ago',
    comment: 'Due to NGT 15-year petrol rule, my old Activa was sitting idle in my building parking. Parivahan Scrappers sent a doorstep team free of charge. Smooth paperwork, transparent weight valuation, and got ₹7,800 instant cash.',
    payoutAmount: '₹7,800 Paid',
    verified: true
  },
  {
    id: 'rev-3',
    name: 'Amitabh Sen',
    location: 'South Extension, Delhi',
    vehicle: 'Royal Enfield Bullet 350 (2006)',
    rating: 5,
    date: '2 Weeks ago',
    comment: 'Extremely professional team! Scrapped my old Bullet 350. They weighed the heavy steel and engine components fairly and paid ₹16,500 on the spot via PhonePe. Got the chassis cutting proof video immediately.',
    payoutAmount: '₹16,500 Paid',
    verified: true
  },
  {
    id: 'rev-4',
    name: 'Pooja Verma',
    location: 'Indirapuram, Ghaziabad',
    vehicle: 'TVS Jupiter (2009)',
    rating: 5,
    date: '3 Weeks ago',
    comment: 'Scrapped an old rusted scooter taking space in my balcony. Quick quotation on WhatsApp, pickup within 2 hours from Najafgarh HQ, paid ₹7,200 instant Google Pay. Highly recommend Parivahan Scrappers for 2-wheeler scrapping.',
    payoutAmount: '₹7,200 Paid',
    verified: true
  }
];

export const FAQS: FaqItem[] = [
  {
    category: 'policy',
    question: 'Why scrap my old bike or scooty with Parivahan Scrappers instead of a local scrap yard?',
    answer: 'Unorganized junk dealers do not provide legal RTO de-registration certificates or chassis destruction proof. If an old 2-wheeler sold to a local kabadiwala is misused in illegal activities, crime, or hit-and-run incidents, the registered owner remains legally liable under Indian law! Scrapping with Parivahan Scrappers (Government Authorized RVSF Partner) guarantees complete legal immunity, official RTO de-registration on the Parivahan portal, and an official Certificate of Deposit (COD).'
  },
  {
    category: 'towing',
    question: 'How does the 30-minute doorstep pickup and get paid at home service work?',
    answer: 'Once you submit your bike or scooty details on our calculator or WhatsApp helpline (+91 77995 79531), our pickup team dispatches from our Najafgarh, Dwarka HQ. Within 30 to 60 minutes anywhere in Delhi NCR, we inspect the 2-wheeler, transfer 100% spot payment via UPI / IMPS / cash right at your home, and load the bike onto our free towing vehicle.'
  },
  {
    category: 'policy',
    question: 'Can I scrap a bike or scooty in ANY condition? What if it is non-running or damaged?',
    answer: 'YES! We buy 2-wheelers in ANY CONDITION - NO QUESTIONS ASKED! Whether your motorcycle or scooter is non-running, heavily rusted, flooded, accident-damaged, or missing parts, we evaluate raw metal weight (steel, aluminum engine, copper wiring) and pay top scrap value on the spot with free towing.'
  },
  {
    category: 'policy',
    question: 'What is the NGT 15-Year Petrol Rule for 2-wheelers in Delhi NCR?',
    answer: 'Under National Green Tribunal (NGT) and MoRTH directives, all petrol 2-wheelers (motorcycles, scooters, scooties) older than 15 years are illegal to ply or park on public roads in Delhi, Noida, Gurgaon, Ghaziabad, and Faridabad. Traffic police squads impound overage vehicles directly to scrap yards without monetary compensation to the owner. Scrapping early ensures you get maximum cash payout.'
  },
  {
    category: 'documents',
    question: 'What documents are required to scrap an old bike or scooter in Delhi NCR?',
    answer: 'You need: 1. Original Registration Certificate (RC) (or police report/FIR if lost). 2. Self-attested copy of Vehicle Owner\'s Aadhaar Card & PAN Card. 3. Bank Account details or UPI ID for instant spot payout. 4. Signed self-declaration form confirming no active legal disputes.'
  },
  {
    category: 'documents',
    question: 'Can I scrap my old bike if the RC (Registration Certificate) is lost?',
    answer: 'Yes! If your original RC is lost or misplaced, you can still scrap your 2-wheeler legally by providing a copy of an online police lost report (FIR), along with your Aadhaar Card, PAN Card, and owner self-declaration form.'
  },
  {
    category: 'payment',
    question: 'How is scrap value calculated for bikes like Hero Splendor, Honda Activa, Pulsar, Bullet?',
    answer: 'Scrap valuation is calculated transparently based on: 1. Unladen curb weight (standard bikes ~110kg, scooters ~105kg, Royal Enfield Bullet ~185kg). 2. Live scrap metal market rates (steel frame, cast aluminum cylinder block, copper wiring). 3. Condition of reusable parts (intact engine, alloy wheels, battery). You get an instant guaranteed quote with zero hidden charges.'
  },
  {
    category: 'payment',
    question: 'When and how do I receive payment for my scrap bike?',
    answer: 'Payment is 100% INSTANT before your bike or scooty is loaded onto our towing truck. You receive immediate transfer via UPI (Google Pay, PhonePe, Paytm), IMPS bank transfer, or cash directly at your doorstep.'
  },
  {
    category: 'policy',
    question: 'How long does RTO de-registration take after scrapping?',
    answer: 'Once your 2-wheeler arrives at our scrapping facility, the chassis plate is cut under video supervision and updated on the Parivahan Vahan portal. You receive an official RVSF Scrapping Certificate within 3-7 working days confirming full legal cancellation.'
  },
  {
    category: 'policy',
    question: 'What is a Certificate of Deposit (COD) and how does it save tax on my new vehicle?',
    answer: 'The Certificate of Deposit (COD) is an official digital document issued on the Parivahan portal upon scrapping. Presenting this COD while buying a new two-wheeler unlocks up to 25% discount on state road tax, full waiver of RTO registration fee, and special manufacturer trade-in bonuses!'
  }
];
