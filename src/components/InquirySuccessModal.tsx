import React from 'react';
import { Sparkles, CheckCircle2, Calendar, Phone, Mail, X, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { EventInquiryData } from '../types';

interface InquirySuccessModalProps {
  inquiry: EventInquiryData | null;
  onClose: () => void;
}

export const InquirySuccessModal: React.FC<InquirySuccessModalProps> = ({
  inquiry,
  onClose
}) => {
  if (!inquiry) return null;

  const referenceCode = `AB-${Math.floor(10000 + Math.random() * 90000)}`;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 15 }}
        transition={{ duration: 0.3 }}
        onClick={(e) => e.stopPropagation()}
        className="relative max-w-lg w-full bg-[#FFF8F3] rounded-3xl p-6 sm:p-8 border-2 border-[#F4A6B8]/50 shadow-2xl text-center space-y-6"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/80 backdrop-blur-xs text-[#4A3F3F] hover:bg-white flex items-center justify-center shadow-xs transition-transform hover:scale-105"
          aria-label="Close Confirmation"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Celebratory Icon */}
        <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-[#F4A6B8] via-[#FFD6A5] to-[#CDB4DB] p-1 mx-auto shadow-md">
          <div className="w-full h-full bg-[#FFF8F3] rounded-full flex items-center justify-center">
            <CheckCircle2 className="w-8 h-8 text-[#d97c92]" />
          </div>
        </div>

        {/* Heading */}
        <div className="space-y-1">
          <span className="text-xs uppercase tracking-widest font-bold text-[#d97c92]">
            Inquiry Received
          </span>
          <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#4A3F3F]">
            We Can't Wait to Celebrate with You!
          </h3>
          <p className="text-xs sm:text-sm text-[#7A6F6E]">
            Thank you, <span className="font-bold text-[#4A3F3F]">{inquiry.name}</span>. Our lead creative director will review your event vision and contact you within 24 hours.
          </p>
        </div>

        {/* Reference & Details Card */}
        <div className="p-4 rounded-2xl bg-white border border-[#F4A6B8]/30 text-left space-y-3 text-xs text-[#4A3F3F]">
          <div className="flex items-center justify-between pb-2 border-b border-[#F4A6B8]/15">
            <span className="text-[#7A6F6E] font-medium">Inquiry Reference:</span>
            <span className="font-mono font-bold text-[#4A3F3F] bg-[#FFF0F3] px-2.5 py-0.5 rounded-full border border-[#F4A6B8]/30">
              {referenceCode}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2 text-xs">
            <div>
              <span className="text-[10px] uppercase font-bold text-[#7A6F6E] block">Event Type</span>
              <span className="font-semibold">{inquiry.eventType}</span>
            </div>
            <div>
              <span className="text-[10px] uppercase font-bold text-[#7A6F6E] block">Guest Count</span>
              <span className="font-semibold">{inquiry.guestCount || 'To Be Finalized'}</span>
            </div>
            {inquiry.eventDate && (
              <div>
                <span className="text-[10px] uppercase font-bold text-[#7A6F6E] block">Target Date</span>
                <span className="font-semibold">{inquiry.eventDate}</span>
              </div>
            )}
            {inquiry.budget && (
              <div>
                <span className="text-[10px] uppercase font-bold text-[#7A6F6E] block">Target Budget</span>
                <span className="font-semibold">{inquiry.budget}</span>
              </div>
            )}
          </div>
        </div>

        {/* Next Steps Guide */}
        <div className="p-3.5 rounded-2xl bg-[#F7F2FA] border border-[#CDB4DB]/30 text-left space-y-1.5 text-xs text-[#4A3F3F]">
          <div className="font-bold flex items-center gap-1.5 text-[#9c7cb3]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>What happens next?</span>
          </div>
          <p className="text-[11px] text-[#7A6F6E] leading-relaxed">
            1. We review date availability and your venue preferences.<br />
            2. We send you a personalized mood board draft & calendar invite.<br />
            3. Enjoy a 30-minute complimentary design consultation!
          </p>
        </div>

        {/* Action Button */}
        <button
          onClick={onClose}
          className="w-full py-3.5 rounded-full bg-[#4A3F3F] hover:bg-[#332b2b] text-[#FFF8F3] font-bold text-sm transition-all shadow-md"
        >
          Return to Aura & Bloom
        </button>

      </motion.div>
    </div>
  );
};
