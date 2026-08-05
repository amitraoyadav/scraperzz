/**
 * Client-Side AI Assistant Service for Parivahan Scrappers
 * Provides fast, expert RVSF answers without depending on Express backend.
 */
export async function sendChatMessage(message: string): Promise<string> {
  const msgLower = message.toLowerCase();

  if (msgLower.includes('document') || msgLower.includes('rc') || msgLower.includes('paper') || msgLower.includes('proof')) {
    return 'For 2-wheeler scrapping, you need: 1. Original Registration Certificate (RC) (or FIR copy if lost), 2. Copy of Owner\'s Aadhaar & PAN card, 3. Cancelled Cheque / Bank Details or UPI ID for instant transfer. We assist with all RTO paperwork free of charge!';
  }
  
  if (msgLower.includes('price') || msgLower.includes('rate') || msgLower.includes('value') || msgLower.includes('worth') || msgLower.includes('cost') || msgLower.includes('money')) {
    return 'Our bike scrap values are based on live metal market rates (Frame Steel ₹36.5/kg, Engine Aluminum ₹150+/kg, Copper wire ₹650/kg) plus engine block recovery, alloy wheels, and 12V battery trade-in! Fill out our Bike Details form to get an instant quote.';
  }
  
  if (msgLower.includes('pickup') || msgLower.includes('tow') || msgLower.includes('delhi') || msgLower.includes('noida') || msgLower.includes('gurgaon') || msgLower.includes('location') || msgLower.includes('address')) {
    return 'Doorstep pickup for bikes and scooters is 100% FREE across Najafgarh, Dwarka, Noida, Delhi, Gurgaon, Ghaziabad, Faridabad, and all Delhi NCR. Our HQ is at Location B-12, Najafgarh, Dwarka. We can schedule pickup at your home or office within 2 hours!';
  }
  
  if (msgLower.includes('ngt') || msgLower.includes('15 year') || msgLower.includes('ban') || msgLower.includes('policy') || msgLower.includes('rule')) {
    return 'Under NGT (National Green Tribunal) regulations in Delhi NCR, 2-wheelers (bikes & scooters) older than 15 years are prohibited from roads and parking areas. Driving or parking them risks impoundment by traffic police without compensation. Scrapping now secures maximum cash value plus your legal Certificate of Deposit.';
  }

  if (msgLower.includes('certificate') || msgLower.includes('cod') || msgLower.includes('vahan') || msgLower.includes('rto')) {
    return 'We issue the official Government Certificate of Deposit (COD) via the Vahan Portal. The COD cancels your RC legally, protects you from misuse, and gives you up to 25% road tax discount on your new 2-wheeler purchase!';
  }

  return 'Parivahan Scrappers provides 100% government-approved bike and scooter scrapping with instant UPI/Cash payment and free doorstep pickup across Delhi NCR. You also get an official Certificate of Deposit (COD) for road tax discounts! How can we assist with your 2-wheeler today?';
}
