import React from 'react';
import { Sparkles, Instagram, Facebook, MapPin, Phone, Mail, ExternalLink, MessageCircle } from 'lucide-react';
import websiteContent from '../data/websiteContent.json';

interface FooterProps {
  onQuickNav: (sectionId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onQuickNav }) => {
  const currentYear = new Date().getFullYear();
  const contact = websiteContent.companyAndContact;

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'services', label: 'Services' },
    { id: 'gallery', label: 'Gallery' },
    { id: 'contact', label: 'Inquire' },
  ];

  return (
    <footer className="bg-[#4A3F3F] text-[#FFF8F3] pt-14 pb-8 border-t border-[#F4A6B8]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Simple Grid: Info & Address on Left, Map on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 pb-12 border-b border-white/10">
          
          {/* Left Column: Brand, Quick Nav, and Address Details */}
          <div className="lg:col-span-6 space-y-6">
            {/* Brand Logo & Tagline */}
            <div>
              <div className="flex items-center gap-2.5 mb-2">
                <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#F4A6B8] via-[#FFD6A5] to-[#CDB4DB] p-0.5 flex items-center justify-center">
                  <div className="w-full h-full bg-[#4A3F3F] rounded-full flex items-center justify-center">
                    <Sparkles className="w-3.5 h-3.5 text-[#F4A6B8]" />
                  </div>
                </div>
                <span className="font-serif text-2xl font-bold tracking-tight text-[#FFF8F3]">
                  {contact.brandName}
                </span>
              </div>
              <p className="text-sm text-[#FFF8F3]/70 max-w-md leading-relaxed">
                {contact.description}
              </p>
            </div>

            {/* Address & Contact Info */}
            <div className="space-y-2.5 text-sm text-[#FFF8F3]/85">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#F4A6B8] shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-white">Studio Address:</span>{' '}
                  <span>{contact.address.formatted}</span>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#FFD6A5] shrink-0" />
                <div>
                  <span className="font-semibold text-white">Phone:</span>{' '}
                  <a href={`tel:${contact.phoneRaw}`} className="hover:text-[#FFD6A5] transition-colors">
                    {contact.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <MessageCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                <div>
                  <span className="font-semibold text-white">WhatsApp:</span>{' '}
                  <a href={contact.whatsappUrl} target="_blank" rel="noreferrer" className="hover:text-emerald-300 transition-colors">
                    {contact.whatsappNo}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#CDB4DB] shrink-0" />
                <div>
                  <span className="font-semibold text-white">Email:</span>{' '}
                  <a href={`mailto:${contact.email}`} className="hover:text-[#CDB4DB] transition-colors">
                    {contact.email}
                  </a>
                </div>
              </div>
            </div>

            {/* Quick Navigation Links */}
            <nav aria-label="Footer Navigation" className="pt-1">
              <ul className="flex flex-wrap items-center gap-5 text-sm text-[#FFF8F3]/80">
                {navLinks.map((link) => (
                  <li key={link.id}>
                    <button
                      onClick={() => onQuickNav(link.id)}
                      className="hover:text-[#F4A6B8] transition-colors cursor-pointer"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Social Icons */}
            <div className="flex items-center gap-3 pt-1">
              <a
                href={contact.instagramUrl}
                target="_blank"
                rel="noreferrer"
                aria-label={`Instagram ${contact.instagramId}`}
                title={`Instagram: ${contact.instagramId}`}
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-[#F4A6B8] text-[#FFF8F3] hover:text-[#4A3F3F] flex items-center justify-center transition-all duration-300"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={contact.pinterestUrl}
                target="_blank"
                rel="noreferrer"
                aria-label={`Pinterest ${contact.pinterestId}`}
                title={`Pinterest: ${contact.pinterestId}`}
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-[#FFD6A5] text-[#FFF8F3] hover:text-[#4A3F3F] flex items-center justify-center transition-all duration-300 text-xs font-serif font-bold"
              >
                P
              </a>
              <a
                href={contact.facebookUrl}
                target="_blank"
                rel="noreferrer"
                aria-label={`Facebook ${contact.facebookId}`}
                title={`Facebook: ${contact.facebookId}`}
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-[#CDB4DB] text-[#FFF8F3] hover:text-[#4A3F3F] flex items-center justify-center transition-all duration-300"
              >
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Right Column: Clean Interactive Map */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs uppercase font-bold tracking-wider text-[#FFD6A5] flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#F4A6B8]" />
                  Find Our Studio
                </span>
                <a
                  href={contact.map.directUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-xs text-[#FFF8F3]/70 hover:text-[#F4A6B8] transition-colors"
                >
                  <span>Open in Maps</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>

              {/* Map Container with Subtle Border */}
              <div className="relative w-full h-52 sm:h-56 rounded-2xl overflow-hidden border border-white/15 shadow-md bg-[#3c3333]">
                <iframe
                  title="Studio Location Map"
                  src={contact.map.embedUrl}
                  width="100%"
                  height="100%"
                  className="w-full h-full border-0 filter contrast-95 opacity-90 hover:opacity-100 transition-opacity"
                  loading="lazy"
                  allowFullScreen
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
            
            <p className="text-[11px] text-[#FFF8F3]/50 mt-2">
              Serving Santa Barbara, Montecito, Los Angeles, and destination venues worldwide.
            </p>
          </div>

        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-6 text-center text-xs text-[#FFF8F3]/50">
          <p>© {currentYear} Aura & Bloom Event Planning. All rights reserved.</p>
        </div>

      </div>
    </footer>
  );
};
