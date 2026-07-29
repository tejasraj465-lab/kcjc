import React from 'react';
import { motion } from 'motion/react';
import {
  Award,
  ShieldCheck,
  CheckCircle2,
  Calendar,
  ArrowRight,
  MapPin,
  Building2
} from 'lucide-react';
import { COLLEGE_INFO } from '../data/kcjcData';

interface HeroProps {
  onOpenAdmissionModal: () => void;
  onOpenCampusVisitModal: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  onOpenAdmissionModal,
  onOpenCampusVisitModal
}) => {
  return (
    <section className="relative bg-[#0B1F4D] text-white overflow-hidden py-12 lg:py-20 border-b border-[#1C3B7A]">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Column: Clean Institutional Introduction */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Affiliation Badge */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-3.5 py-1.5 text-xs sm:text-sm font-semibold text-[#F4B400] backdrop-blur-md"
            >
              <ShieldCheck className="w-4 h-4 text-[#F4B400]" aria-hidden="true" />
              <span>BIEAP Recognized Junior College • Code: {COLLEGE_INFO.collegeCode}</span>
            </motion.div>

            {/* Main Title */}
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-3xl sm:text-4xl md:text-5xl lg:text-5xl font-black text-white tracking-tight leading-[1.15]"
            >
              Krishna Chaitanya <br className="hidden sm:inline" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F4B400] via-[#FFD76A] to-[#F4B400]">
                Junior College, Nellore
              </span>
            </motion.h1>

            {/* Subheading */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-[#EAF3FF] text-sm sm:text-base md:text-lg font-normal leading-relaxed max-w-2xl"
            >
              Providing quality 2-year Intermediate Education (MPC, BiPC, MEC, CEC) combined with integrated coaching for JEE, NEET, and AP EAMCET in Trunk Road, Nellore.
            </motion.p>

            {/* Factual Feature Highlights */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm text-[#F4F7FD] pt-1"
            >
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#F4B400] shrink-0" aria-hidden="true" />
                <span>State Board (BIEAP) Approved Syllabus</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#F4B400] shrink-0" aria-hidden="true" />
                <span>Integrated Entrance Examination Coaching</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#F4B400] shrink-0" aria-hidden="true" />
                <span>Full-time Experienced Subject Faculty</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#F4B400] shrink-0" aria-hidden="true" />
                <span>Separate Boys & Girls Residential Hostels</span>
              </div>
            </motion.div>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-3"
            >
              <button
                type="button"
                onClick={onOpenAdmissionModal}
                className="px-6 py-3.5 bg-gradient-to-r from-[#F4B400] via-[#FFD76A] to-[#F4B400] text-[#0B1F4D] font-bold text-sm sm:text-base rounded-xl shadow-lg shadow-black/20 hover:shadow-black/30 transform hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2 uppercase tracking-wide focus:outline-none focus:ring-2 focus:ring-[#F4B400]"
              >
                <Award className="w-5 h-5 text-[#0B1F4D]" aria-hidden="true" />
                <span>Admission Enquiry 2026-27</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onOpenCampusVisitModal}
                className="px-5 py-3.5 bg-white/10 hover:bg-white/15 text-[#EAF3FF] border border-white/15 font-semibold text-sm rounded-xl transition-all flex items-center justify-center gap-2 focus:outline-none focus:ring-2 focus:ring-[#F4B400]"
              >
                <Calendar className="w-4 h-4 text-[#F4B400]" aria-hidden="true" />
                <span>Schedule Campus Visit</span>
              </button>
            </motion.div>

            {/* Location & Contact Helpline */}
            <div className="pt-2 flex flex-wrap items-center gap-4 text-xs text-[#C9D8F0] border-t border-white/10">
              <span className="flex items-center gap-1.5 text-[#EAF3FF]">
                <MapPin className="w-4 h-4 text-[#F4B400] shrink-0" aria-hidden="true" />
                <span>Trunk Road, Opposite Town Hall, Nellore</span>
              </span>
              <span className="flex items-center gap-1.5 text-[#EAF3FF]">
                <Building2 className="w-4 h-4 text-[#F4B400] shrink-0" aria-hidden="true" />
                <span>Helpline: <a href={`tel:${COLLEGE_INFO.admissionHelpline}`} className="text-[#F4B400] font-bold hover:underline">{COLLEGE_INFO.admissionHelpline}</a></span>
              </span>
            </div>

          </div>

          {/* Right Column: Key Institutional & Admission Highlights */}
          <div className="lg:col-span-5 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white/10 border border-white/15 rounded-2xl p-5 sm:p-6 shadow-2xl relative overflow-hidden backdrop-blur-xl"
            >
              <div className="flex items-center justify-between pb-3 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <Building2 className="w-5 h-5 text-[#F4B400]" aria-hidden="true" />
                  <span className="text-sm font-bold text-white uppercase tracking-wider">
                    KCJC Campus Highlights
                  </span>
                </div>
                <span className="bg-[#F4B400]/15 text-[#F4B400] text-[10px] font-bold px-2 py-0.5 rounded border border-[#F4B400]/25">
                  Admissions 2026-27
                </span>
              </div>

              <div className="space-y-3 my-4">
                <div className="p-3.5 bg-[#0B1F4D]/40 rounded-xl border border-white/10">
                  <div className="text-xs font-bold text-[#F4B400]">18+ Years of Academic Trust</div>
                  <div className="text-[11px] text-[#EAF3FF] mt-0.5">Established in 2007 in Nellore, serving thousands of Intermediate students with proven academic discipline.</div>
                </div>

                <div className="p-3.5 bg-[#0B1F4D]/40 rounded-xl border border-white/10">
                  <div className="text-xs font-bold text-[#F4B400]">Integrated Competitive Coaching</div>
                  <div className="text-[11px] text-[#EAF3FF] mt-0.5">Comprehensive daily training for JEE Main, NEET UG, and AP EAMCET alongside Board syllabus.</div>
                </div>

                <div className="p-3.5 bg-[#0B1F4D]/40 rounded-xl border border-white/10">
                  <div className="text-xs font-bold text-[#F4B400]">Separate Gated Hostels</div>
                  <div className="text-[11px] text-[#EAF3FF] mt-0.5">Safe residential hostels for Boys & Girls with nutritious dining, study supervision, and security.</div>
                </div>

                <div className="p-3.5 bg-[#0B1F4D]/40 rounded-xl border border-white/10">
                  <div className="text-xs font-bold text-[#F4B400]">6 Campus Network</div>
                  <div className="text-[11px] text-[#EAF3FF] mt-0.5">Main Campus (Trunk Road), Vedayapalem, Magunta Layout Girls Campus, and Gudur, Kavali, Atmakur sub-branches.</div>
                </div>
              </div>

              <div className="bg-white/10 border border-white/10 rounded-xl p-3 text-xs text-[#EAF3FF] flex items-center justify-between">
                <span>Board of Intermediate Education (BIEAP)</span>
                <span className="text-[#F4B400] font-bold">Code: AP-JCL-NEL-0812</span>
              </div>

            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};
