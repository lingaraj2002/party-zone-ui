import React from 'react';
import { Sparkles, ArrowRight, CheckCircle2 } from 'lucide-react';
import websiteContent from '../data/websiteContent.json';

interface AboutSectionProps {
  onLearnMoreServices: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onLearnMoreServices }) => {
  const about = websiteContent.about;
  const company = websiteContent.companyAndContact;
  return (
    <section id="about" className="py-20 lg:py-28 relative bg-[#FFF8F3] overflow-hidden">
      {/* Soft Background Atmosphere */}
      <div className="absolute top-1/3 -left-32 w-80 h-80 bg-[#F4A6B8]/15 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-10 -right-32 w-80 h-80 bg-[#FFD6A5]/20 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left-Hand Side: Studio & Event Showcase Image */}
          <div className="lg:col-span-6">
            <div className="relative rounded-3xl overflow-hidden shadow-xl border-4 border-white aspect-4/3 sm:aspect-5/4 max-w-xl mx-auto lg:max-w-none">
              <img
                src={about.image}
                alt={`${company.brandName} boutique event setup with candlelit floral tablescape`}
                className="w-full h-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-4 left-5 right-5 text-white">
                <span className="text-xs uppercase tracking-widest font-semibold text-[#FFD6A5]">
                  {company.brandName} Studio
                </span>
                <p className="font-serif text-base sm:text-lg font-medium text-white/95 mt-0.5">
                  {about.caption}
                </p>
              </div>
            </div>
          </div>

          {/* Right-Hand Side: Company Description */}
          <div className="lg:col-span-6 space-y-6 text-left">
            {/* Subtle Eyebrow Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F4A6B8]/15 border border-[#F4A6B8]/30 text-xs font-semibold uppercase tracking-wider text-[#4A3F3F]">
              <Sparkles className="w-3.5 h-3.5 text-[#F4A6B8]" />
              <span>{about.badge}</span>
            </div>

            {/* Section Headline */}
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#4A3F3F] tracking-tight leading-tight">
              {about.headline}
            </h2>

            {/* Narrative Description */}
            <div className="space-y-4 text-sm sm:text-base text-[#7A6F6E] leading-relaxed">
              <p>
                {about.leadParagraph}
              </p>
              <p>
                {about.secondaryParagraph}
              </p>
            </div>

            {/* Key Value Points */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs sm:text-sm font-medium text-[#4A3F3F]">
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#F4A6B8] shrink-0" />
                <span>Bespoke Design & Florals</span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#F4A6B8] shrink-0" />
                <span>End-to-End Coordination</span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#F4A6B8] shrink-0" />
                <span>Curated Premier Vendors</span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#F4A6B8] shrink-0" />
                <span>Stress-Free Experience</span>
              </div>
            </div>

            {/* Action Link */}
            <div className="pt-3">
              <button
                id="about-explore-services-btn"
                onClick={onLearnMoreServices}
                className="inline-flex items-center gap-2 bg-[#F4A6B8] hover:bg-[#eb92a6] text-[#4A3F3F] font-semibold px-6 py-3 rounded-full text-sm transition-all duration-300 shadow-sm hover:shadow-md hover:-translate-y-0.5 active:translate-y-0"
              >
                <span>Explore Our Services</span>
                <ArrowRight className="w-4 h-4 text-[#4A3F3F]" />
              </button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
