import React from 'react';
import { Award, CheckCircle2, FileText, Info } from 'lucide-react';

export const StudentAchievements: React.FC = () => {
  return (
    <section id="achievements" className="py-16 sm:py-20 bg-[#EAF3FF] text-[#333333] border-b border-[#D7E3F4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 bg-white border border-[#D7E3F4] rounded-full px-3.5 py-1 text-xs font-bold text-[#0B1F4D] uppercase tracking-widest mb-3">
            <Award className="w-4 h-4 text-[#F4B400]" aria-hidden="true" />
            <span>Academic Performance</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B1F4D] tracking-tight">
            Institutional Results & Examination Performance
          </h2>
          <p className="text-[#555555] text-sm sm:text-base mt-2">
            Krishna Chaitanya Junior College maintains strong performance records in AP Board Intermediate examinations and competitive entrance tests.
          </p>
        </div>

        {/* Highlights Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <div className="bg-white border border-[#D7E3F4] rounded-2xl p-6 shadow-sm">
            <div className="w-10 h-10 rounded-xl bg-[#EAF3FF] flex items-center justify-center text-[#0B1F4D] font-extrabold mb-4">
              IPE
            </div>
            <h3 className="text-lg font-bold text-[#0B1F4D] mb-2">AP Intermediate Board (BIEAP)</h3>
            <p className="text-xs text-[#555555] leading-relaxed">
              Consistently high pass percentages across MPC, BiPC, MEC, and CEC streams with top marks in IPE 1st & 2nd Year examinations in Nellore district.
            </p>
            <div className="mt-4 pt-3 border-t border-[#D7E3F4] flex items-center gap-2 text-xs font-semibold text-[#4A4A4A]">
              <CheckCircle2 className="w-4 h-4 text-[#F4B400]" />
              <span>Official BIEAP Curriculum Alignment</span>
            </div>
          </div>

          <div className="bg-white border border-[#D7E3F4] rounded-2xl p-6 shadow-sm">
            <div className="w-10 h-10 rounded-xl bg-[#EAF3FF] flex items-center justify-center text-[#0B1F4D] font-extrabold mb-4">
              JEE
            </div>
            <h3 className="text-lg font-bold text-[#0B1F4D] mb-2">Engineering Entrance (JEE / EAMCET)</h3>
            <p className="text-xs text-[#555555] leading-relaxed">
              Integrated daily problem-solving practice enabling MPC students to qualify for JEE Main, JEE Advanced, and AP EAPCET/EAMCET seats.
            </p>
            <div className="mt-4 pt-3 border-t border-[#D7E3F4] flex items-center gap-2 text-xs font-semibold text-[#4A4A4A]">
              <CheckCircle2 className="w-4 h-4 text-[#F4B400]" />
              <span>Computer-Based Practice Sessions</span>
            </div>
          </div>

          <div className="bg-white border border-[#D7E3F4] rounded-2xl p-6 shadow-sm">
            <div className="w-10 h-10 rounded-xl bg-[#EAF3FF] flex items-center justify-center text-[#0B1F4D] font-extrabold mb-4">
              NEET
            </div>
            <h3 className="text-lg font-bold text-[#0B1F4D] mb-2">Medical Entrance (NEET-UG)</h3>
            <p className="text-xs text-[#555555] leading-relaxed">
              In-depth NCERT biology, physics, and chemistry coaching preparing BiPC aspirants for national and state medical seats.
            </p>
            <div className="mt-4 pt-3 border-t border-[#D7E3F4] flex items-center gap-2 text-xs font-semibold text-[#4A4A4A]">
              <CheckCircle2 className="w-4 h-4 text-[#F4B400]" />
              <span>NCERT Special Drill Classes</span>
            </div>
          </div>
        </div>

        {/* Verification Note Box as per strict user rules */}
        <div className="bg-white border border-[#D7E3F4] rounded-2xl p-5 flex items-start gap-3 text-[#333333] shadow-sm">
          <Info className="w-5 h-5 text-[#F4B400] shrink-0 mt-0.5" />
          <div className="text-xs sm:text-sm leading-relaxed">
            <span className="font-bold text-[#0B1F4D]">Official Verification Note:</span> Individual student rank cards, hall ticket numbers, and batch-wise honor rolls are displayed on physical campus notice boards at Trunk Road and branch offices as per BIEAP and educational trust guidelines. Detailed year-wise rank lists will be updated online upon official publication.
          </div>
        </div>

      </div>
    </section>
  );
};

