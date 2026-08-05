import React, { useState } from 'react';
import { Phone, MapPin, Clock, Menu, X, Car, Search, Bot, ShieldCheck, Bike } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { MorthLogo } from './MorthLogo';
import { WhatsAppIcon } from './WhatsAppIcon';
import { GovtMinistryHeader } from './GovtMinistryHeader';
import { triggerHapticFeedback } from '../utils/haptics';

interface HeaderProps {
  onOpenQuote: () => void;
  onOpenTrack: () => void;
  onOpenAiBot: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenQuote, onOpenTrack, onOpenAiBot }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="w-full sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/90 shadow-2xs transition-all">
      {/* Top Utility Bar */}
      <div className="bg-emerald-950 text-emerald-100 py-1.5 px-4 text-xs border-b border-emerald-900/80">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-1.5">
          
          <div className="flex items-center gap-2 sm:gap-3 font-semibold text-[11px] sm:text-xs">
            <span className="inline-flex items-center gap-1.5 text-amber-300 font-extrabold uppercase bg-amber-400/10 px-2.5 py-0.5 rounded border border-amber-400/20">
              ⚡ 30-MIN PICKUP &amp; GET PAID AT HOME
            </span>
            <span className="hidden md:inline-flex items-center gap-1 text-slate-300">
              <MapPin className="w-3 h-3 text-emerald-400" /> Najafgarh, Dwarka • Delhi NCR
            </span>
          </div>

          <div className="flex items-center gap-3 sm:gap-4 font-bold text-xs font-mono">
            <a
              href="tel:+917799579531"
              onClick={() => triggerHapticFeedback()}
              className="inline-flex items-center gap-1.5 text-white hover:text-emerald-300 transition-colors py-1 min-h-[36px]"
              title="Call Scrapping Helpline"
            >
              <Phone className="w-3.5 h-3.5 text-emerald-400" />
              <span>+91 77995 79531</span>
            </a>
            
            <a
              href="https://wa.me/917799579531?text=Hi%20Auto%20Scrap%20Industries,%20I%20want%20to%20scrap%20my%20bike/scooter."
              target="_blank"
              rel="noreferrer"
              onClick={() => triggerHapticFeedback()}
              className="inline-flex items-center gap-1.5 text-emerald-400 hover:text-emerald-300 transition-colors uppercase tracking-wider font-extrabold bg-emerald-900/80 px-2.5 py-1 rounded border border-emerald-700/80 min-h-[36px]"
            >
              <WhatsAppIcon className="w-3.5 h-3.5 fill-emerald-400" />
              <span>WhatsApp</span>
            </a>
          </div>

        </div>
      </div>

      {/* Official Government Authorized Header Banner (As requested) */}
      <div className="max-w-7xl mx-auto">
        <GovtMinistryHeader />
      </div>

      {/* Main Header Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex items-center justify-between gap-4 border-t border-slate-100">
        
        {/* Left Side: Brand Logo */}
        <div className="flex items-center gap-3 sm:gap-4 flex-shrink-0">
          <a href="#" className="flex-shrink-0" title="Parivahan Scrappers - Bike & Vehicle Scrapping Delhi NCR">
            <BrandLogo />
          </a>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-6 text-xs font-extrabold tracking-wider text-slate-700 uppercase">
          <a href="#about" className="hover:text-emerald-600 transition-colors py-1">About Us</a>
          <a href="#hero-quote-form" className="hover:text-emerald-600 transition-colors py-1 flex items-center gap-1">
            <Bike className="w-4 h-4 text-emerald-600" />
            <span>Bike Scrapping</span>
          </a>
          <a href="#rates" className="hover:text-emerald-600 transition-colors py-1">Scrap Rates</a>
          <a href="#locations-blog" className="hover:text-emerald-600 transition-colors py-1 text-emerald-800 bg-emerald-50 px-2 py-1 rounded-md border border-emerald-200">Cities &amp; Blog</a>
          <a href="#policy" className="hover:text-emerald-700 transition-colors py-1">NGT Rules</a>
          <a href="#faq" className="hover:text-emerald-600 transition-colors py-1">FAQs</a>
          <a href="#contact" className="hover:text-emerald-600 transition-colors py-1">Contact</a>
        </nav>

        {/* Header Action CTA Buttons */}
        <div className="hidden sm:flex items-center gap-2.5">
          <button
            onClick={() => {
              triggerHapticFeedback();
              onOpenAiBot();
            }}
            className="px-3 py-2 min-h-[44px] text-xs font-bold tracking-wide rounded-xl text-slate-700 bg-slate-100 hover:bg-emerald-50 hover:text-emerald-900 border border-slate-200 hover:border-emerald-300 transition-all flex items-center gap-1.5 uppercase cursor-pointer active:scale-95"
            title="Ask AI Scrap Expert"
          >
            <Bot className="w-4 h-4 text-emerald-600" />
            <span className="hidden md:inline">Ask AI</span>
          </button>

          <button
            onClick={() => {
              triggerHapticFeedback();
              onOpenTrack();
            }}
            className="px-3.5 py-2 min-h-[44px] text-xs font-bold tracking-wide rounded-xl text-slate-700 bg-slate-100 hover:bg-slate-200 border border-slate-200 transition-all flex items-center gap-1.5 uppercase cursor-pointer active:scale-95"
            title="Track Scrapping Request"
          >
            <Search className="w-4 h-4 text-slate-500" />
            <span>Track</span>
          </button>

          <button
            onClick={() => {
              triggerHapticFeedback();
              onOpenQuote();
            }}
            className="px-4 py-2.5 min-h-[44px] text-xs font-extrabold tracking-wider rounded-xl text-white bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 transition-all flex items-center gap-1.5 uppercase cursor-pointer shadow-md shadow-emerald-600/20 font-sans active:scale-95"
          >
            <Bike className="w-4 h-4 text-white" />
            <span>Get Quote</span>
          </button>
        </div>

        {/* Mobile Menu Hamburger Toggle */}
        <button
          onClick={() => {
            triggerHapticFeedback();
            setMobileMenuOpen(!mobileMenuOpen);
          }}
          className="lg:hidden p-2.5 min-h-[44px] min-w-[44px] rounded-xl text-slate-700 hover:text-slate-900 hover:bg-slate-100 cursor-pointer border border-slate-200 flex items-center justify-center active:scale-95"
          aria-label="Toggle navigation menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 px-4 pt-3 pb-6 space-y-3 shadow-xl">
          <a
            href="#about"
            onClick={() => {
              triggerHapticFeedback();
              setMobileMenuOpen(false);
            }}
            className="block py-3 px-2 min-h-[44px] text-slate-800 font-bold text-xs uppercase tracking-wider hover:text-emerald-600 border-b border-slate-100 flex items-center"
          >
            About Parivahan Scrappers
          </a>
          <a
            href="#hero-quote-form"
            onClick={() => {
              triggerHapticFeedback();
              setMobileMenuOpen(false);
            }}
            className="block py-3 px-2 min-h-[44px] text-emerald-700 font-extrabold text-xs uppercase tracking-wider hover:text-emerald-800 border-b border-slate-100 flex items-center gap-2"
          >
            <Bike className="w-4 h-4 text-emerald-600" />
            <span>Bike &amp; Scooter Scrapping Quote</span>
          </a>
          <a
            href="#rates"
            onClick={() => {
              triggerHapticFeedback();
              setMobileMenuOpen(false);
            }}
            className="block py-3 px-2 min-h-[44px] text-slate-800 font-bold text-xs uppercase tracking-wider hover:text-emerald-600 border-b border-slate-100 flex items-center"
          >
            Live Metal Scrap Market Rates
          </a>
          <a
            href="#policy"
            onClick={() => {
              triggerHapticFeedback();
              setMobileMenuOpen(false);
            }}
            className="block py-3 px-2 min-h-[44px] text-emerald-800 font-bold text-xs uppercase tracking-wider border-b border-slate-100 flex items-center"
          >
            NGT 10-Yr Diesel / 15-Yr Petrol Ban Rules
          </a>
          <a
            href="#contact"
            onClick={() => {
              triggerHapticFeedback();
              setMobileMenuOpen(false);
            }}
            className="block py-3 px-2 min-h-[44px] text-slate-800 font-bold text-xs uppercase tracking-wider hover:text-emerald-600 border-b border-slate-100 flex items-center"
          >
            Location &amp; Contact Details
          </a>

          <div className="pt-2 flex flex-col gap-2.5">
            <button
              onClick={() => {
                triggerHapticFeedback();
                setMobileMenuOpen(false);
                onOpenQuote();
              }}
              className="w-full py-3.5 min-h-[48px] text-center font-extrabold text-xs tracking-widest uppercase text-white bg-emerald-600 active:bg-emerald-700 rounded-xl shadow-md flex items-center justify-center gap-2 cursor-pointer active:scale-98"
            >
              <span>Get Free Instant Scrap Quote</span>
            </button>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => {
                  triggerHapticFeedback();
                  setMobileMenuOpen(false);
                  onOpenTrack();
                }}
                className="py-3 min-h-[48px] text-center font-bold text-xs tracking-wider uppercase text-slate-700 bg-slate-100 active:bg-slate-200 rounded-xl border border-slate-200 flex items-center justify-center cursor-pointer active:scale-98"
              >
                Track Request
              </button>
              <button
                onClick={() => {
                  triggerHapticFeedback();
                  setMobileMenuOpen(false);
                  onOpenAiBot();
                }}
                className="py-3 min-h-[48px] text-center font-bold text-xs tracking-wider uppercase text-slate-800 bg-emerald-50 active:bg-emerald-100 border border-emerald-200 rounded-xl flex items-center justify-center gap-1.5 cursor-pointer active:scale-98"
              >
                <Bot className="w-4 h-4 text-emerald-600" />
                <span>Ask AI</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
