import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ShieldCheck,
  GraduationCap,
  Award,
  Sparkles,
  Quote,
  CheckCircle2,
  Calendar,
  Phone,
  ArrowRight,
  BookOpen,
  ChevronRight,
  X,
  FileText,
  Clock,
  Briefcase,
  Compass,
  HeartHandshake
} from 'lucide-react';
import { LEADERSHIP_MEMBERS } from '../data/kcjcData';
import { LeadershipMember } from '../types';

interface LeadershipTeamProps {
  onOpenAdmissionModal: () => void;
  onOpenCampusVisitModal: () => void;
}

export const LeadershipTeam: React.FC<LeadershipTeamProps> = ({
  onOpenAdmissionModal,
  onOpenCampusVisitModal
}) => {
  const [selectedLeader, setSelectedLeader] = useState<LeadershipMember | null>(null);
  const [activeTabId, setActiveTabId] = useState<string>(LEADERSHIP_MEMBERS[0].id);

  const activeLeader = LEADERSHIP_MEMBERS.find((m) => m.id === activeTabId) || LEADERSHIP_MEMBERS[0];
  const getStatIcon = (label: string) => {
    const normalizedLabel = label.toLowerCase();

    if (normalizedLabel.includes('contact') || normalizedLabel.includes('connect')) {
      return Phone;
    }

    if (normalizedLabel.includes('rooted')) {
      return Compass;
    }

    return Clock;
  };

  return (
    <section id="leadership" className="py-14 sm:py-16 bg-[#0B1F4D] text-white relative overflow-hidden border-b border-[#1C3B7A]">
      {/* Background Decorator Lights */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#F4B400]/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-white/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(#F4B400_1px,transparent_1px)] [background-size:32px_32px] opacity-[0.03] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-10">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-[#F4B400] text-xs font-bold uppercase tracking-widest mb-4"
          >
            <ShieldCheck className="w-4 h-4 text-[#F4B400]" aria-hidden="true" />
            <span>Guaranteed Trust & Visionary Mentorship</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight leading-tight"
          >
            Guided by <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F4B400] via-[#FFD76A] to-[#F4B400]">Legendary Educators</span> & Student Advocates
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-4 text-[#EAF3FF] text-sm sm:text-base md:text-lg font-normal leading-relaxed"
          >
            Unlike mass corporate chains where students are anonymous roll numbers, our visionary leadership team personally supervises daily academics, hostel safety, and character development in Nellore.
          </motion.p>
        </div>

        {/* Leader Selector Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-8" role="tablist" aria-label="Leadership profiles">
          {LEADERSHIP_MEMBERS.map((member) => {
            const isActive = member.id === activeTabId;
            return (
              <button
                key={member.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls={`leader-panel-${member.id}`}
                onClick={() => setActiveTabId(member.id)}
                className={`px-3 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all flex items-center gap-2 border ${
                  isActive
                    ? 'bg-gradient-to-r from-[#F4B400] to-[#FFD76A] text-[#0B1F4D] border-[#F4B400] shadow-lg shadow-black/20 scale-[1.02]'
                    : 'bg-white/10 text-[#EAF3FF] border-white/10 hover:bg-white/15 hover:text-white hover:border-white/20'
                }`}
              >
                <div className="w-7 h-7 rounded-full overflow-hidden border border-white/20 shrink-0">
                  <img
                    src={member.photoUrl}
                    alt={member.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.currentTarget.src = 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80';
                    }}
                  />
                </div>
                <div className="text-left">
                  <div className="leading-none text-xs sm:text-sm">{member.name}</div>
                  <div className={`text-[10px] font-semibold mt-0.5 ${isActive ? 'text-[#0B1F4D]/80' : 'text-[#C9D8F0]'}`}>
                    {member.designation.split('&')[0]}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Featured Leader Glassmorphism Showcase */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeLeader.id}
            id={`leader-panel-${activeLeader.id}`}
            role="tabpanel"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="mx-auto max-w-5xl bg-white/10 border border-white/10 rounded-2xl p-3.5 sm:p-5 lg:p-6 shadow-2xl backdrop-blur-xl relative overflow-hidden"
          >
            {/* Ambient Background Accent */}
            <div className="absolute -top-24 -right-24 w-80 h-80 bg-[#F4B400]/10 rounded-full blur-3xl pointer-events-none" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-center">
              
              {/* Column 1: Portrait & Stats (5 cols) */}
              <div className="lg:col-span-4 space-y-3.5">
                <div className="relative group max-w-[15rem] sm:max-w-[16rem] lg:max-w-[17rem] mx-auto">
                  
                  {/* Outer Frame with Glow */}
                  <div className="absolute -inset-1 bg-gradient-to-r from-[#F4B400] via-[#FFD76A] to-[#F4B400] rounded-2xl blur opacity-30 group-hover:opacity-60 transition duration-500" />
                  
                  <div className="relative rounded-2xl overflow-hidden border-2 border-[#F4B400]/40 bg-[#0B1F4D] aspect-[4/5]">
                    <img
                      src={activeLeader.photoUrl}
                      alt={`${activeLeader.name} - ${activeLeader.designation}`}
                      loading="eager"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      onError={(e) => {
                        e.currentTarget.src = 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80';
                      }}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />

                    {/* Gradient Overlay for Text Readability */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F4D] via-[#0B1F4D]/30 to-transparent" />

                    {/* Badge on Photo */}
                    <div className="absolute top-3 left-3 bg-white/10 backdrop-blur-md border border-[#F4B400]/40 text-[#F4B400] text-[10px] font-extrabold px-2.5 py-1 rounded-full flex items-center gap-1.5 shadow-lg">
                      <Briefcase className="w-3 h-3 text-[#F4B400]" aria-hidden="true" />
                      <span>{activeLeader.experienceYears}+ Years Experience</span>
                    </div>

                    <div className="absolute bottom-3 left-3 right-3 text-white">
                      <div className="text-[10px] sm:text-xs font-bold text-[#F4B400] tracking-wider uppercase mb-0.5">
                        {activeLeader.qualifications}
                      </div>
                      <h3 className="text-lg sm:text-xl font-black text-white leading-tight">
                        {activeLeader.name}
                      </h3>
                      <p className="text-[11px] text-[#EAF3FF] font-semibold">
                        {activeLeader.designation}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Compact Leader Facts */}
                <div className="rounded-xl border border-white/10 bg-[#0B1F4D]/35 divide-y divide-white/10 overflow-hidden">
                  {activeLeader.stats.map((st, i) => {
                    const StatIcon = getStatIcon(st.label);
                    return (
                      <div key={i} className="flex items-center gap-3 px-3 py-2">
                        <div className="w-8 h-8 rounded-lg bg-[#F4B400]/15 border border-[#F4B400]/25 flex items-center justify-center shrink-0">
                          <StatIcon className="w-4 h-4 text-[#F4B400]" aria-hidden="true" />
                        </div>
                        <div className="min-w-0">
                          <div className="text-[10px] font-bold uppercase tracking-wide text-[#C9D8F0] leading-tight">
                            {st.label}
                          </div>
                          <div className="text-xs sm:text-sm font-black text-white leading-tight truncate">
                            {st.value}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Column 2: Bio, Vision, Quote & Action (7 cols) */}
              <div className="lg:col-span-8 space-y-3.5 sm:space-y-4">
                
                {/* Signature Quote Card */}
                <div className="p-3.5 sm:p-4 bg-gradient-to-br from-[#0B1F4D]/50 via-white/10 to-[#102A5C]/70 border-l-4 border-[#F4B400] rounded-r-xl relative shadow-lg">
                  <Quote className="w-7 h-7 text-[#F4B400]/30 absolute top-3 right-3 pointer-events-none" aria-hidden="true" />
                  <p className="text-[#EAF3FF] italic text-xs sm:text-sm font-medium leading-relaxed pr-5">
                    "{activeLeader.quote}"
                  </p>
                  <div className="text-[11px] sm:text-xs font-bold text-[#F4B400] mt-2 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-[#F4B400]" aria-hidden="true" />
                    <span>{activeLeader.signatureTitle}</span>
                  </div>
                </div>

                {/* Vision Statement */}
                <div>
                  <h4 className="text-xs font-extrabold uppercase tracking-widest text-[#F4B400] mb-2 flex items-center gap-1.5">
                    <Compass className="w-4 h-4 text-[#F4B400]" aria-hidden="true" />
                    <span>Vision & Academic Philosophy</span>
                  </h4>
                  <p className="text-[#EAF3FF] text-xs sm:text-sm leading-relaxed font-normal line-clamp-3">
                    {activeLeader.visionStatement}
                  </p>
                </div>

                {/* Personal Message Preview */}
                <div className="bg-white/10 border border-white/10 rounded-xl p-3.5 space-y-2.5">
                  <h4 className="text-xs font-extrabold uppercase tracking-widest text-[#F4B400] flex items-center gap-1.5">
                    <HeartHandshake className="w-4 h-4 text-[#F4B400]" aria-hidden="true" />
                    <span>Personal Message to Parents</span>
                  </h4>
                  <p className="text-[#EAF3FF] text-xs sm:text-sm leading-relaxed line-clamp-2">
                    "{activeLeader.personalMessageToParents}"
                  </p>
                  
                  <button
                    type="button"
                    onClick={() => setSelectedLeader(activeLeader)}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#F4B400] hover:text-[#FFD76A] underline underline-offset-4 focus:outline-none focus:ring-1 focus:ring-[#F4B400] rounded transition-colors"
                  >
                    <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Read Full Letter from {activeLeader.name.split(' ')[0]}</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>

                {/* Action CTA Buttons */}
                <div className="pt-2 flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setSelectedLeader(activeLeader)}
                    className="px-4 py-2 bg-gradient-to-r from-[#F4B400] via-[#FFD76A] to-[#F4B400] text-[#0B1F4D] font-extrabold text-xs rounded-xl shadow-lg shadow-black/20 hover:shadow-xl hover:from-[#FFD76A] hover:to-[#F4B400] transition-all flex items-center gap-2 uppercase tracking-wide focus:outline-none focus:ring-2 focus:ring-[#F4B400]"
                  >
                    <FileText className="w-4 h-4" aria-hidden="true" />
                    <span>Read Full Leadership Message</span>
                  </button>

                  <button
                    type="button"
                    onClick={onOpenCampusVisitModal}
                    className="px-4 py-2 bg-white/10 hover:bg-white/15 text-[#EAF3FF] font-bold text-xs rounded-xl border border-white/10 flex items-center gap-2 transition-all focus:outline-none focus:ring-2 focus:ring-[#F4B400]"
                  >
                    <Calendar className="w-4 h-4 text-[#F4B400]" aria-hidden="true" />
                    <span>Book 1-on-1 Meeting in Nellore</span>
                  </button>
                </div>

              </div>

            </div>
          </motion.div>
        </AnimatePresence>



      </div>

      {/* "Read Full Message" Modal */}
      <AnimatePresence>
        {selectedLeader && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B1F4D]/85 backdrop-blur-md animate-in fade-in duration-200 overflow-y-auto"
            onClick={() => setSelectedLeader(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="leadership-modal-title"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white border-2 border-[#F4B400]/40 rounded-3xl w-full max-w-2xl overflow-hidden shadow-2xl text-[#333333] my-8 relative max-h-[90vh] flex flex-col"
            >
              
              {/* Modal Header */}
              <div className="bg-gradient-to-r from-[#0B1F4D] via-[#12306D] to-[#0B1F4D] p-6 border-b border-[#1C3B7A] flex items-center justify-between shrink-0">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-[#F4B400] shrink-0">
                    <img
                      src={selectedLeader.photoUrl}
                      alt={selectedLeader.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h3 id="leadership-modal-title" className="text-lg font-black text-white leading-tight">
                      {selectedLeader.name}
                    </h3>
                    <p className="text-xs font-semibold text-[#F4B400]">
                      {selectedLeader.designation} • {selectedLeader.experienceYears}+ Years Pedagogy
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedLeader(null)}
                  className="p-1.5 rounded-xl bg-[#EAF3FF] text-[#4A4A4A] hover:text-[#0B1F4D] hover:bg-white focus:outline-none focus:ring-2 focus:ring-[#F4B400] transition-colors"
                  aria-label="Close modal"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Modal Scrollable Body */}
              <div className="p-6 overflow-y-auto space-y-6 text-[#333333] text-xs sm:text-sm leading-relaxed">
                
                {/* Quote Box */}
                <div className="p-4 bg-[#EAF3FF] border-l-4 border-[#F4B400] rounded-r-xl text-[#333333] font-medium italic text-sm">
                  "{selectedLeader.quote}"
                </div>

                {/* Educational Credentials */}
                <div>
                  <h4 className="text-xs font-bold text-[#F4B400] uppercase tracking-widest mb-2 flex items-center gap-1.5">
                    <GraduationCap className="w-4 h-4 text-[#F4B400]" aria-hidden="true" />
                    <span>Educational Qualifications & Research</span>
                  </h4>
                  <ul className="space-y-1.5">
                    {selectedLeader.educationalBackground.map((ed, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-[#555555]">
                        <CheckCircle2 className="w-4 h-4 text-[#F4B400] shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{ed}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Full Message Letter */}
                <div>
                  <h4 className="text-xs font-bold text-[#F4B400] uppercase tracking-widest mb-2 flex items-center gap-1.5">
                    <FileText className="w-4 h-4 text-[#F4B400]" aria-hidden="true" />
                    <span>Official Letter to Parents & Aspirants</span>
                  </h4>
                  <div className="whitespace-pre-line text-[#333333] bg-[#EAF3FF] p-5 rounded-2xl border border-[#D7E3F4] font-sans leading-relaxed text-xs sm:text-sm">
                    {selectedLeader.fullMessageToParents}
                  </div>
                </div>

                {/* Timeline Milestones Journey */}
                <div>
                  <h4 className="text-xs font-bold text-[#F4B400] uppercase tracking-widest mb-3 flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-[#F4B400]" aria-hidden="true" />
                    <span>Leadership Journey & Impact Timeline</span>
                  </h4>
                  <div className="space-y-3 relative pl-4 border-l-2 border-[#F4B400]/30">
                    {selectedLeader.timelineMilestones.map((m, idx) => (
                      <div key={idx} className="relative group">
                        <div className="absolute -left-[21px] top-1 w-3 h-3 rounded-full bg-[#F4B400] border-2 border-white group-hover:scale-125 transition-transform" />
                        <div className="text-xs font-bold text-[#0B1F4D]">{m.year} — {m.title}</div>
                        <div className="text-[11px] text-[#555555] mt-0.5">{m.description}</div>
                      </div>
                    ))}
                  </div>
                </div>

              </div>

              {/* Modal Footer */}
              <div className="bg-white p-5 border-t border-[#D7E3F4] flex flex-wrap items-center justify-between gap-3 shrink-0">
                <div className="text-xs text-[#555555]">
                  Speak directly with admissions team at <strong className="text-[#0B1F4D]">+91 94402 88888</strong>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedLeader(null);
                      onOpenCampusVisitModal();
                    }}
                    className="px-4 py-2 bg-[#0B1F4D] hover:bg-[#102A5C] text-white text-xs font-bold rounded-xl border border-[#1C3B7A] flex items-center gap-1.5"
                  >
                    <Calendar className="w-3.5 h-3.5 text-[#F4B400]" aria-hidden="true" />
                    <span>Schedule Visit</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setSelectedLeader(null);
                      onOpenAdmissionModal();
                    }}
                    className="px-4 py-2 bg-gradient-to-r from-[#F4B400] to-[#FFD76A] text-[#0B1F4D] text-xs font-extrabold rounded-xl shadow uppercase tracking-wide flex items-center gap-1.5"
                  >
                    <Award className="w-3.5 h-3.5 text-[#0B1F4D]" aria-hidden="true" />
                    <span>Apply / Enquiry</span>
                  </button>
                </div>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </section>
  );
};
