import { QuoteRequest, ValuationResult } from '../types';
import { submitLeadToGoogleSheets } from './googleSheets';

/**
 * Calculates 2-wheeler scrap valuation on the client-side
 * and asynchronously submits lead details to Google Sheets Web App.
 */
export async function calculateValuation(req: QuoteRequest): Promise<ValuationResult> {
  const {
    vehicleType = 'bike',
    brand = 'Hero MotoCorp',
    model = 'Splendor',
    manufacturingYear = 2008,
    condition = 'running',
    city = 'Location B-12, Najafgarh, Dwarka (HQ)',
    hasBattery = true,
    hasAlloys = true,
    ownerName = 'Valued Customer',
    phoneNumber = ''
  } = req;

  const currentYear = new Date().getFullYear();
  const age = Math.max(1, currentYear - Number(manufacturingYear));

  let baseWeightKg = 110;
  const modelLower = model.toLowerCase();
  if (modelLower.includes('bullet') || modelLower.includes('classic') || modelLower.includes('thunderbird') || modelLower.includes('cruiser')) {
    baseWeightKg = 180;
  } else if (modelLower.includes('pep') || modelLower.includes('scooty') || modelLower.includes('moped')) {
    baseWeightKg = 85;
  } else if (modelLower.includes('activa') || modelLower.includes('jupiter') || modelLower.includes('access')) {
    baseWeightKg = 108;
  } else if (modelLower.includes('pulsar') || modelLower.includes('apache') || modelLower.includes('fz')) {
    baseWeightKg = 145;
  }

  const metalRatePerKg = 36.5;
  let baseValue = baseWeightKg * metalRatePerKg;

  if (condition === 'running') baseValue *= 1.20;
  else if (condition === 'accidental') baseValue *= 0.85;
  else if (condition === 'heavily_rusted') baseValue *= 0.75;
  else if (condition === 'stripped_parts') baseValue *= 0.60;

  let engineBonus = 3500;
  if (condition === 'stripped_parts') engineBonus = 0;

  const batteryBonus = hasBattery ? 550 : 0;
  const alloysBonus = hasAlloys ? 1200 : 0;

  const totalEst = Math.round(baseValue + engineBonus + batteryBonus + alloysBonus);
  const minPrice = Math.round(totalEst * 0.93);
  const maxPrice = Math.round(totalEst * 1.07);

  let ndtStatus: ValuationResult['ndtStatus'] = 'Scrap Eligible (End of Life)';
  if (age >= 15) {
    ndtStatus = 'Scrap Mandatory (Over 10 Yrs Diesel / 15 Yrs Petrol)';
  }

  const valId = `VAL-${Date.now().toString().slice(-6)}`;

  // Asynchronously submit lead data to Google Sheets in background
  submitLeadToGoogleSheets({
    formType: 'Valuation Calculator Quote',
    name: ownerName,
    phone: phoneNumber,
    city,
    vehicleCategory: vehicleType,
    vehicle: `${brand} ${model} (${manufacturingYear})`,
    offeredPrice: maxPrice,
    condition
  }).catch((err) => console.warn('Background Google Sheets log notice:', err));

  return {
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
      towingDeduction: 0
    }
  };
}
