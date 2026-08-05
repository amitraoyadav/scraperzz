import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ValuationModal } from './components/ValuationModal';
import { ScrappingProcess } from './components/ScrappingProcess';
import { NgtPolicyBanner } from './components/NgtPolicyBanner';
import { WhyChooseUs } from './components/WhyChooseUs';
import { LiveRatesTicker } from './components/LiveRatesTicker';
import { CyberMotorcycleAnimation } from './components/CyberMotorcycleAnimation';
import { SeoCityAndBlogHub } from './components/SeoCityAndBlogHub';
import { Testimonials } from './components/Testimonials';
import { VehicleBrands } from './components/VehicleBrands';
import { FaqSection } from './components/FaqSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { BookingModal } from './components/BookingModal';
import { TrackBookingModal } from './components/TrackBookingModal';
import { AiAssistantModal } from './components/AiAssistantModal';
import { WhatsAppIcon } from './components/WhatsAppIcon';
import { ScrollToTopButton } from './components/ScrollToTopButton';
import { WhatsAppFab } from './components/WhatsAppFab';
import { QuoteRequest, ValuationResult, Booking } from './types';
import { calculateValuation } from './services/quoteService';

export default function App() {
  const [isCalculatingQuote, setIsCalculatingQuote] = useState<boolean>(false);
  const [activeValuation, setActiveValuation] = useState<ValuationResult | null>(null);
  const [activeQuoteRequest, setActiveQuoteRequest] = useState<QuoteRequest | null>(null);
  
  // Modals state
  const [valuationModalOpen, setValuationModalOpen] = useState<boolean>(false);
  const [bookingModalOpen, setBookingModalOpen] = useState<boolean>(false);
  const [trackModalOpen, setTrackModalOpen] = useState<boolean>(false);
  const [aiBotModalOpen, setAiBotModalOpen] = useState<boolean>(false);
  const [latestBooking, setLatestBooking] = useState<Booking | null>(null);

  // Handle calculation request
  const handleCalculateQuote = async (req: QuoteRequest) => {
    setIsCalculatingQuote(true);
    setActiveQuoteRequest(req);

    try {
      const valResult = await calculateValuation(req);
      setActiveValuation(valResult);
    } catch (e) {
      fallbackValuation(req);
    } finally {
      setIsCalculatingQuote(false);
      setValuationModalOpen(true);
    }
  };

  const fallbackValuation = (req: QuoteRequest) => {
    const minVal = 7500;
    const maxVal = 12000;
    setActiveValuation({
      valuationId: `VAL-${Date.now().toString().slice(-6)}`,
      estimatedMinPrice: minVal,
      estimatedMaxPrice: maxVal,
      estimatedWeightKg: 110,
      recommendedCategory: 'Government Authorized Eco 2-Wheeler Scrapping',
      codTaxDiscountEligible: true,
      ndtStatus: 'Scrap Mandatory (Over 15 Yrs Petrol/2-Wheeler)',
      breakdown: {
        baseMetalValue: Math.round(minVal * 0.7),
        enginePartsBonus: 2500,
        batteryBonus: 550,
        catalyticBonus: 0,
        tyreAlloysBonus: 1200,
        towingDeduction: 0
      }
    });
  };

  const handleSelectBrandFromGrid = (brandName: string) => {
    const formElem = document.getElementById('hero-quote-form');
    if (formElem) {
      formElem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleBookingSuccess = (booking: Booking) => {
    setLatestBooking(booking);
    setTrackModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans antialiased selection:bg-emerald-500 selection:text-white">
      
      {/* Sticky Top Header */}
      <Header
        onOpenQuote={() => {
          const formElem = document.getElementById('hero-quote-form');
          if (formElem) formElem.scrollIntoView({ behavior: 'smooth' });
        }}
        onOpenTrack={() => setTrackModalOpen(true)}
        onOpenAiBot={() => setAiBotModalOpen(true)}
      />

      <main>
        {/* Main Hero Section */}
        <Hero
          onCalculateQuote={handleCalculateQuote}
          isLoading={isCalculatingQuote}
        />

        {/* Live Metal Scrap Market Rates Ticker */}
        <LiveRatesTicker />

        {/* 4K Ultra HD Luxury Cyber Motorcycle Particle Transformation Motion Graphics */}
        <CyberMotorcycleAnimation />

        {/* Why Choose Parivahan Scrappers - 4 Pillar Red Cards */}
        <WhyChooseUs />

        {/* Step-by-Step Scrapping Workflow */}
        <ScrappingProcess />

        {/* NGT 10-Yr Diesel / 15-Yr Petrol Ban Banner */}
        <NgtPolicyBanner />

        {/* Popular Two-Wheeler Brands Grid */}
        <VehicleBrands onSelectBrand={handleSelectBrandFromGrid} />

        {/* Delhi NCR Location Pages & 10 SEO Blog Articles Hub */}
        <SeoCityAndBlogHub />

        {/* Customer Reviews Across NCR */}
        <Testimonials />

        {/* FAQ & RTO Guidelines */}
        <FaqSection />

        {/* Contact Section & Najafgarh/Dwarka HQ Details */}
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer
        onOpenQuote={() => {
          const formElem = document.getElementById('hero-quote-form');
          if (formElem) formElem.scrollIntoView({ behavior: 'smooth' });
        }}
        onOpenAiBot={() => setAiBotModalOpen(true)}
      />

      {/* Interactive Modals */}
      <ValuationModal
        isOpen={valuationModalOpen}
        onClose={() => setValuationModalOpen(false)}
        valuation={activeValuation}
        quoteRequest={activeQuoteRequest}
        onProceedToBooking={() => setBookingModalOpen(true)}
      />

      <BookingModal
        isOpen={bookingModalOpen}
        onClose={() => setBookingModalOpen(false)}
        quoteRequest={activeQuoteRequest}
        valuation={activeValuation}
        onBookingSuccess={handleBookingSuccess}
      />

      <TrackBookingModal
        isOpen={trackModalOpen}
        onClose={() => setTrackModalOpen(false)}
        initialBooking={latestBooking}
      />

      <AiAssistantModal
        isOpen={aiBotModalOpen}
        onClose={() => setAiBotModalOpen(false)}
      />

      {/* Floating Scroll to Top Button */}
      <ScrollToTopButton />

      {/* Persistent WhatsApp Floating Action Button */}
      <WhatsAppFab />
    </div>
  );
}
