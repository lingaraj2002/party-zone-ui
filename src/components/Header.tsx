import React, { useState, useEffect } from 'react';
import { Menu, X, Mail, Phone, ChevronRight, MessageCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import brandLogo from '../assets/images/brand_logo_1788377604502.jpg';
import websiteContent from '../data/websiteContent.json';

interface HeaderProps {
  onOpenBooking: (serviceId?: string) => void;
  activeSection: string;
  onNavigate?: (sectionId: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ 
  onOpenBooking, 
  activeSection,
  onNavigate 
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const contact = websiteContent.companyAndContact;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on desktop window resize or Escape key
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setMobileMenuOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const desktopNavLinks = [
    { label: 'Home', id: 'home' },
    { label: 'About', id: 'about' },
    { label: 'Services', id: 'services' },
    { label: 'Gallery', id: 'gallery' },
  ];

  const mobileNavLinks = [
    { label: 'Home', id: 'home' },
    { label: 'About', id: 'about' },
    { label: 'Services', id: 'services' },
    { label: 'Gallery', id: 'gallery' },
    { label: 'Contact', id: 'contact' },
  ];

  const handleNavClick = (targetId: string) => {
    // 1. Close mobile drawer immediately
    setMobileMenuOpen(false);

    // 2. Perform navigation to section
    if (onNavigate) {
      onNavigate(targetId);
      return;
    }

    if (targetId === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const targetElement = document.getElementById(targetId);
    if (targetElement) {
      const headerOffset = 70;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = targetElement.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = Math.max(0, elementPosition - headerOffset);
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const handleContactClick = () => {
    setMobileMenuOpen(false);
    if (onNavigate) {
      onNavigate('contact');
    } else {
      onOpenBooking();
    }
  };

  const hasSolidBg = isScrolled || mobileMenuOpen;

  return (
    <>
      <header
        id="main-header"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          hasSolidBg
            ? 'bg-[#FFF8F3]/95 backdrop-blur-md shadow-xs py-3.5 border-b border-[#F4A6B8]/25'
            : 'bg-transparent py-4 sm:py-5 border-b border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo - Brand image only */}
            <button
              type="button"
              onClick={() => handleNavClick('home')}
              className="flex items-center group cursor-pointer focus:outline-none"
              id="header-logo"
              aria-label="Aura & Bloom Home"
            >
              <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full p-0.5 bg-gradient-to-tr from-[#F4A6B8] via-[#FFD6A5] to-[#CDB4DB] shadow-xs group-hover:shadow-md group-hover:scale-105 transition-all duration-300">
                <img
                  src={brandLogo}
                  alt="Aura & Bloom"
                  className="w-full h-full rounded-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </button>

            {/* Desktop Navigation */}
            <nav
              className={`hidden md:flex items-center space-x-1 lg:space-x-2 px-4 py-1.5 rounded-full border transition-all duration-300 ${
                hasSolidBg
                  ? 'bg-white/70 border-[#F4A6B8]/25 shadow-xs backdrop-blur-xs'
                  : 'bg-transparent border-transparent'
              }`}
            >
              {desktopNavLinks.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <button
                    key={link.id}
                    type="button"
                    onClick={() => handleNavClick(link.id)}
                    className={`px-3.5 py-1.5 rounded-full text-sm font-medium transition-all duration-200 cursor-pointer whitespace-nowrap shrink-0 ${
                      hasSolidBg
                        ? isActive
                          ? 'bg-[#F4A6B8]/25 text-[#4A3F3F] font-semibold shadow-xs'
                          : 'text-[#4A3F3F]/80 hover:text-[#4A3F3F] hover:bg-[#F4A6B8]/10'
                        : isActive
                          ? 'bg-white/18 text-white font-semibold'
                          : 'text-white/90 hover:text-white hover:bg-white/12'
                    }`}
                  >
                    {link.label}
                  </button>
                );
              })}
            </nav>

            {/* CTA & Mobile Toggle */}
            <div className="flex items-center gap-3">
              <button
                id="header-contact-cta"
                type="button"
                onClick={() => handleNavClick('contact')}
                className="hidden sm:inline-flex items-center gap-2 bg-[#F4A6B8] hover:bg-[#eb92a6] active:bg-[#e07f95] text-[#4A3F3F] px-5 py-2.5 rounded-full font-semibold text-sm transition-all duration-300 shadow-xs hover:shadow-md hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
              >
                <Mail className="w-4 h-4 text-[#4A3F3F]" />
                <span>Contact</span>
              </button>

              {/* Mobile Hamburger Button */}
              <button
                id="mobile-menu-toggle"
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                className={`md:hidden p-2.5 rounded-2xl focus:outline-none transition-colors cursor-pointer ${
                  hasSolidBg
                    ? 'text-[#4A3F3F] hover:bg-[#F4A6B8]/20'
                    : 'text-white hover:bg-white/15'
                }`}
                aria-label={mobileMenuOpen ? 'Close Navigation Menu' : 'Open Navigation Menu'}
                aria-expanded={mobileMenuOpen}
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18, ease: 'easeOut' }}
              className="md:hidden border-t border-[#F4A6B8]/25 bg-[#FFF8F3]/98 backdrop-blur-lg shadow-xl"
            >
              <div className="px-5 pt-3 pb-6 max-h-[calc(100vh-80px)] overflow-y-auto space-y-4">
                
                {/* Navigation Links */}
                <div className="flex flex-col space-y-1.5 pt-1">
                  {mobileNavLinks.map((link) => {
                    const isActive = activeSection === link.id;
                    return (
                      <button
                        key={link.id}
                        type="button"
                        onClick={() => handleNavClick(link.id)}
                        className={`w-full flex items-center justify-between py-3.5 px-4 rounded-2xl text-base transition-all duration-200 cursor-pointer text-left ${
                          isActive
                            ? 'bg-[#F4A6B8]/25 text-[#4A3F3F] font-bold shadow-xs'
                            : 'text-[#4A3F3F] font-medium hover:bg-[#F4A6B8]/15 active:bg-[#F4A6B8]/20'
                        }`}
                      >
                        <span className="flex items-center gap-2.5">
                          {isActive && (
                            <span className="w-2 h-2 rounded-full bg-[#F4A6B8]" />
                          )}
                          {link.label}
                        </span>
                        <ChevronRight 
                          className={`w-4 h-4 transition-transform ${
                            isActive ? 'text-[#4A3F3F] translate-x-0.5' : 'text-[#7A6F6E]'
                          }`} 
                        />
                      </button>
                    );
                  })}
                </div>

                {/* Mobile Direct Contacts */}
                <div className="pt-3 border-t border-[#F4A6B8]/20">
                  <button
                    id="mobile-contact-btn"
                    type="button"
                    onClick={handleContactClick}
                    className="hidden"
                    aria-hidden="true"
                  >
                    <Mail className="w-5 h-5 text-[#4A3F3F]" />
                    <span>Inquire / Contact Us</span>
                  </button>

                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <a 
                      href={`tel:${contact.phoneRaw}`} 
                      className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-white/70 border border-[#F4A6B8]/20 text-[#4A3F3F] font-medium hover:border-[#F4A6B8] transition-colors text-center"
                    >
                      <Phone className="w-3.5 h-3.5 text-[#F4A6B8] shrink-0" />
                      <span className="truncate">{contact.phone}</span>
                    </a>
                    <a 
                      href={contact.whatsappUrl} 
                      target="_blank" 
                      rel="noreferrer"
                      className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-white/70 border border-emerald-200 text-emerald-800 font-medium hover:border-emerald-400 transition-colors text-center"
                    >
                      <MessageCircle className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </div>

              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Backdrop overlay for outside click to dismiss mobile menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            onClick={() => setMobileMenuOpen(false)}
            className="fixed inset-0 top-[64px] bg-black/20 backdrop-blur-[2px] z-40 md:hidden"
            aria-hidden="true"
          />
        )}
      </AnimatePresence>
    </>
  );
};
