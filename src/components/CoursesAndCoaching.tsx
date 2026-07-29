import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  GraduationCap,
  Users,
  Clock,
  CheckCircle2,
  Award,
  ArrowRight,
  BookOpen,
  Sparkles,
  ChevronRight
} from 'lucide-react';
import { COURSES } from '../data/kcjcData';
import type { CourseSlug } from '../data/coursePrograms';
import { StreamType } from '../types';

interface CoursesAndCoachingProps {
  onOpenAdmissionModal: () => void;
  onOpenCoursePage?: (slug: CourseSlug) => void;
}

function streamToCourseSlug(stream: StreamType): CourseSlug {
  return stream.toLowerCase() as CourseSlug;
}

export const CoursesAndCoaching: React.FC<CoursesAndCoachingProps> = ({ onOpenAdmissionModal, onOpenCoursePage }) => {
  const [selectedStream, setSelectedStream] = useState<StreamType>('MPC');

  const activeCourse = COURSES.find((c) => c.stream === selectedStream) || COURSES[0];

  return (
    <section id="courses-section" className="py-16 sm:py-24 bg-[#0B1F4D] text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/15 rounded-full px-3.5 py-1 text-xs font-bold text-[#F4B400] uppercase tracking-widest mb-3">
            <BookOpen className="w-4 h-4 text-[#F4B400]" />
            <span>2-Year Integrated Academic Streams</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Comprehensive Intermediate & Competitive Coaching
          </h2>
          <p className="text-[#EAF3FF] text-sm sm:text-base mt-3">
            Integrated IPE Board curriculum paired with high-impact JEE, NEET, and Civils/Law preparation.
          </p>
          {onOpenCoursePage && (
            <button
              type="button"
              onClick={() => onOpenCoursePage(streamToCourseSlug(selectedStream))}
              className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-white/15"
            >
              Open {selectedStream} course page
              <ChevronRight className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Stream Selector Tabs */}
        <div className="flex justify-center mb-10">
          <div className="bg-white/10 p-1.5 rounded-xl border border-white/15 flex flex-wrap gap-1 sm:gap-2 justify-center">
            {COURSES.map((course) => (
              <button
                key={course.id}
                onClick={() => setSelectedStream(course.stream)}
                className={`px-4 py-2.5 rounded-lg text-xs sm:text-sm font-bold transition-all flex items-center gap-2 ${
                  selectedStream === course.stream
                    ? 'bg-[#F4B400] text-[#0B1F4D] shadow-md scale-105'
                    : 'text-[#EAF3FF] hover:text-white hover:bg-white/10'
                }`}
              >
                <span>{course.stream}</span>
                <span className="hidden sm:inline text-[10px] opacity-80">({course.coachingIntegrated[0]})</span>
              </button>
            ))}
          </div>
        </div>

        {/* Active Stream Detailed View */}
        <motion.div
          key={activeCourse.id}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="bg-white/10 border border-[#F4B400]/30 rounded-2xl p-6 sm:p-8 shadow-2xl"
        >
          {/* Top Banner */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-white/10">
            <div>
              <span className="bg-[#F4B400]/20 text-[#F4B400] border border-[#F4B400]/35 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                {activeCourse.highlightBadge}
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white mt-2">
                {activeCourse.name}
              </h3>
              <p className="text-[#EAF3FF] text-xs sm:text-sm mt-1 italic">
                "{activeCourse.tagline}"
              </p>
            </div>

            <button
              onClick={onOpenAdmissionModal}
              className="px-5 py-3 bg-gradient-to-r from-[#F4B400] to-[#FFD76A] text-[#0B1F4D] font-bold text-xs sm:text-sm rounded-xl shadow-lg hover:brightness-110 transition-all flex items-center justify-center gap-2 uppercase tracking-wide shrink-0"
            >
              <span>Enroll in {activeCourse.stream} Batch</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Details Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 my-6">
            
            {/* Box 1: Core Subjects & Batch Specs */}
            <div className="bg-white/10 p-5 rounded-xl border border-white/10 space-y-3">
              <div className="text-xs font-bold text-[#F4B400] uppercase tracking-wider flex items-center gap-1.5">
                <BookOpen className="w-4 h-4" />
                <span>Key Subjects & Batch Size</span>
              </div>
              <div className="text-xs text-[#EAF3FF] space-y-1">
                {activeCourse.keySubjects.map((subject, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#F4B400] shrink-0" />
                    <span>{subject}</span>
                  </div>
                ))}
              </div>
              <div className="pt-2 border-t border-white/10 text-xs text-[#EAF3FF]">
                <strong>Batch Limit:</strong> Max {activeCourse.batchSize} Students per section
              </div>
            </div>

            {/* Box 2: Career Prospects */}
            <div className="bg-white/10 p-5 rounded-xl border border-white/10 space-y-3">
              <div className="text-xs font-bold text-[#F4B400] uppercase tracking-wider flex items-center gap-1.5">
                <Award className="w-4 h-4" />
                <span>Career Outcomes & Pathways</span>
              </div>
              <div className="text-xs text-[#EAF3FF] space-y-1">
                {activeCourse.careerProspects.map((prospect, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <ChevronRight className="w-3.5 h-3.5 text-[#F4B400] shrink-0" />
                    <span>{prospect}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Box 3: Target Institutions */}
            <div className="bg-white/10 p-5 rounded-xl border border-white/10 space-y-3">
              <div className="text-xs font-bold text-[#F4B400] uppercase tracking-wider flex items-center gap-1.5">
                <GraduationCap className="w-4 h-4" />
                <span>Top Target Destinations</span>
              </div>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {activeCourse.topDestinations.map((dest, idx) => (
                  <span key={idx} className="bg-[#102A5C] text-[#F4B400] text-xs px-2.5 py-1 rounded-md border border-white/10 font-medium">
                    🏛️ {dest}
                  </span>
                ))}
              </div>
            </div>

          </div>

          {/* Weekly Hour Breakdown */}
          <div className="bg-white/10 p-4 rounded-xl border border-white/10 flex flex-wrap items-center justify-around gap-4 text-center">
            <div>
              <div className="text-xl font-extrabold text-[#F4B400]">{activeCourse.weeklySchedule.theoryHours} Hrs</div>
              <div className="text-[10px] text-[#EAF3FF] uppercase">Weekly Theory Lectures</div>
            </div>
            <div className="h-8 w-px bg-white/10 hidden sm:block" />
            <div>
              <div className="text-xl font-extrabold text-[#F4B400]">{activeCourse.weeklySchedule.labHours} Hrs</div>
              <div className="text-[10px] text-[#EAF3FF] uppercase">Practical & CBT Lab Work</div>
            </div>
            <div className="h-8 w-px bg-white/10 hidden sm:block" />
            <div>
              <div className="text-xl font-extrabold text-[#F4B400]">{activeCourse.weeklySchedule.mockTests} Tests</div>
              <div className="text-[10px] text-[#EAF3FF] uppercase">Weekly Grand Mock Tests</div>
            </div>
            <div className="h-8 w-px bg-white/10 hidden sm:block" />
            <div>
              <div className="text-xl font-extrabold text-[#F4B400]">{activeCourse.weeklySchedule.doubtClearing} Hrs</div>
              <div className="text-[10px] text-[#EAF3FF] uppercase">1-on-1 Faculty Doubt Clearing</div>
            </div>
          </div>

        </motion.div>

      </div>
    </section>
  );
};
