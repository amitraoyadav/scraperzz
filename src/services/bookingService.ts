import { Booking } from '../types';
import { submitLeadToGoogleSheets } from './googleSheets';

const LOCAL_STORAGE_KEY = 'asi_scrap_bookings';

const SAMPLE_BOOKINGS: Booking[] = [
  {
    id: 'ASI-2026-9842',
    createdAt: '2026-08-02',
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
  },
  {
    id: 'ASI-2026-7319',
    createdAt: '2026-08-04',
    customerName: 'Amit Yadav',
    phoneNumber: '9876543210',
    city: 'Najafgarh, Dwarka (HQ)',
    address: 'Near Metro Pillar 84, Najafgarh, Delhi',
    vehicleDetails: {
      type: 'scooter',
      brand: 'Honda',
      model: 'Activa 3G',
      year: 2011,
      regNumber: 'DL-9S-BY-3301'
    },
    offeredPrice: 9200,
    pickupDate: '2026-08-06',
    pickupTimeSlot: '02:00 PM - 05:00 PM',
    status: 'SCHEDULED',
    chassisCutProofUrl: 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=600&q=80',
    codCertificateNumber: 'COD-RVSF-ND-2026-73190'
  }
];

function getStoredBookings(): Booking[] {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (!raw) return [];
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

function saveBookingToStorage(booking: Booking) {
  try {
    const stored = getStoredBookings();
    stored.unshift(booking);
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(stored));
  } catch (err) {
    console.warn('Failed to store booking in LocalStorage:', err);
  }
}

export async function getBookingById(searchId: string): Promise<Booking | null> {
  const cleanId = searchId.trim().toUpperCase();
  if (!cleanId) return null;

  // 1. Search in user's session storage
  const userBookings = getStoredBookings();
  const foundUser = userBookings.find(b => b.id.toUpperCase() === cleanId);
  if (foundUser) return foundUser;

  // 2. Search in sample bookings
  const foundSample = SAMPLE_BOOKINGS.find(b => b.id.toUpperCase() === cleanId);
  if (foundSample) return foundSample;

  // 3. Try to fetch from public/data/bookings.json as fallback
  try {
    const resp = await fetch('/data/bookings.json');
    if (resp.ok) {
      const data: Booking[] = await resp.json();
      const match = data.find(b => b.id.toUpperCase() === cleanId);
      if (match) return match;
    }
  } catch {
    // Ignore fetch error
  }

  return null;
}

export async function createBooking(payload: {
  customerName: string;
  phoneNumber: string;
  city: string;
  address: string;
  vehicleType?: any;
  brand?: string;
  model?: string;
  year?: number;
  regNumber?: string;
  offeredPrice?: number;
  pickupDate?: string;
  pickupTimeSlot?: string;
}): Promise<Booking> {
  const randomNum = Math.floor(1000 + Math.random() * 9000);
  const bookingId = `ASI-2026-${randomNum}`;
  const codCert = `COD-RVSF-ND-2026-${randomNum}`;

  const newBooking: Booking = {
    id: bookingId,
    createdAt: new Date().toISOString().split('T')[0],
    customerName: payload.customerName || 'Valued Client',
    phoneNumber: payload.phoneNumber,
    city: payload.city,
    address: payload.address,
    vehicleDetails: {
      type: payload.vehicleType || 'bike',
      brand: payload.brand || 'Hero MotoCorp',
      model: payload.model || 'Splendor',
      year: payload.year || 2008,
      regNumber: payload.regNumber || 'DL-XX-XX-0000'
    },
    offeredPrice: payload.offeredPrice || 8500,
    pickupDate: payload.pickupDate || new Date().toISOString().split('T')[0],
    pickupTimeSlot: payload.pickupTimeSlot || '10:00 AM - 01:00 PM',
    status: 'SCHEDULED',
    chassisCutProofUrl: 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=600&q=80',
    codCertificateNumber: codCert
  };

  saveBookingToStorage(newBooking);

  // Send booking lead to Google Sheets
  submitLeadToGoogleSheets({
    formType: 'Pickup Booking',
    name: payload.customerName,
    phone: payload.phoneNumber,
    city: payload.city,
    address: payload.address,
    vehicleCategory: payload.vehicleType,
    vehicle: `${payload.brand} ${payload.model} (${payload.year})`,
    regNumber: payload.regNumber,
    offeredPrice: payload.offeredPrice,
    pickupDate: payload.pickupDate,
    timeSlot: payload.pickupTimeSlot
  }).catch((err) => console.warn('Background Google Sheets log notice:', err));

  return newBooking;
}
