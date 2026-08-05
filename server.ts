import express from 'express';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';
import { createServer as createViteServer } from 'vite';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Data directory for persistent Excel CSV storage
const DATA_DIR = path.join(process.cwd(), 'data');
const CSV_FILE_PATH = path.join(DATA_DIR, 'bike_scrap_leads.csv');

if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

// Interface for Lead
interface LeadRecord {
  id: string;
  createdAt: string;
  customerName: string;
  phoneNumber: string;
  city: string;
  address: string;
  vehicleType: string;
  brand: string;
  model: string;
  year: number | string;
  regNumber: string;
  condition: string;
  offeredPrice: number;
  status: string;
  source: string;
  codCertificateNumber?: string;
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // In-memory store for 2-wheeler scrap bookings & leads
  const bookingsStore: Record<string, any> = {
    'ASI-2026-9842': {
      id: 'ASI-2026-9842',
      createdAt: '2026-08-02 10:30 AM',
      customerName: 'Rajesh Sharma',
      phoneNumber: '9818812345',
      city: 'Noida Sector 62',
      address: 'Plot B-14, Sector 62, Noida, UP',
      vehicleDetails: {
        type: 'bike',
        brand: 'Hero Honda',
        model: 'Splendor Plus',
        year: 2007,
        regNumber: 'UP-16-AX-4821'
      },
      offeredPrice: 8500,
      pickupDate: '2026-08-04',
      pickupTimeSlot: '11:00 AM - 01:00 PM',
      status: 'PAYMENT_COMPLETED',
      chassisCutProofUrl: 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=600&q=80',
      codCertificateNumber: 'COD-RVSF-ND-2026-88412'
    }
  };

  // List of leads saved to backend
  let leadsStore: LeadRecord[] = [
    {
      id: 'LEAD-9842',
      createdAt: '2026-08-02 10:30 AM',
      customerName: 'Rajesh Sharma',
      phoneNumber: '9818812345',
      city: 'Noida Sector 62',
      address: 'Plot B-14, Sector 62, Noida, UP',
      vehicleType: 'Motorcycle',
      brand: 'Hero Honda',
      model: 'Splendor Plus',
      year: 2007,
      regNumber: 'UP-16-AX-4821',
      condition: 'running',
      offeredPrice: 8500,
      status: 'Pickup Completed & Cash Paid',
      source: 'Booking Form',
      codCertificateNumber: 'COD-RVSF-ND-2026-88412'
    },
    {
      id: 'LEAD-7319',
      createdAt: '2026-08-04 02:15 PM',
      customerName: 'Amit Yadav',
      phoneNumber: '9876543210',
      city: 'Najafgarh, Dwarka (HQ)',
      address: 'Near Metro Pillar 84, Najafgarh, Delhi',
      vehicleType: 'Scooter',
      brand: 'Honda',
      model: 'Activa 3G',
      year: 2011,
      regNumber: 'DL-9S-BY-3301',
      condition: 'non_running',
      offeredPrice: 9200,
      status: 'Scheduled For Pickup',
      source: 'Valuation Calculator',
      codCertificateNumber: 'COD-RVSF-ND-2026-73190'
    },
    {
      id: 'LEAD-6120',
      createdAt: '2026-08-05 09:45 AM',
      customerName: 'Vikas Verma',
      phoneNumber: '9711223344',
      city: 'Gurugram Sector 14',
      address: 'DLF Phase 2, MG Road, Gurgaon',
      vehicleType: 'Motorcycle',
      brand: 'Bajaj',
      model: 'Pulsar 150',
      year: 2009,
      regNumber: 'HR-26-BQ-1189',
      condition: 'heavily_rusted',
      offeredPrice: 11500,
      status: 'Quote Generated',
      source: 'Hero Form',
      codCertificateNumber: 'Pending Pickup'
    }
  ];

