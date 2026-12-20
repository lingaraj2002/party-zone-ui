import React, { useState, useEffect } from 'react';
import { 
  Send, 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  MessageSquareHeart,
  MessageCircle
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { EventInquiryData } from '../types';
import websiteContent from '../data/websiteContent.json';

interface ContactSectionProps {
  prefillData?: Partial<EventInquiryData>;
  onInquirySubmitted: (data: EventInquiryData) => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ 
  prefillData, 
  onInquirySubmitted 
}) => {
  const contact = websiteContent.companyAndContact;
  const [formData, setFormData] = useState<EventInquiryData>({
    name: '',
    phone: '',
    email: '',
    eventType: 'Wedding',
    eventDate: '',
    guestCount: '',
    budget: '',
    styleVibe: '',
    selectedAddons: [],
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (prefillData) {
      setFormData((prev) => ({
        ...prev,
        ...prefillData
      }));
    }
  }, [prefillData]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (formErrors[name]) {
      setFormErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const validate = () => {
    const errors: Record<string, string> = {};
    if (!formData.name.trim()) errors.name = 'Please enter your name';
    if (!formData.phone.trim()) errors.phone = 'Phone number is required';
    if (!formData.email.trim() || !formData.email.includes('@')) errors.email = 'Valid email is required';
    if (!formData.eventDate.trim()) errors.eventDate = 'Event date is required';
    if (!formData.message.trim()) errors.message = 'Please share your ideas with us';
    return errors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errors = validate();
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#F4A6B8', '#CDB4DB', '#FFD6A5', '#FFF8F3']
        });
      } catch (err) {
        // Safe fallback
      }
      onInquirySubmitted(formData);
    }, 600);
  };

  return (
    <section id="contact" className="py-20 lg:py-28 relative bg-[#FFF8F3] overflow-hidden">
      {/* Soft Background Accents */}
      <div className="absolute top-10 left-1/3 w-[500px] h-[500px] bg-[#F4A6B8]/15 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-[#CDB4DB]/15 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#F4A6B8]/20 border border-[#F4A6B8]/40 text-xs font-semibold uppercase tracking-wider text-[#4A3F3F] mb-3">
            <MessageSquareHeart className="w-3.5 h-3.5 text-[#F4A6B8]" />
            <span>Contact & Inquiries</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#4A3F3F] tracking-tight">
            Let's Plan Something Beautiful
          </h2>
          <p className="text-[#7A6F6E] text-base sm:text-lg mt-3">
            Share your celebration details with us and our team will get in touch to bring your ideas to life.
          </p>
        </div>

        {/* Two-Column Simple Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          
          {/* Left Column: Direct Contact Info */}
          <div className="lg:col-span-5">
            <div className="bg-white/90 backdrop-blur-md rounded-3xl p-6 sm:p-8 border border-[#F4A6B8]/30 shadow-md space-y-6">
              <div>
                <h3 className="font-serif text-2xl font-bold text-[#4A3F3F]">
                  Our Studio & Concierge
                </h3>
                <p className="text-sm text-[#7A6F6E] mt-1.5 leading-relaxed">
                  We look forward to hearing about your upcoming event and designing an unforgettable celebration.
                </p>
              </div>

              <div className="space-y-3.5 pt-1">
                {/* Phone Call */}
                <a
                  href={`tel:${contact.phoneRaw}`}
                  className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-[#FFF8F3] border border-[#F4A6B8]/20 hover:border-[#F4A6B8] transition-colors group"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#F4A6B8]/20 text-[#4A3F3F] flex items-center justify-center shrink-0 group-hover:bg-[#F4A6B8] transition-colors">
                    <Phone className="w-4 h-4 text-[#4A3F3F]" />
                  </div>
                  <div>
                    <span className="text-[11px] uppercase font-bold text-[#7A6F6E] block">Phone Inquiries</span>
                    <span className="text-sm font-bold text-[#4A3F3F]">{contact.phone}</span>
                  </div>
                </a>

                {/* WhatsApp Chat */}
                <a
                  href={contact.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-[#FFF8F3] border border-emerald-200/50 hover:border-emerald-400 transition-colors group"
                >
                  <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center shrink-0 group-hover:bg-emerald-200 transition-colors">
                    <MessageCircle className="w-4 h-4 text-emerald-800" />
                  </div>
                  <div>
                    <span className="text-[11px] uppercase font-bold text-[#7A6F6E] block">WhatsApp Chat</span>
                    <span className="text-sm font-bold text-[#4A3F3F]">{contact.whatsappNo}</span>
                  </div>
                </a>

                {/* Email Address */}
                <a
                  href={`mailto:${contact.email}`}
                  className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-[#FFF8F3] border border-[#CDB4DB]/20 hover:border-[#CDB4DB] transition-colors group"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#CDB4DB]/30 text-[#4A3F3F] flex items-center justify-center shrink-0 group-hover:bg-[#CDB4DB] transition-colors">
                    <Mail className="w-4 h-4 text-[#4A3F3F]" />
                  </div>
                  <div>
                    <span className="text-[11px] uppercase font-bold text-[#7A6F6E] block">Email Address</span>
                    <span className="text-sm font-bold text-[#4A3F3F]">{contact.email}</span>
                  </div>
                </a>

                {/* Studio Location */}
                <div className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-[#FFF8F3] border border-[#FFD6A5]/30">
                  <div className="w-10 h-10 rounded-xl bg-[#FFD6A5]/40 text-[#4A3F3F] flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4 text-[#4A3F3F]" />
                  </div>
                  <div>
                    <span className="text-[11px] uppercase font-bold text-[#7A6F6E] block">Studio Location</span>
                    <span className="text-sm font-bold text-[#4A3F3F]">
                      {contact.address.street}<br />{contact.address.serviceArea}
                    </span>
                  </div>
                </div>

                {/* Studio Hours */}
                <div className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-[#FFF8F3] border border-[#F4A6B8]/20">
                  <div className="w-10 h-10 rounded-xl bg-[#FFF0F3] text-[#4A3F3F] flex items-center justify-center shrink-0">
                    <Clock className="w-4 h-4 text-[#4A3F3F]" />
                  </div>
                  <div>
                    <span className="text-[11px] uppercase font-bold text-[#7A6F6E] block">Studio Hours</span>
                    <span className="text-xs sm:text-sm font-semibold text-[#4A3F3F]">
                      {contact.studioHours.days}<br />{contact.studioHours.note}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Simple Inquiry Form with the 6 Requested Fields */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-3xl p-6 sm:p-9 border-2 border-[#F4A6B8]/40 shadow-xl relative">
              
              <div className="mb-6">
                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#4A3F3F]">
                  Send an Inquiry
                </h3>
                <p className="text-xs sm:text-sm text-[#7A6F6E] mt-1">
                  Please fill out the details below and we'll reply promptly.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
                
                {/* 1. Name & 2. Phone Number */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs uppercase font-bold tracking-wider text-[#4A3F3F] mb-1.5">
                      Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      id="inquiry-name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your Full Name"
                      className={`w-full px-4 py-3 rounded-2xl bg-[#FFF8F3] border text-sm text-[#4A3F3F] placeholder-[#7A6F6E]/50 focus:outline-none focus:ring-2 focus:ring-[#F4A6B8] transition-all ${
                        formErrors.name ? 'border-red-400 bg-red-50/20' : 'border-[#F4A6B8]/30'
                      }`}
                    />
                    {formErrors.name && (
                      <p className="text-[11px] text-red-500 mt-1">{formErrors.name}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs uppercase font-bold tracking-wider text-[#4A3F3F] mb-1.5">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      id="inquiry-phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="(555) 000-0000"
                      className={`w-full px-4 py-3 rounded-2xl bg-[#FFF8F3] border text-sm text-[#4A3F3F] placeholder-[#7A6F6E]/50 focus:outline-none focus:ring-2 focus:ring-[#F4A6B8] transition-all ${
                        formErrors.phone ? 'border-red-400 bg-red-50/20' : 'border-[#F4A6B8]/30'
                      }`}
                    />
                    {formErrors.phone && (
                      <p className="text-[11px] text-red-500 mt-1">{formErrors.phone}</p>
                    )}
                  </div>
                </div>

                {/* 3. Email Address & 4. Event Type */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs uppercase font-bold tracking-wider text-[#4A3F3F] mb-1.5">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      id="inquiry-email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="name@example.com"
                      className={`w-full px-4 py-3 rounded-2xl bg-[#FFF8F3] border text-sm text-[#4A3F3F] placeholder-[#7A6F6E]/50 focus:outline-none focus:ring-2 focus:ring-[#F4A6B8] transition-all ${
                        formErrors.email ? 'border-red-400 bg-red-50/20' : 'border-[#F4A6B8]/30'
                      }`}
                    />
                    {formErrors.email && (
                      <p className="text-[11px] text-red-500 mt-1">{formErrors.email}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs uppercase font-bold tracking-wider text-[#4A3F3F] mb-1.5">
                      Event Type *
                    </label>
                    <select
                      name="eventType"
                      id="inquiry-event-type"
                      value={formData.eventType}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-2xl bg-[#FFF8F3] border border-[#F4A6B8]/30 text-sm text-[#4A3F3F] focus:outline-none focus:ring-2 focus:ring-[#F4A6B8] transition-all"
                    >
                      <option value="Wedding">Wedding</option>
                      <option value="Birthday">Birthday</option>
                      <option value="Baby Shower">Baby Shower</option>
                      <option value="Engagement">Engagement</option>
                      <option value="Corporate">Corporate Event</option>
                      <option value="Anniversary">Anniversary</option>
                      <option value="Custom">Other Celebration</option>
                    </select>
                  </div>
                </div>

                {/* 5. Date */}
                <div>
                  <label className="block text-xs uppercase font-bold tracking-wider text-[#4A3F3F] mb-1.5">
                    Date *
                  </label>
                  <input
                    type="date"
                    name="eventDate"
                    id="inquiry-date"
                    value={formData.eventDate}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 rounded-2xl bg-[#FFF8F3] border text-sm text-[#4A3F3F] focus:outline-none focus:ring-2 focus:ring-[#F4A6B8] transition-all ${
                      formErrors.eventDate ? 'border-red-400 bg-red-50/20' : 'border-[#F4A6B8]/30'
                    }`}
                  />
                  {formErrors.eventDate && (
                    <p className="text-[11px] text-red-500 mt-1">{formErrors.eventDate}</p>
                  )}
                </div>

                {/* 6. Tell about ideas */}
                <div>
                  <label className="block text-xs uppercase font-bold tracking-wider text-[#4A3F3F] mb-1.5">
                    Tell About Ideas *
                  </label>
                  <textarea
                    rows={4}
                    name="message"
                    id="inquiry-message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us about your celebration ideas, theme preferences, colors, venue ideas, or any questions..."
                    className={`w-full px-4 py-3 rounded-2xl bg-[#FFF8F3] border text-sm text-[#4A3F3F] placeholder-[#7A6F6E]/50 focus:outline-none focus:ring-2 focus:ring-[#F4A6B8] transition-all ${
                      formErrors.message ? 'border-red-400 bg-red-50/20' : 'border-[#F4A6B8]/30'
                    }`}
                  />
                  {formErrors.message && (
                    <p className="text-[11px] text-red-500 mt-1">{formErrors.message}</p>
                  )}
                </div>

                {/* Submit CTA */}
                <div className="pt-2">
                  <button
                    type="submit"
                    id="submit-inquiry-btn"
                    disabled={isSubmitting}
                    className="w-full py-4 rounded-full bg-[#F4A6B8] hover:bg-[#eb92a6] active:bg-[#e07f95] text-[#4A3F3F] font-bold text-base transition-all duration-300 shadow-md hover:shadow-lg flex items-center justify-center gap-2 cursor-pointer disabled:opacity-75"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-5 h-5 border-2 border-[#4A3F3F] border-t-transparent rounded-full animate-spin" />
                        <span>Sending Inquiry...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4 text-[#4A3F3F]" />
                        <span>Send Inquiry</span>
                      </>
                    )}
                  </button>
                </div>

              </form>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
