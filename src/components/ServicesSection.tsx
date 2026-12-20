import React from 'react';
import { 
  HeartHandshake, 
  Sparkles, 
  Gem, 
  Baby, 
  Building2, 
  PartyPopper, 
  ArrowRight
} from 'lucide-react';
import { SERVICES_DATA } from '../data/eventData';
import { ServiceItem } from '../types';

interface ServicesSectionProps {
  onQuickBook: (serviceId: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ 
  onQuickBook 
}) => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'HeartHandshake': return HeartHandshake;
      case 'Sparkles': return Sparkles;
      case 'Gem': return Gem;
      case 'Baby': return Baby;
      case 'Building2': return Building2;
      case 'PartyPopper': return PartyPopper;
      default: return Sparkles;
    }
  };

  const getBgClass = (bgType: ServiceItem['pastelBg']) => {
    switch (bgType) {
      case 'pink':
        return 'bg-[#FFF0F3] border-[#F4A6B8]/40 hover:border-[#F4A6B8]';
      case 'lavender':
        return 'bg-[#F7F2FA] border-[#CDB4DB]/45 hover:border-[#CDB4DB]';
      case 'peach':
        return 'bg-[#FFF5EB] border-[#FFD6A5]/50 hover:border-[#FFD6A5]';
      case 'cream':
        return 'bg-[#FAF4ED] border-[#E8CCD5]/40 hover:border-[#F4A6B8]';
      default:
        return 'bg-white border-[#F4A6B8]/30';
    }
  };

  return (
    <section id="services" className="py-20 lg:py-28 relative bg-[#FFF8F3] overflow-hidden">
      {/* Decorative Pastel Background Glows */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-[#FFD6A5]/15 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#F4A6B8]/20 border border-[#F4A6B8]/40 text-xs font-semibold uppercase tracking-wider text-[#4A3F3F] mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#F4A6B8]" />
            <span>Curated Event Services</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#4A3F3F] tracking-tight">
            Tailored Experiences For Every Occasion
          </h2>
          <p className="text-[#7A6F6E] text-base sm:text-lg mt-3 max-w-2xl mx-auto">
            From intimate gatherings to lavish celebrations, explore our bespoke event packages designed to deliver effortless elegance.
          </p>
        </div>

        {/* Services Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES_DATA.map((service) => {
            const Icon = getIcon(service.iconName);
            const cardBg = getBgClass(service.pastelBg);

            return (
              <div
                key={service.id}
                className={`rounded-3xl border p-6 flex flex-col justify-between transition-all duration-300 hover:shadow-xl hover:-translate-y-1 group relative ${cardBg}`}
              >
                {/* Popular Pill */}
                {service.popular && (
                  <div className="absolute -top-3.5 right-6 bg-[#F4A6B8] text-[#4A3F3F] text-[11px] font-bold uppercase tracking-wider px-3.5 py-1 rounded-full shadow-xs border border-white">
                    Most Popular
                  </div>
                )}

                <div>
                  {/* Image & Icon Header */}
                  <div className="relative rounded-2xl overflow-hidden aspect-16/10 mb-5 bg-white shadow-xs">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                    <div className="absolute top-3 left-3 w-10 h-10 rounded-xl bg-white/90 backdrop-blur-xs flex items-center justify-center text-[#4A3F3F] shadow-xs border border-[#F4A6B8]/20">
                      <Icon className="w-5 h-5 text-[#4A3F3F]" />
                    </div>
                  </div>

                  {/* Title & Subtitle */}
                  <div className="mb-2">
                    <h3 className="font-serif text-2xl font-bold text-[#4A3F3F] group-hover:text-[#d97c92] transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-xs text-[#7A6F6E] font-medium mt-0.5">
                      {service.subtitle}
                    </p>
                  </div>

                  {/* Description */}
                  <p className="text-sm text-[#7A6F6E] leading-relaxed mb-6">
                    {service.description}
                  </p>
                </div>

                {/* Bottom Row: Starting Price & Inquire CTA */}
                <div className="pt-4 border-t border-[#4A3F3F]/10 flex items-center justify-between gap-3">
                  <div>
                    <span className="text-[10px] uppercase font-semibold text-[#7A6F6E] block tracking-wider">
                      Starting from
                    </span>
                    <span className="font-serif text-xl font-bold text-[#4A3F3F]">
                      {service.startingPrice}
                    </span>
                  </div>

                  <button
                    onClick={() => onQuickBook(service.id)}
                    className="text-xs font-semibold px-5 py-2.5 rounded-full bg-[#4A3F3F] text-[#FFF8F3] hover:bg-[#eb92a6] hover:text-[#4A3F3F] transition-all duration-300 flex items-center gap-1.5 shadow-xs group-hover:bg-[#F4A6B8] group-hover:text-[#4A3F3F]"
                  >
                    <span>Inquire</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

              </div>
            );
          })}
        </div>

        {/* Custom Event Banner */}
        <div className="mt-14 p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-[#F4A6B8]/20 via-[#FFD6A5]/25 to-[#CDB4DB]/20 border border-[#F4A6B8]/30 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center md:text-left">
            <h4 className="font-serif text-xl sm:text-2xl font-bold text-[#4A3F3F]">
              Have a unique custom celebration in mind?
            </h4>
            <p className="text-sm text-[#7A6F6E]">
              We frequently design custom bridal brunches, luxury picnic proposals, and corporate retreat soirées.
            </p>
          </div>
          <button
            onClick={() => onQuickBook('custom')}
            className="shrink-0 bg-[#F4A6B8] hover:bg-[#eb92a6] text-[#4A3F3F] font-semibold px-6 py-3 rounded-full text-sm shadow-xs hover:shadow-md transition-all"
          >
            Request Custom Consultation
          </button>
        </div>

      </div>
    </section>
  );
};
