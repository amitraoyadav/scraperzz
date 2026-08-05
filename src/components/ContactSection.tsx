import React, { useState } from 'react';
import { Phone, Mail, MapPin, Clock, MessageSquare, Send, CheckCircle2, ShieldCheck, AlertCircle } from 'lucide-react';
import { triggerHapticFeedback } from '../utils/haptics';
import { submitLeadToGoogleSheets } from '../services/googleSheets';

export const ContactSection: React.FC = () => {
  const [submitted, setSubmitted] = useState<boolean>(false);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string>('');
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    vehicle: '',
    city: '',
    message: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    triggerHapticFeedback([20, 50, 20]);
    setIsSubmitting(true);
    setErrorMsg('');

    const res = await submitLeadToGoogleSheets({
      formType: 'Contact Inquiry',
      name: formData.name,
      phone: formData.phone,
      vehicle: formData.vehicle,
      city: formData.city,
      message: formData.message
    });

    setIsSubmitting(false);

    if (res.success) {
      setSubmitted(true);
      // Reset form after successful submission
      setFormData({ name: '', phone: '', vehicle: '', city: '', message: '' });
      setTimeout(() => {
        setSubmitted(false);
      }, 7000);
    } else {
      setErrorMsg(res.error || 'Failed to submit inquiry to Google Sheets. Please try again or contact us on WhatsApp.');
    }
  };

  return (
    <section id="contact" className="py-16 bg-slate-900 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Left Contact Information */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <span className="text-xs font-bold text-amber-400 bg-amber-400/20 px-3 py-1 rounded-full border border-amber-400/30 uppercase tracking-widest">
                Contact Parivahan Scrappers
              </span>
              <h2 className="text-3xl font-black text-white tracking-tight mt-3">
                Get in Touch for Scrap Vehicle Disposal
              </h2>
              <p className="mt-2 text-slate-300 text-sm">
                Have questions about vehicle scrapping, RC cancellation, or pricing? Contact our Noida HQ anytime.
              </p>
            </div>

            <div className="space-y-4 text-xs sm:text-sm">
              <div className="flex items-start gap-3 bg-slate-800/80 p-4 rounded-xl border border-slate-700">
                <MapPin className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-white text-sm">Headquarters Address</h4>
                  <p className="text-slate-300 mt-0.5">Location: B-12, Najafgarh, Dwarka, Delhi NCR</p>
                  <p className="text-[11px] text-amber-300 font-semibold mt-1">Servicing: Dwarka, Najafgarh, Gurgaon, Noida, Ghaziabad, Faridabad & All Delhi NCR</p>
                </div>
              </div>

              <div className="flex items-start gap-3 bg-slate-800/80 p-4 rounded-xl border border-slate-700">
                <Phone className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-white text-sm">Direct Scrap Helpline</h4>
                  <a href="tel:+917799579531" className="text-amber-300 font-extrabold text-base hover:underline block mt-0.5 font-mono">
                    +91 77995 79531
                  </a>
                  <p className="text-[11px] text-slate-400">Call anytime for instant quote or doorstep tow truck</p>
                </div>
              </div>

              <div className="flex items-start gap-3 bg-slate-800/80 p-4 rounded-xl border border-slate-700">
                <Mail className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-white text-sm">Official Email</h4>
                  <a href="mailto:info@autoscrapindustries.in" className="text-slate-200 hover:text-white hover:underline">
                    info@autoscrapindustries.in
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3 bg-slate-800/80 p-4 rounded-xl border border-slate-700">
                <Clock className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-white text-sm">Working Hours</h4>
                  <p className="text-slate-300">24 Hours / 7 Days a Week Pickup Assistance</p>
                </div>
              </div>
            </div>

            {/* Direct WhatsApp Action Button */}
            <a
              href="https://wa.me/917799579531?text=Hi%20Auto%20Scrap%20Industries,%20I%20want%20to%20scrap%20my%20vehicle."
              target="_blank"
              rel="noreferrer"
              onClick={() => triggerHapticFeedback()}
              className="w-full py-3.5 px-4 min-h-[48px] rounded-xl text-slate-900 font-extrabold text-sm bg-amber-500 hover:bg-amber-400 active:bg-amber-600 shadow-lg shadow-amber-500/20 transition-all flex items-center justify-center gap-2 font-mono uppercase cursor-pointer active:scale-98"
            >
              <MessageSquare className="w-5 h-5 fill-slate-900 text-slate-900" />
              <span>CHAT ON WHATSAPP (+91 77995 79531)</span>
            </a>
          </div>

          {/* Right Contact Form */}
          <div className="lg:col-span-7 bg-white text-slate-900 rounded-2xl p-6 sm:p-8 shadow-2xl border border-slate-100">
            <h3 className="text-xl font-black text-slate-900 mb-1">Send Us a Quick Message</h3>
            <p className="text-xs text-slate-500 mb-5">Our legal paperwork & scrapping team will get back to you within 15 minutes.</p>

            {submitted ? (
              <div className="p-6 bg-emerald-50 text-emerald-950 rounded-2xl border border-emerald-300 text-center space-y-2">
                <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                <h4 className="font-black text-lg text-emerald-900">Message Received!</h4>
                <p className="text-xs text-emerald-800">
                  Thank you! Our representative will call your mobile number shorty to assist with your vehicle scrapping quote.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 text-xs sm:text-sm">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Your Full Name</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Anil Sharma"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full p-3 min-h-[44px] rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-500 font-medium"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Phone / WhatsApp Number</label>
                    <input
                      type="tel"
                      required
                      placeholder="10-Digit Mobile"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full p-3 min-h-[44px] rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-500 font-bold font-mono"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Vehicle Details (Model & Year)</label>
                    <input
                      type="text"
                      placeholder="e.g. 2009 Maruti Wagon R"
                      value={formData.vehicle}
                      onChange={(e) => setFormData({ ...formData, vehicle: e.target.value })}
                      className="w-full p-3 min-h-[44px] rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-500 font-medium"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Pickup City / Location</label>
                    <input
                      type="text"
                      placeholder="e.g. Noida Sector 62 / Gurgaon"
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      className="w-full p-3 min-h-[44px] rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-500 font-medium"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Additional Message / Query</label>
                  <textarea
                    rows={3}
                    placeholder="Tell us about the vehicle condition, missing RC, or required pickup date..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full p-3 min-h-[56px] rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-500 font-medium text-xs"
                  />
                </div>

                {errorMsg && (
                  <div className="p-3 bg-red-50 border border-red-300 text-red-800 rounded-xl text-xs font-bold flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 text-red-600 flex-shrink-0" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3.5 px-4 min-h-[48px] rounded-xl text-white font-extrabold text-sm bg-gradient-to-r from-emerald-600 via-emerald-700 to-emerald-800 hover:from-emerald-700 hover:to-emerald-900 shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-98 disabled:opacity-75 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <span className="flex items-center gap-2">
                      <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                      <span>Submitting to Google Sheets...</span>
                    </span>
                  ) : (
                    <>
                      <Send className="w-4 h-4 text-amber-300" />
                      <span>SUBMIT INQUIRY</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>

        </div>

      </div>
    </section>
  );
};