  // Utility to sync leads to CSV on disk
  const syncLeadsToCsv = () => {
    try {
      const headers = [
        'Lead ID',
        'Date & Time',
        'Customer Name',
        'Mobile Number',
        'City / Pickup Area',
        'Full Address',
        'Vehicle Category',
        'Vehicle Brand',
        'Vehicle Model',
        'Mfg Year',
        'Registration Number',
        'Vehicle Condition',
        'Offered Scrap Price (INR)',
        'Status',
        'Source',
        'Certificate of Deposit No'
      ];

      const rows = leadsStore.map(l => [
        l.id,
        l.createdAt,
        l.customerName,
        `'${l.phoneNumber}`, // Prefix single quote to keep numbers intact in Excel
        l.city,
        l.address || 'Doorstep Pickup Pending',
        l.vehicleType,
        l.brand,
        l.model,
        l.year,
        l.regNumber || 'Not Provided',
        l.condition,
        l.offeredPrice,
        l.status,
        l.source,
        l.codCertificateNumber || 'N/A'
      ]);

      const escapeCsvField = (field: any) => {
        const str = String(field ?? '');
        if (str.includes(',') || str.includes('"') || str.includes('\n')) {
          return `"${str.replace(/"/g, '""')}"`;
        }
        return str;
      };

      const csvContent = '\uFEFF' + [
        headers.map(escapeCsvField).join(','),
        ...rows.map(r => r.map(escapeCsvField).join(','))
      ].join('\n');

      fs.writeFileSync(CSV_FILE_PATH, csvContent, 'utf-8');
    } catch (e) {
      console.error('Failed to sync leads to CSV file:', e);
    }
  };

  // Sync initial sample data to CSV on startup
  syncLeadsToCsv();

