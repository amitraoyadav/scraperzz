export type VehicleType = 'car' | 'bike' | 'scooter' | 'commercial' | 'three_wheeler' | 'other';

export type FuelType = 'petrol' | 'diesel' | 'cng' | 'electric' | 'hybrid';

export type VehicleCondition = 'running' | 'non_running' | 'accidental' | 'heavily_rusted' | 'stripped_parts';

export interface QuoteRequest {
  vehicleType: VehicleType;
  brand: string;
  model: string;
  manufacturingYear: number;
  fuelType: FuelType;
  condition: VehicleCondition;
  city: string;
  hasRc: boolean;
  hasInsurance: boolean;
  hasBattery: boolean;
  hasCatalyticConverter: boolean;
  hasAlloys: boolean;
  ownerName: string;
  phoneNumber: string;
  pincode?: string;
  notes?: string;
}

export interface ValuationResult {
  estimatedMinPrice: number;
  estimatedMaxPrice: number;
  breakdown: {
    baseMetalValue: number;
    enginePartsBonus: number;
    batteryBonus: number;
    catalyticBonus: number;
    tyreAlloysBonus: number;
    towingDeduction: number; // Always 0 because towing is 100% free!
  };
  estimatedWeightKg: number;
  recommendedCategory: string;
  codTaxDiscountEligible: boolean;
  ndtStatus: 'Scrap Mandatory (Over 10 Yrs Diesel / 15 Yrs Petrol)' | 'Scrap Eligible (End of Life)' | 'Optional Scrapping';
  valuationId: string;
}

export interface Booking {
  id: string;
  createdAt: string;
  customerName: string;
  phoneNumber: string;
  city: string;
  address: string;
  vehicleDetails: {
    type: VehicleType;
    brand: string;
    model: string;
    year: number;
    regNumber?: string;
  };
  offeredPrice: number;
  pickupDate: string;
  pickupTimeSlot: string;
  status: 'SCHEDULED' | 'TOWING_ASSIGNED' | 'PICKED_UP' | 'PAYMENT_COMPLETED' | 'CHASSIS_CUT' | 'COD_ISSUED';
  chassisCutProofUrl?: string;
  codCertificateNumber?: string;
}

export interface MetalRate {
  item: string;
  unit: string;
  rateINR: number;
  trend: 'up' | 'stable' | 'down';
  change: string;
}

export interface Review {
  id: string;
  name: string;
  location: string;
  vehicle: string;
  rating: number;
  date: string;
  comment: string;
  payoutAmount: string;
  verified: boolean;
}

export interface FaqItem {
  question: string;
  answer: string;
  category: 'policy' | 'documents' | 'payment' | 'towing';
}
