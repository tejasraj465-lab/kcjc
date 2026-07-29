import React from 'react';
import { motion } from 'motion/react';
import { GraduationCap, Users, BookOpen, CheckCircle, Info } from 'lucide-react';

export const FacultyAndMentors: React.FC = () => {
  const DEPARTMENTS = [
    {
      name: 'Department of Mathematics',
      code: 'MPC & MEC Streams',
      description: 'Full-time faculty specializing in Algebra, Calculus, Coordinate Geometry, and Vectors for BIEAP IPE Board & JEE Main/Advanced.',
      highlights: ['Step-by-step problem methodology', 'Daily practice problem (DPP) sets', 'Doubt clearing hours']
    },
    {
      name: 'Department of Physics',
      code: 'MPC & BiPC Streams',
      description: 'Experienced educators covering Mechanics, Electromagnetism, Optics, and Modern Physics for Board and entrance exams.',
      highlights: ['Conceptual formula applications', 'Numerical problem drills', 'Physics practical lab guidance']
    },
    {
      name: 'Department of Chemistry',
      code: 'MPC & BiPC Streams',
      description: 'Specialized faculty in Physical, Organic, and Inorganic Chemistry aligned with NCERT and State Board standards.',
      highlights: ['Organic reaction mechanisms', 'Formula memory maps', 'NEET & JEE chemistry speed tests']
    },
    {
      name: 'Department of Biology & Humanities',
      code: 'BiPC, MEC & CEC Streams',
      description: 'Dedicated Botany, Zoology, Economics, Commerce, and Civics faculty conducting regular syllabus coverage and revision.',
      highlights: ['Diagrammatic Botany & Zoology notes', 'Accountancy ledger practice', 'BIEAP Model paper revisions']
    }
  ];

  return (
    <section id="faculty" className="py-16 sm:py-20 bg-white border-b border-[#D7E3F4] text-[#333333]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 bg-[#EAF3FF] border border-[#9DB8DF] rounded-full px-3.5 py-1 text-xs font-bold text-[#0B1F4D] uppercase tracking-widest mb-3">
            <GraduationCap className="w-4 h-4 text-[#F4B400]" aria-hidden="true" />
            <span>Academic Faculty</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B1F4D] tracking-tight">
            Experienced Departmental Teaching Staff
          </h2>
          <p className="text-[#555555] text-sm sm:text-base mt-2">
            Krishna Chaitanya Junior College employs full-time, experienced lecturers across Science, Mathematics, Commerce, and Humanities.
          </p>
        </div>

        {/* Departments Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          {DEPARTMENTS.map((dept, idx) => (
            <motion.div
              key={dept.name}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: idx * 0.05 }}
              className="bg-[#EAF3FF] rounded-2xl p-6 border border-[#D7E3F4] shadow-sm hover:border-[#F4B400] transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="p-2.5 bg-white text-[#0B1F4D] rounded-xl border border-[#D7E3F4]">
                    <BookOpen className="w-5 h-5 text-[#F4B400]" />
                  </div>
                  <span className="text-[11px] font-bold text-[#0B1F4D] bg-white px-2.5 py-1 rounded-full border border-[#D7E3F4]">
                    {dept.code}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-[#0B1F4D] mb-2">
                  {dept.name}
                </h3>

                <p className="text-xs text-[#555555] leading-relaxed mb-4">
                  {dept.description}
                </p>

                <div className="space-y-1.5 pt-3 border-t border-[#D7E3F4]">
                  {dept.highlights.map((h) => (
                    <div key={h} className="flex items-center gap-2 text-xs text-[#4A4A4A] font-medium">
                      <CheckCircle className="w-3.5 h-3.5 text-[#F4B400] shrink-0" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Note Box */}
        <div className="bg-white border border-[#D7E3F4] rounded-2xl p-5 flex items-start gap-3 text-[#333333] shadow-sm">
          <Info className="w-5 h-5 text-[#F4B400] shrink-0 mt-0.5" />
          <div className="text-xs sm:text-sm leading-relaxed">
            <span className="font-bold text-[#0B1F4D]">Faculty Information Note:</span> Subject-wise faculty allocation and HOD contact details for each branch (Trunk Road Main Campus, Vedayapalem, Magunta Layout Girls Campus) are accessible at the respective campus administrative offices during working hours.
          </div>
        </div>

      </div>
    </section>
  );
};