  // API Routes
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', service: 'Auto Scrap Industries API', timestamp: new Date().toISOString() });
  });

  // Calculate 2-wheeler scrap valuation quote
  app.post('/api/quote', async (req, res) => {
    try {
      const {
        vehicleType = 'bike',
        brand = 'Hero MotoCorp',
        model = 'Splendor',
        manufacturingYear = 2008,
        fuelType = 'petrol',
        condition = 'running',
        city = 'Location B-12, Najafgarh, Dwarka (HQ)',
        hasRc = true,
        hasBattery = true,
        hasAlloys = true,
        ownerName = 'Valued Customer',
        phoneNumber = ''
      } = req.body;

      // Calculate baseline valuation formula for 2-wheelers
      const currentYear = new Date().getFullYear();
      const age = Math.max(1, currentYear - Number(manufacturingYear));

      let baseWeightKg = 110;
      if (model.toLowerCase().includes('bullet') || model.toLowerCase().includes('classic') || model.toLowerCase().includes('thunderbird') || model.toLowerCase().includes('cruiser')) {
        baseWeightKg = 180;
      } else if (model.toLowerCase().includes('pep') || model.toLowerCase().includes('scooty') || model.toLowerCase().includes('moped')) {
        baseWeightKg = 85;
      } else if (model.toLowerCase().includes('activa') || model.toLowerCase().includes('jupiter') || model.toLowerCase().includes('access')) {
        baseWeightKg = 108;
      } else if (model.toLowerCase().includes('pulsar') || model.toLowerCase().includes('apache') || model.toLowerCase().includes('fz')) {
        baseWeightKg = 145;
      }

      const metalRatePerKg = 36.5;
      let baseValue = baseWeightKg * metalRatePerKg;

      // Adjustments based on condition
      if (condition === 'running') baseValue *= 1.20;
      else if (condition === 'accidental') baseValue *= 0.85;
      else if (condition === 'heavily_rusted') baseValue *= 0.75;
      else if (condition === 'stripped_parts') baseValue *= 0.60;

      let engineBonus = 3500;
      if (condition === 'stripped_parts') engineBonus = 0;

      let batteryBonus = hasBattery ? 550 : 0;
      let alloysBonus = hasAlloys ? 1200 : 0;

      let totalEst = Math.round(baseValue + engineBonus + batteryBonus + alloysBonus);
      const minPrice = Math.round(totalEst * 0.93);
      const maxPrice = Math.round(totalEst * 1.07);

      // Check NGT Law status for 2-wheelers (15 Year Petrol Rule)
      let ndtStatus: any = 'Scrap Eligible (End of Life)';
      if (age >= 15) {
        ndtStatus = 'Scrap Mandatory (Over 15 Yrs Petrol/2-Wheeler)';
      }

      const valId = `VAL-${Date.now().toString().slice(-6)}`;

      let aiInsights = '';
      if (process.env.GEMINI_API_KEY) {
        try {
          const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
          const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: `You are an expert 2-wheeler evaluator at Auto Scrap Industries (Government Approved Scrapping Facility in Najafgarh / Dwarka / Delhi NCR). 
Provide a 2-sentence expert appraisal note for a ${manufacturingYear} ${brand} ${model} (2-wheeler, condition: ${condition}, city: ${city}). 
Mention scrap frame metal weight value, engine aluminum block recovery, and Certificate of Deposit (COD) benefits. Keep it professional, reassuring, and concise.`
          });
          aiInsights = response.text || '';
        } catch (e) {
          console.warn('Gemini API call skipped or rate limited in quote endpoint:', e);
        }
      }

      // Record lead in backend memory & Excel CSV
      const newLead: LeadRecord = {
        id: `LEAD-${Math.floor(1000 + Math.random() * 9000)}`,
        createdAt: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }),
        customerName: ownerName || 'Valued Client',
        phoneNumber: phoneNumber || 'N/A',
        city: city || 'Najafgarh, Dwarka',
        address: 'Quote Submitted Online',
        vehicleType: vehicleType === 'scooter' ? 'Scooter / Scooty' : 'Motorcycle / Bike',
        brand,
        model,
        year: manufacturingYear,
        regNumber: 'Not Provided',
        condition,
        offeredPrice: maxPrice,
        status: 'Quote Generated',
        source: 'Valuation Calculator Form',
        codCertificateNumber: 'Pending Booking'
      };

      // Unshift so latest comes first
      leadsStore.unshift(newLead);
      syncLeadsToCsv();

      res.json({
        success: true,
        valuation: {
          valuationId: valId,
          estimatedMinPrice: minPrice,
          estimatedMaxPrice: maxPrice,
          estimatedWeightKg: baseWeightKg,
          recommendedCategory: age >= 15 ? 'Mandatory NGT 15-Year 2-Wheeler Scrappage' : 'Government Authorized Eco Scrapping',
          ndtStatus,
          codTaxDiscountEligible: true,
          breakdown: {
            baseMetalValue: Math.round(baseValue),
            enginePartsBonus: engineBonus,
            batteryBonus,
            catalyticBonus: 0,
            tyreAlloysBonus: alloysBonus,
            towingDeduction: 0 // Free Towing Guaranteed
          },
          aiInsights: aiInsights || `Your ${brand} ${model} qualifies for priority doorstep pickup in ${city}. Scrapping with Auto Scrap Industries entitles you to an official Certificate of Deposit for road tax concessions on your next vehicle purchase.`
        }
      });
    } catch (err: any) {
      res.status(500).json({ success: false, error: err.message });
    }
  });

  // Get all leads (JSON) for admin dashboard
  app.get('/api/leads', (req, res) => {
    res.json({
      success: true,
      count: leadsStore.length,
      leads: leadsStore
    });
  });

  // Post new lead manually or from external form
  app.post('/api/leads', (req, res) => {
    try {
      const {
        customerName,
        phoneNumber,
        city = 'Delhi NCR',
        address = '',
        vehicleType = 'Bike',
        brand = 'Hero',
        model = 'Splendor',
        year = 2008,
        regNumber = '',
        condition = 'used',
        offeredPrice = 8500
      } = req.body;

      const newLead: LeadRecord = {
        id: `LEAD-${Math.floor(1000 + Math.random() * 9000)}`,
        createdAt: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }),
        customerName: customerName || 'Direct Contact',
        phoneNumber,
        city,
        address,
        vehicleType,
        brand,
        model,
        year,
        regNumber,
        condition,
        offeredPrice,
        status: 'New Lead Recorded',
        source: 'Manual / Direct Submission',
        codCertificateNumber: 'Pending'
      };

      leadsStore.unshift(newLead);
      syncLeadsToCsv();

      res.json({ success: true, lead: newLead, message: 'Lead added to backend & CSV Excel sheet!' });
    } catch (err: any) {
      res.status(500).json({ success: false, error: err.message });
    }
  });

  // Export Excel CSV download endpoint
  app.get('/api/leads/export-csv', (req, res) => {
    try {
      syncLeadsToCsv();
      if (!fs.existsSync(CSV_FILE_PATH)) {
        return res.status(404).send('No lead data file generated yet.');
      }

      res.setHeader('Content-Type', 'text/csv; charset=utf-8');
      res.setHeader('Content-Disposition', 'attachment; filename="Auto_Scrap_Industries_Bike_Leads.csv"');
      
      const fileStream = fs.createReadStream(CSV_FILE_PATH);
      fileStream.pipe(res);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  // Alias for Excel download
  app.get('/api/export-excel', (req, res) => {
    res.redirect('/api/leads/export-csv');
  });

  // AI Assistant for 2-wheeler scrappage questions & RTO guidance
  app.post('/api/chat', async (req, res) => {
    try {
      const { message, history = [] } = req.body;
      if (!message) {
        return res.status(400).json({ error: 'Message is required' });
      }

      if (process.env.GEMINI_API_KEY) {
        try {
          const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
          const prompt = `You are "ScrapBot", the friendly official AI Scrap 2-Wheeler Expert for Auto Scrap Industries (Location: B-12, Najafgarh, Dwarka, Delhi NCR - Phone: +91 77995 79531 - autoscrapindustries.in).
Key facts to rely on:
- Auto Scrap Industries is a 100% Government Approved Authorized Registered Vehicle Scrapping Facility (RVSF) specializing EXCLUSIVELY in 2-wheelers (bikes, scooters, scooties, motorcycles, mopeds).
- Our main headquarters is at B-12, Najafgarh, Dwarka, Delhi NCR. Helpline number is +91 77995 79531.
- We offer 100% FREE doorstep pickup across Dwarka, Najafgarh, Gurgaon, Noida, Ghaziabad, Faridabad, and all Delhi NCR.
- We pay 100% INSTANT cash / UPI / IMPS bank transfer on the spot before bike loading.
- We issue the official Certificate of Deposit (COD) & Chassis Cutting Proof to guarantee zero legal liability and give road tax discount on new 2-wheelers.
- Under NGT laws, 2-wheelers older than 15 years cannot run or park in Delhi NCR.

Answer the user question concisely, helpful, and polite.

User Question: "${message}"`;

          const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt
          });

          return res.json({ reply: response.text });
        } catch (e: any) {
          console.warn('Gemini Chat error/fallback:', e.message);
        }
      }

      // Fallback rule-based assistant
      let reply = "Auto Scrap Industries provides 100% government-approved bike and scooter scrapping with instant UPI/Cash payment and free doorstep pickup across Delhi NCR. You also get an official Certificate of Deposit (COD) for road tax discounts! How can we assist with your 2-wheeler today?";
      const msgLower = message.toLowerCase();
      if (msgLower.includes('document') || msgLower.includes('rc') || msgLower.includes('paper')) {
        reply = "For 2-wheeler scrapping, you need: 1. Original Registration Certificate (RC) (or FIR copy if lost), 2. Copy of Owner's Aadhaar & PAN card, 3. Cancelled Cheque / Bank Details or UPI ID for instant transfer. We assist with all RTO paperwork free of charge!";
      } else if (msgLower.includes('price') || msgLower.includes('rate') || msgLower.includes('value') || msgLower.includes('worth')) {
        reply = "Our bike scrap values are based on live metal market rates (Frame Steel ₹36/kg, Engine Aluminum ₹150+/kg, Copper wire ₹650/kg) plus engine block recovery, alloy wheels, and 12V battery trade-in! Fill out our Bike Details form to get an instant quote.";
      } else if (msgLower.includes('pickup') || msgLower.includes('tow') || msgLower.includes('delhi') || msgLower.includes('noida') || msgLower.includes('gurgaon')) {
        reply = "Doorstep pickup for bikes and scooters is 100% FREE across Najafgarh, Dwarka, Noida, Delhi, Gurgaon, Ghaziabad, Faridabad, and all Delhi NCR. We can schedule pickup at your home or office within 2 hours!";
      } else if (msgLower.includes('ngt') || msgLower.includes('15 year') || msgLower.includes('ban')) {
        reply = "Under NGT (National Green Tribunal) regulations in Delhi NCR, 2-wheelers (bikes & scooters) older than 15 years are prohibited from roads and parking areas. Driving or parking them risks impoundment by traffic police without compensation. Scrapping now secures maximum cash value plus your legal Certificate of Deposit.";
      }

      res.json({ reply });
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  // Create Scrap Pickup Booking
  app.post('/api/booking', (req, res) => {
    try {
      const {
        customerName,
        phoneNumber,
        city,
        address,
        vehicleType = 'bike',
        brand = 'Hero MotoCorp',
        model = 'Splendor',
        year = 2008,
        regNumber = '',
        offeredPrice = 8500,
        pickupDate = new Date().toISOString().split('T')[0],
        pickupTimeSlot = '10:00 AM - 01:00 PM'
      } = req.body;

      const randomNum = Math.floor(1000 + Math.random() * 9000);
      const bookingId = `ASI-2026-${randomNum}`;
      const codCert = `COD-RVSF-ND-2026-${randomNum}`;

      const newBooking = {
        id: bookingId,
        createdAt: new Date().toISOString().split('T')[0],
        customerName: customerName || 'Valued Client',
        phoneNumber,
        city,
        address,
        vehicleDetails: {
          type: vehicleType,
          brand,
          model,
          year,
          regNumber
        },
        offeredPrice,
        pickupDate,
        pickupTimeSlot,
        status: 'SCHEDULED',
        chassisCutProofUrl: 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=600&q=80',
        codCertificateNumber: codCert
      };

      bookingsStore[bookingId] = newBooking;

      // Also record as a lead for Excel sheet export!
      const bookingLead: LeadRecord = {
        id: `LEAD-${randomNum}`,
        createdAt: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }),
        customerName: customerName || 'Valued Client',
        phoneNumber: phoneNumber || 'N/A',
        city: city || 'Delhi NCR',
        address: address || 'Home Doorstep',
        vehicleType: vehicleType === 'scooter' ? 'Scooter / Scooty' : 'Motorcycle / Bike',
        brand,
        model,
        year,
        regNumber: regNumber || 'RC Uploaded',
        condition: 'Scheduled Pickup',
        offeredPrice,
        status: `Scheduled Pickup (${pickupDate})`,
        source: 'Pickup Booking Form',
        codCertificateNumber: codCert
      };

      leadsStore.unshift(bookingLead);
      syncLeadsToCsv();

      res.json({
        success: true,
        booking: newBooking,
        message: `Pickup scheduled successfully! Reference ID: ${bookingId}. Our pickup driver will call ${phoneNumber} 1 hour prior to pickup.`
      });
    } catch (err: any) {
      res.status(500).json({ success: false, error: err.message });
    }
  });

  // Lookup Scrap Booking Status
  app.get('/api/track/:id', (req, res) => {
    const { id } = req.params;
    const cleanId = id.trim().toUpperCase();
    const booking = bookingsStore[cleanId];

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: `Booking Reference ${cleanId} not found. Please verify your ID (e.g., ASI-2026-9842) or contact our 24/7 hotline +91 77995 79531.`
      });
    }

    res.json({ success: true, booking });
  });

  // Vite development middleware or production static serve
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Auto Scrap Industries Server running at http://0.0.0.0:${PORT}`);
  });
}

startServer();
