import React from 'react';
import { Phone, Award, Calendar, MessageCircle } from 'lucide-react';
import { COLLEGE_INFO } from '../data/kcjcData';

interface StickyBarProps {
  onOpenAdmissionModal: () => void;
  onOpenCampusVisitModal: () => void;
}

export const QuickEnquiryDrawer: React.FC<StickyBarProps> = ({
  onOpenAdmissionModal,
  onOpenCampusVisitModal
}) => {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-[#0B1F4D]/95 backdrop-blur-md border-t border-[#F4B400]/30 p-2.5 lg:hidden shadow-2xl">
      <div className="flex items-center gap-2 max-w-md mx-auto">
        <a
          href={`tel:${COLLEGE_INFO.admissionHelpline}`}
          className="flex-1 py-2.5 px-2 bg-white/10 hover:bg-white/15 text-[#EAF3FF] font-bold text-xs rounded-xl border border-white/10 flex items-center justify-center gap-1.5 focus:outline-none focus:ring-2 focus:ring-[#F4B400]"
          aria-label={`Call Admission Helpline at ${COLLEGE_INFO.admissionHelpline}`}
        >
          <Phone className="w-3.5 h-3.5 text-[#F4B400]" aria-hidden="true" />
          <span>Call Helpline</span>
        </a>

        <button
          type="button"
          onClick={onOpenAdmissionModal}
          className="flex-1 py-2.5 px-2 bg-gradient-to-r from-[#F4B400] to-[#FFD76A] text-[#0B1F4D] font-extrabold text-xs rounded-xl shadow flex items-center justify-center gap-1.5 uppercase tracking-wide focus:outline-none focus:ring-2 focus:ring-[#F4B400]"
          aria-label="Apply for Admissions 2026"
        >
          <Award className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Apply 2026</span>
        </button>

        <button
          type="button"
          onClick={onOpenCampusVisitModal}
          className="p-2.5 bg-white/10 text-[#EAF3FF] rounded-xl border border-white/10 hover:bg-white/15 focus:outline-none focus:ring-2 focus:ring-[#F4B400]"
          title="Schedule Campus Visit"
          aria-label="Schedule Campus Visit"
        >
          <Calendar className="w-4 h-4 text-[#F4B400]" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
};
