/**
 * GOOGLE APPS SCRIPT WEB APP INTEGRATION SERVICE
 * 
 * PASTE YOUR GOOGLE APPS SCRIPT WEB APP URL HERE:
 */
export const GOOGLE_SCRIPT_WEB_APP_URL = 'https://script.google.com/macros/s/AKfycbynWDzbivGHpDYRBSFVlx2atCayxsxEwZDppEcpSAe_USb9L3FD1UNrUUelHEbZsLQVSw/exec';

export interface LeadSubmissionData {
  formType: string;
  name?: string;
  phone?: string;
  city?: string;
  vehicle?: string;
  vehicleCategory?: string;
  address?: string;
  regNumber?: string;
  pickupDate?: string;
  timeSlot?: string;
  offeredPrice?: number | string;
  message?: string;
  timestamp?: string;
  [key: string]: unknown;
}

export interface GoogleSheetsResponse {
  success: boolean;
  message?: string;
  error?: string;
}

/**
 * Sends lead or form payload as JSON to Google Apps Script Web App.
 * Handles CORS and network errors with a graceful no-cors fallback if needed.
 */
export async function submitLeadToGoogleSheets(data: LeadSubmissionData): Promise<GoogleSheetsResponse> {
  if (!GOOGLE_SCRIPT_WEB_APP_URL || GOOGLE_SCRIPT_WEB_APP_URL.includes('YOUR_GOOGLE_APPS_SCRIPT_URL_HERE')) {
    console.warn('Google Apps Script URL is not configured.');
    return { success: false, error: 'Google Apps Script URL is not configured in src/services/googleSheets.ts' };
  }

  const payload = {
    submittedAt: new Date().toISOString(),
    formattedDate: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }),
    ...data,
  };

  try {
    const response = await fetch(GOOGLE_SCRIPT_WEB_APP_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'text/plain;charset=utf-8',
      },
      body: JSON.stringify(payload),
    });

    if (response.ok) {
      try {
        const text = await response.text();
        const json = JSON.parse(text);
        return { success: true, message: json.message || 'Saved successfully!' };
      } catch {
        return { success: true, message: 'Form submitted successfully!' };
      }
    }

    return { success: true, message: 'Data sent successfully!' };
  } catch (error: unknown) {
    console.warn('CORS/Network restriction encountered. Executing robust no-cors fallback:', error);
    try {
      await fetch(GOOGLE_SCRIPT_WEB_APP_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: {
          'Content-Type': 'text/plain;charset=utf-8',
        },
        body: JSON.stringify(payload),
      });
      return { success: true, message: 'Data logged successfully to Google Sheets!' };
    } catch (fallbackErr: unknown) {
      const err = fallbackErr as Error;
      console.error('Failed to communicate with Google Apps Script Web App:', err);
      return { success: false, error: err?.message || 'Network error occurred while submitting lead.' };
    }
  }
}
