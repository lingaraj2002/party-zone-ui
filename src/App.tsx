import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { GallerySection } from './components/GallerySection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { InquirySuccessModal } from './components/InquirySuccessModal';
import { EventInquiryData } from './types';

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [prefillInquiryData, setPrefillInquiryData] = useState<Partial<EventInquiryData>>({});
  const [submittedInquiry, setSubmittedInquiry] = useState<EventInquiryData | null>(null);

  // Active section scroll spy
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'services', 'gallery', 'contact'];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Smooth scroll helper with header offset
  const scrollToSection = (id: string) => {
    const cleanId = id.replace('#', '');
    if (cleanId === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.getElementById(cleanId);
    if (el) {
      const headerOffset = 70;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = el.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = Math.max(0, elementPosition - headerOffset);

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  // Open booking / plan event handler
  const handleOpenBooking = (serviceId?: string) => {
    if (serviceId) {
      let eventType = 'Wedding';
      if (serviceId === 'weddings') eventType = 'Wedding';
      else if (serviceId === 'birthdays') eventType = 'Birthday';
      else if (serviceId === 'baby-showers') eventType = 'Baby Shower';
      else if (serviceId === 'engagements') eventType = 'Engagement';
      else if (serviceId === 'corporate') eventType = 'Corporate';
      else if (serviceId === 'special-celebrations') eventType = 'Special Celebration';
      else if (serviceId === 'custom') eventType = 'Custom';

      setPrefillInquiryData((prev) => ({
        ...prev,
        eventType,
        message: `I'm interested in booking the ${eventType} package.`
      }));
    }
    scrollToSection('contact');
  };

  return (
    <div className="min-h-screen bg-[#FFF8F3] text-[#4A3F3F] flex flex-col font-sans">
      {/* 1. Sticky Navigation Header */}
      <Header
        activeSection={activeSection}
        onOpenBooking={() => scrollToSection('contact')}
        onNavigate={scrollToSection}
      />

      {/* Main Content Sections */}
      <main className="flex-1">
        {/* 2. Hero Section */}
        <Hero
          onOpenBooking={() => scrollToSection('contact')}
          onExploreWork={() => scrollToSection('gallery')}
        />

        {/* 3. About Section */}
        <AboutSection
          onLearnMoreServices={() => scrollToSection('services')}
        />

        {/* 4. Services Section */}
        <ServicesSection
          onQuickBook={(serviceId) => handleOpenBooking(serviceId)}
        />

        {/* 5. Gallery Section with Lightbox */}
        <GallerySection />

        {/* 6. Contact Section & Inquiry Form */}
        <ContactSection
          prefillData={prefillInquiryData}
          onInquirySubmitted={(data) => setSubmittedInquiry(data)}
        />
      </main>

      {/* 9. Footer */}
      <Footer onQuickNav={(sectionId) => scrollToSection(sectionId)} />

      {/* Inquiry Confirmation Success Modal */}
      <InquirySuccessModal
        inquiry={submittedInquiry}
        onClose={() => setSubmittedInquiry(null)}
      />
    </div>
  );
}
