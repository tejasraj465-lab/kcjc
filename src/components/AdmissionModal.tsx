import React, { useState, useEffect } from 'react';
import { X, Award, CheckCircle2 } from 'lucide-react';
import { StreamType } from '../types';
import { sendToWhatsApp } from '../utils/whatsapp';

interface AdmissionModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AdmissionModal: React.FC<AdmissionModalProps> = ({ isOpen, onClose }) => {
  const [step, setStep] =('form') as any;
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [studentName, setStudentName] = useState('');
  const [parentName, setParentName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [stream, setStream] = useState<StreamType>('MPC');
  const [facility, setFacility] = useState<'Day Scholar' | 'Residential Hostel'>('Day Scholar');
  const [hometown, setHometown] = useState('Nellore');
  const [registrationCode, setRegistrationCode] = useState('');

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    const code = `KCJC-2026-${stream}-${randomNum}`;
    setRegistrationCode(code);
    setIsSubmitted(true);

    const message = [
      '*Admission Enquiry - KCJC 2026-27*',
      `Reference No: ${code}`,
      `Student Name: ${studentName}`,
      `Parent/Guardian Name: ${parentName}`,
      `Contact Mobile: ${mobileNumber}`,
      `Hometown/Location: ${hometown || 'Nellore'}`,
      `Preferred Stream: ${stream}`,
      `Admission Type: ${facility}`,
    ].join('\n');
    sendToWhatsApp(message);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B1F4D]/80 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="admission-modal-title"
    >
      <div
        className="bg-white border border-[#D7E3F4] rounded-2xl w-full max-w-lg overflow-hidden shadow-2xl text-[#333333] relative"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Modal Header */}
        <div className="bg-[#0B1F4D] p-5 border-b border-[#1C3B7A] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Award className="w-5 h-5 text-[#F4B400]" aria-hidden="true" />
            <div>
              <h3 id="admission-modal-title" className="text-base font-bold text-white">
                Admission Enquiry Form 2026-27
              </h3>
              <p className="text-[11px] text-[#F4B400]">
                Krishna Chaitanya Junior College • Nellore
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded-lg text-[#C9D8F0] hover:text-white hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-[#F4B400]"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6">
          {!isSubmitted ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-[#4A4A4A]">
                    Student Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Enter student name"
                    value={studentName}
                    onChange={(e) => setStudentName(e.target.value)}
                    className="w-full bg-[#EAF3FF] border border-[#D7E3F4] rounded-lg px-3 py-2 text-xs text-[#333333] focus:outline-none focus:border-[#F4B400]"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-[#4A4A4A]">
                    Parent / Guardian Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Enter parent name"
                    value={parentName}
                    onChange={(e) => setParentName(e.target.value)}
                    className="w-full bg-[#EAF3FF] border border-[#D7E3F4] rounded-lg px-3 py-2 text-xs text-[#333333] focus:outline-none focus:border-[#F4B400]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-[#4A4A4A]">
                    Contact Mobile Number *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="10-digit mobile number"
                    value={mobileNumber}
                    onChange={(e) => setMobileNumber(e.target.value)}
                    className="w-full bg-[#EAF3FF] border border-[#D7E3F4] rounded-lg px-3 py-2 text-xs text-[#333333] focus:outline-none focus:border-[#F4B400]"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-[#4A4A4A]">
                    Hometown / Location
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Nellore, Gudur, Kavali"
                    value={hometown}
                    onChange={(e) => setHometown(e.target.value)}
                    className="w-full bg-[#EAF3FF] border border-[#D7E3F4] rounded-lg px-3 py-2 text-xs text-[#333333] focus:outline-none focus:border-[#F4B400]"
                  />
                </div>
              </div>

              {/* Stream & Facility Select */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-[#4A4A4A]">
                    Preferred Stream *
                  </label>
                  <select
                    value={stream}
                    onChange={(e) => setStream(e.target.value as StreamType)}
                    className="w-full bg-[#EAF3FF] border border-[#D7E3F4] rounded-lg px-3 py-2 text-xs text-[#333333] focus:outline-none focus:border-[#F4B400]"
                  >
                    <option value="MPC">MPC (Maths, Physics, Chem)</option>
                    <option value="BiPC">BiPC (Biology, Physics, Chem)</option>
                    <option value="MEC">MEC (Maths, Econ, Commerce)</option>
                    <option value="CEC">CEC (Civics, Econ, Commerce)</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-[#4A4A4A]">
                    Admission Type
                  </label>
                  <select
                    value={facility}
                    onChange={(e) => setFacility(e.target.value as any)}
                    className="w-full bg-[#EAF3FF] border border-[#D7E3F4] rounded-lg px-3 py-2 text-xs text-[#333333] focus:outline-none focus:border-[#F4B400]"
                  >
                    <option value="Day Scholar">Day Scholar</option>
                    <option value="Residential Hostel">Residential Hostel</option>
                  </select>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-gradient-to-r from-[#F4B400] to-[#FFD76A] text-[#0B1F4D] font-bold text-xs uppercase tracking-wider rounded-xl shadow hover:brightness-105 transition-all mt-2"
              >
                Submit Admission Enquiry
              </button>
            </form>
          ) : (
            <div className="text-center space-y-4 py-4">
              <div className="w-14 h-14 bg-[#F4B400]/15 text-[#F4B400] rounded-full flex items-center justify-center mx-auto border border-[#F4B400]/30">
                <CheckCircle2 className="w-8 h-8" />
              </div>

              <h4 className="text-lg font-bold text-white">
                Enquiry Submitted Successfully!
              </h4>

              <div className="bg-[#EAF3FF] p-4 rounded-xl border border-[#D7E3F4] text-left space-y-2">
                <div className="text-xs text-[#555555]">Reference Number:</div>
                <div className="text-base font-mono font-bold text-[#0B1F4D]">
                  {registrationCode}
                </div>
                <div className="text-xs text-[#555555] pt-1 border-t border-[#D7E3F4]">
                  Student: <strong>{studentName}</strong> ({stream} Stream)
                </div>
              </div>

              <p className="text-xs text-[#555555] leading-relaxed">
                Thank you for inquiring. Our admissions team from Krishna Chaitanya Junior College, Nellore will contact you shortly.
              </p>

              <button
                type="button"
                onClick={onClose}
                className="w-full py-2.5 bg-[#0B1F4D] hover:bg-[#102A5C] text-[#F4B400] font-bold text-xs rounded-xl border border-[#1C3B7A]"
              >
                Close Window
              </button>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
