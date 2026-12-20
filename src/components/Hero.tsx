import React, { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight, Calendar, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import websiteContent from '../data/websiteContent.json';
import heroWeddingArch from '../assets/images/hero_wedding_arch_1797744355041.jpg';
import heroCandlelitTablescape from '../assets/images/hero_candlelit_tablescape_1797744358577.jpg';
import heroMilestoneSoiree from '../assets/images/hero_milestone_soiree_1797744359552.jpg';
import heroGardenGala from '../assets/images/hero_garden_gala_1797744361588.jpg';

interface HeroProps {
  onOpenBooking: () => void;
  onExploreWork: () => void;
}

const slideImageMap: Record<number, string> = {
  1: heroWeddingArch,
  2: heroCandlelitTablescape,
  3: heroMilestoneSoiree,
  4: heroGardenGala,
};

const slides = websiteContent.hero.carouselSlides.map((slide) => ({
  ...slide,
  image: slideImageMap[slide.id] ?? slide.image,
}));

export const Hero: React.FC<HeroProps> = ({ onOpenBooking, onExploreWork }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [failedImages, setFailedImages] = useState<Record<number, boolean>>({});

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(nextSlide, 5500);
    return () => clearInterval(interval);
  }, [isPaused, nextSlide]);

  const active = slides[currentSlide];

  return (
    <section
      id="home"
      aria-label="Welcome to Aura & Bloom"
      className="relative isolate min-h-[92vh] lg:min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#2B1D21] via-[#3A272C] to-[#1C1417]"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Background Carousel Images with Seamless Crossfade */}
      <div className="absolute inset-0 z-0 overflow-hidden bg-[#24181B]">
        <AnimatePresence mode="sync">
          {!failedImages[active.id] && (
            <motion.div
              key={active.id}
              initial={{ opacity: 0, scale: 1.06 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{
                opacity: { duration: 1.05, ease: [0.16, 1, 0.3, 1] },
                scale: { duration: 6.2, ease: 'easeOut' },
              }}
              className="absolute inset-0"
            >
              <img
                src={active.image}
                alt={active.alt}
                referrerPolicy="no-referrer"
                onError={() =>
                  setFailedImages((prev) => ({ ...prev, [active.id]: true }))
                }
                className="w-full h-full object-cover object-center"
                loading="eager"
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Layered Atmospheric Overlays for Contrast & Romantic Depth */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-10 pointer-events-none bg-gradient-to-b from-[#1A1014]/65 via-[#1F1418]/38 to-[#160E12]/80"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 z-10 pointer-events-none bg-gradient-to-tr from-[#3B1E2A]/45 via-transparent to-[#F4A6B8]/18"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 z-10 pointer-events-none bg-[radial-gradient(ellipse_at_center,rgba(24,14,18,0.48)_0%,rgba(24,14,18,0.22)_52%,rgba(16,9,13,0.68)_100%)]"
      />

      {/* Centered Hero Copy & Actions */}
      <div className="relative z-20 max-w-4xl mx-auto px-5 sm:px-8 lg:px-10 text-center pt-28 pb-24">
        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-6 sm:space-y-7"
          >
            {/* Refined Editorial Kicker */}
            <div className="inline-flex items-center justify-center gap-3.5 text-xs sm:text-[13px] font-medium tracking-[0.16em] text-[#FFE2BE]">
              <span aria-hidden="true" className="w-7 sm:w-10 h-px bg-[#FFD6A5]/70" />
              <span>{active.badge}</span>
              <span aria-hidden="true" className="w-7 sm:w-10 h-px bg-[#FFD6A5]/70" />
            </div>

            {/* Display Headline */}
            <h1 className="font-serif text-[clamp(2.35rem,5vw,4.5rem)] font-semibold tracking-tight text-white leading-[1.1] text-balance drop-shadow-[0_2px_18px_rgba(0,0,0,0.45)]">
              {active.title}
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg md:text-xl text-[#FFF8F3]/92 font-normal max-w-2xl mx-auto leading-relaxed tracking-[0.01em] drop-shadow-[0_1px_10px_rgba(0,0,0,0.4)]">
              {active.subtitle}
            </p>

            {/* Clean Primary & Secondary CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-2">
              <button
                id="hero-plan-event-cta"
                type="button"
                onClick={onOpenBooking}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#F4A6B8] hover:bg-[#ec93a8] active:bg-[#e17f96] text-[#352628] font-semibold px-7 py-3.5 rounded-full text-[15px] transition-all duration-200 shadow-[0_8px_28px_rgba(244,166,184,0.32)] hover:shadow-[0_12px_32px_rgba(244,166,184,0.42)] hover:-translate-y-0.5 active:translate-y-0 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#2B1D21]"
              >
                <Calendar className="w-4 h-4 text-[#352628] shrink-0" />
                <span>Plan Your Event</span>
                <ArrowRight className="w-4 h-4 text-[#352628] shrink-0" />
              </button>

              <button
                id="hero-explore-work-cta"
                type="button"
                onClick={onExploreWork}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white/12 hover:bg-white/22 active:bg-white/28 text-white font-medium px-7 py-3.5 rounded-full text-[15px] transition-all duration-200 border border-white/35 backdrop-blur-md whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4A6B8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#2B1D21]"
              >
                <span>Explore Our Work</span>
              </button>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Carousel Navigation Arrows */}
      <button
        id="hero-carousel-prev"
        type="button"
        onClick={prevSlide}
        aria-label="Previous slide"
        className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-30 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#1C1216]/35 hover:bg-[#1C1216]/60 text-white backdrop-blur-md border border-white/25 flex items-center justify-center transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4A6B8]"
      >
        <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
      </button>

      <button
        id="hero-carousel-next"
        type="button"
        onClick={nextSlide}
        aria-label="Next slide"
        className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-30 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#1C1216]/35 hover:bg-[#1C1216]/60 text-white backdrop-blur-md border border-white/25 flex items-center justify-center transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4A6B8]"
      >
        <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
      </button>

      {/* Carousel Bottom Slide Indicator Controls */}
      <div className="absolute bottom-7 sm:bottom-9 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2">
        {slides.map((slide, index) => (
          <button
            key={slide.id}
            type="button"
            onClick={() => setCurrentSlide(index)}
            aria-label={`Go to slide ${index + 1}`}
            aria-current={index === currentSlide ? 'true' : 'false'}
            className="p-1.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4A6B8] rounded-full"
          >
            <span
              className={`block transition-all duration-300 rounded-full ${
                index === currentSlide
                  ? 'w-9 h-2 bg-[#F4A6B8] shadow-[0_0_12px_rgba(244,166,184,0.6)]'
                  : 'w-2 h-2 bg-white/55 hover:bg-white/90'
              }`}
            />
          </button>
        ))}
      </div>
    </section>
  );
};
