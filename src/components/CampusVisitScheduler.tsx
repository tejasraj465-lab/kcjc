import React, { useState, useEffect } from 'react';
import { Calendar, Clock, MapPin, CheckCircle2, X } from 'lucide-react';
import { COLLEGE_INFO } from '../data/kcjcData';
import { sendToWhatsApp } from '../utils/whatsapp';

interface VisitProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CampusVisitScheduler: React.FC<VisitProps> = ({ isOpen, onClose }) => {
  const [parentName, setParentName] = useState('');
  const [mobile, setMobile] = useState('');
  const [visitDate, setVisitDate] = useState('');
  const [preferredTime, setPreferredTime] = useState('10:00 AM');
  const [isBooked, setIsBooked] = useState(false);

  // Close modal on Escape key press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleBooking = (e: React.FormEvent) => {
    e.preventDefault();
    setIsBooked(true);

    const message = [
      '*Campus & Hostel Tour Request - KCJC*',
      `Parent Name: ${parentName}`,
      `Mobile Number: ${mobile}`,
      `Preferred Date: ${visitDate}`,
      `Preferred Time Slot: ${preferredTime}`,
      `Campus Location: ${COLLEGE_INFO.campusAddress}`,
    ].join('\n');
    sendToWhatsApp(message);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B1F4D]/80 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="visit-modal-title"
    >
      <div
        className="bg-white border-2 border-[#F4B400]/40 rounded-2xl w-full max-w-md overflow-hidden shadow-2xl text-[#333333]"
        onClick={(e) => e.stopPropagation()}
      >
        
        <div className="bg-gradient-to-r from-[#0B1F4D] to-[#12306D] p-5 border-b border-[#1C3B7A] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Calendar className="w-5 h-5 text-[#F4B400]" aria-hidden="true" />
            <h3 id="visit-modal-title" className="text-base font-extrabold text-white">
              Schedule Guided Campus & Hostel Tour
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1 text-[#C9D8F0] hover:text-white focus:outline-none focus:ring-2 focus:ring-[#F4B400] rounded-lg"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6">
          {!isBooked ? (
            <form onSubmit={handleBooking} className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-[#4A4A4A]">Parent Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. M. Venkat Rao"
                  value={parentName}
                  onChange={(e) => setParentName(e.target.value)}
                  className="w-full bg-[#EAF3FF] border border-[#D7E3F4] rounded-lg px-3 py-2 text-xs text-[#333333] focus:outline-none focus:border-[#F4B400]"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-[#4A4A4A]">Mobile Number *</label>
                <input
                  type="tel"
                  required
                  placeholder="WhatsApp Mobile Number"
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value)}
                  className="w-full bg-[#EAF3FF] border border-[#D7E3F4] rounded-lg px-3 py-2 text-xs text-[#333333] focus:outline-none focus:border-[#F4B400]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-[#4A4A4A]">Preferred Date *</label>
                  <input
                    type="date"
                    required
                    value={visitDate}
                    onChange={(e) => setVisitDate(e.target.value)}
                    className="w-full bg-[#EAF3FF] border border-[#D7E3F4] rounded-lg px-3 py-2 text-xs text-[#333333] focus:outline-none focus:border-[#F4B400]"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-[#4A4A4A]">Preferred Time Slot</label>
                  <select
                    value={preferredTime}
                    onChange={(e) => setPreferredTime(e.target.value)}
                    className="w-full bg-[#EAF3FF] border border-[#D7E3F4] rounded-lg px-3 py-2 text-xs text-[#333333] focus:outline-none focus:border-[#F4B400]"
                  >
                    <option value="10:00 AM">10:00 AM (Morning Session)</option>
                    <option value="02:00 PM">02:00 PM (Afternoon Session)</option>
                    <option value="05:00 PM">05:00 PM (Evening Tour)</option>
                  </select>
                </div>
              </div>

              <div className="p-3 bg-[#EAF3FF] rounded-xl border border-[#D7E3F4] text-xs text-[#333333] space-y-1">
                <div className="font-bold text-[#0B1F4D]">Campus Location:</div>
                <div>{COLLEGE_INFO.campusAddress}</div>
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-[#F4B400] hover:bg-[#FFD76A] text-[#0B1F4D] font-bold text-xs uppercase tracking-wider rounded-xl transition-all shadow"
              >
                Confirm Campus Visit Appointment
              </button>
            </form>
          ) : (
            <div className="text-center py-6 space-y-3">
              <CheckCircle2 className="w-12 h-12 text-[#F4B400] mx-auto" />
              <h4 className="text-lg font-bold text-white">Visit Appointment Confirmed!</h4>
              <p className="text-xs text-[#555555]">
                We look forward to welcoming <strong>{parentName}</strong> to our Nellore campus on <strong>{visitDate}</strong> at <strong>{preferredTime}</strong>.
              </p>
              <button
                onClick={onClose}
                className="w-full py-2.5 bg-[#0B1F4D] text-[#F4B400] font-bold text-xs rounded-xl"
              >
                Done
              </button>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
