import React, { useState } from 'react';
import { ChevronDown, HelpCircle, ShieldCheck } from 'lucide-react';
import { FAQS } from '../data/scrapData';

export const FaqSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleAccordion = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section id="faq" className="py-16 bg-white border-b border-slate-100">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-2 mb-2">
            <div className="h-px w-8 bg-amber-500"></div>
            <span className="text-xs font-bold tracking-[0.2em] text-amber-600 uppercase">
              FREQUENTLY ASKED QUESTIONS
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 uppercase tracking-tight">
            Vehicle Scrapping FAQ & Guidelines
          </h2>
          <p className="mt-2 text-slate-500 text-sm sm:text-base">
            Everything you need to know about scrapping your vehicle legally in Delhi NCR & India.
          </p>
        </div>

        {/* Accordions */}
        <div className="space-y-3">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={faq.question}
                className="bg-white rounded-xl border border-slate-200 overflow-hidden transition-all shadow-sm"
              >
                <button
                  onClick={() => toggleAccordion(idx)}
                  className="w-full text-left p-4 sm:p-5 flex items-center justify-between gap-4 font-bold text-sm text-slate-900 hover:text-amber-600 transition-colors uppercase tracking-wide cursor-pointer"
                >
                  <span className="flex items-center gap-2">
                    <HelpCircle className="w-4 h-4 text-amber-500 flex-shrink-0" />
                    <span>{faq.question}</span>
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-amber-500' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-xs text-slate-600 leading-relaxed border-t border-slate-100 bg-slate-50/50">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Support Callout Box */}
        <div className="mt-10 bg-slate-900 rounded-xl p-5 border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-white">
          <div className="text-left space-y-0.5">
            <h4 className="font-extrabold text-xs uppercase tracking-wider text-amber-400 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-amber-400" /> Have more specific vehicle questions?
            </h4>
            <p className="text-xs text-slate-400">Our RTO legal documentation experts are available to assist you.</p>
          </div>
          <a
            href="tel:+917799579531"
            className="px-5 py-2.5 rounded text-xs font-extrabold uppercase tracking-widest text-slate-900 bg-amber-500 hover:bg-amber-400 transition-colors whitespace-nowrap font-mono"
          >
            Call: +91 77995 79531
          </a>
        </div>

      </div>
    </section>
  );
};
