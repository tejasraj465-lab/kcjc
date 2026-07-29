import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'motion/react';
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  CircleDot,
  School,
  Sparkles,
  Target,
  Users
} from 'lucide-react';
import { COURSE_PROGRAMS, COURSE_SLUGS, type CourseSlug } from '../../data/coursePrograms';
import { AdmissionModal } from '../AdmissionModal';

interface CourseDetailPageProps {
  pathname: string;
  onNavigateHome: () => void;
  onNavigateToCourses: () => void;
  onNavigateCourse: (slug: string) => void;
}

function isCourseSlug(value: string | undefined): value is CourseSlug {
  return Boolean(value && COURSE_SLUGS.includes(value as CourseSlug));
}

export function CourseDetailPage({ pathname, onNavigateHome, onNavigateToCourses, onNavigateCourse }: CourseDetailPageProps) {
  const [isAdmissionModalOpen, setIsAdmissionModalOpen] = useState(false);
  const slug = pathname.split('/')[2];

  if (!isCourseSlug(slug)) {
    onNavigateToCourses();
    return null;
  }

  const course = COURSE_PROGRAMS[slug];
  const Icon = course.icon;
  const sectionLinks = [
    { label: 'Overview', id: 'course-overview' },
    { label: 'Program structure', id: 'program-structure' },
    { label: 'Program features', id: 'program-features' },
    { label: 'Outcome', id: 'outcome' },
    { label: 'Other courses', id: 'other-courses' },
    { label: 'FAQs', id: 'faqs' }
  ];

  return (
    <div className="min-h-screen bg-[#EAF3FF] text-[#0B1F4D]">
      <Helmet>
        <title>{course.title} | KCJC Courses</title>
        <meta name="description" content={course.overview} />
      </Helmet>

      <header className="sticky top-0 z-30 border-b border-[#D7E3F4] bg-white/90 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={onNavigateToCourses}
            className="inline-flex items-center gap-2 text-sm font-bold text-[#0B1F4D] transition-colors hover:text-[#F4B400]"
          >
            <ChevronRight className="h-4 w-4 rotate-180" />
            All Courses
          </button>
          <button
            type="button"
            onClick={onNavigateHome}
            className="inline-flex items-center gap-2 rounded-full border border-[#D7E3F4] bg-[#F8FBFF] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#0B1F4D] transition-colors hover:bg-white"
          >
            Home
          </button>
        </div>
      </header>

      <main>
        <section className="relative overflow-hidden bg-[radial-gradient(circle_at_top_right,_rgba(244,180,0,0.22),_transparent_36%),linear-gradient(180deg,#0B1F4D_0%,#102A5C_100%)] text-white">
          <div className="absolute inset-0 opacity-25 bg-[linear-gradient(135deg,rgba(255,255,255,0.08)_25%,transparent_25%,transparent_50%,rgba(255,255,255,0.08)_50%,rgba(255,255,255,0.08)_75%,transparent_75%,transparent)] bg-[length:28px_28px]" />
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
            <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <div className="inline-flex items-center gap-2 rounded-full border border-[#F4B400]/30 bg-white/10 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.25em] text-[#F4B400]">
                  <Sparkles className="h-4 w-4" />
                  <span>{course.stream} pathway</span>
                </div>
                <h1 className="mt-5 text-4xl font-black tracking-tight sm:text-5xl">{course.title}</h1>
                <p className="mt-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#F4B400]">{course.subtitle}</p>
                <p className="mt-4 max-w-2xl text-sm leading-7 text-[#D7E3F4] sm:text-base">{course.overview}</p>

                <div className="mt-8 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={onNavigateToCourses}
                    className="inline-flex items-center gap-2 rounded-2xl border border-white/15 bg-white/10 px-4 py-3 text-sm font-bold text-white transition-colors hover:bg-white/15"
                  >
                    Browse other courses
                  </button>
                  <a
                    href="#overview"
                    className="inline-flex items-center gap-2 rounded-2xl bg-[#F4B400] px-4 py-3 text-sm font-bold text-[#0B1F4D] transition-transform hover:translate-y-[-1px]"
                  >
                    Start with the overview
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.45, delay: 0.08 }}
                className="overflow-hidden rounded-[2rem] border border-white/15 bg-white/10 shadow-[0_30px_80px_rgba(0,0,0,0.25)] backdrop-blur-sm"
              >
                <div className="relative h-80">
                  <img src={course.bannerImage} alt={course.title} className="h-full w-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F4D]/95 via-[#0B1F4D]/25 to-transparent" />
                  <div className="absolute left-5 top-5 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-white backdrop-blur-sm">
                    {course.stream}
                  </div>
                  <div className="absolute bottom-5 left-5 right-5 rounded-3xl border border-white/15 bg-[#0B1F4D]/70 p-5 backdrop-blur-md">
                    <div className="flex items-start gap-3">
                      <div className="rounded-2xl bg-[#F4B400] p-3 text-[#0B1F4D]">
                        <Icon className="h-6 w-6" />
                      </div>
                      <div>
                        <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#F4B400]">Academic focus</p>
                        <p className="mt-1 text-lg font-bold text-white">{course.title}</p>
                        <p className="mt-1 text-sm leading-6 text-[#D7E3F4]">{course.subtitle}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        <section id="overview" className="py-16 sm:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45 }}
              className="rounded-3xl border border-[#C7D8EF] bg-white p-6 sm:p-8 shadow-[0_20px_60px_rgba(11,31,77,0.08)]"
            >
              <div className="inline-flex items-center gap-2 rounded-full bg-[#EAF3FF] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.25em] text-[#1C3B7A]">
                <BookOpen className="h-4 w-4 text-[#F4B400]" />
                {course.overviewTitle}
              </div>
              <p className="mt-4 text-sm leading-7 text-[#334155] sm:text-base">{course.overview}</p>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-[#D7E3F4] bg-[#F8FBFF] p-5">
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#1C3B7A]">Key subjects</p>
                  <div className="mt-3 space-y-2">
                    {course.keySubjects.map((subject) => (
                      <div key={subject} className="flex items-center gap-2 text-sm text-[#0B1F4D]">
                        <CheckCircle2 className="h-4 w-4 text-[#F4B400]" />
                        <span>{subject}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="rounded-2xl border border-[#D7E3F4] bg-[#F8FBFF] p-5">
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#1C3B7A]">Career outcomes</p>
                  <div className="mt-3 space-y-2">
                    {course.careerOpportunities.map((career) => (
                      <div key={career} className="flex items-center gap-2 text-sm text-[#0B1F4D]">
                        <CircleDot className="h-4 w-4 text-[#F4B400]" />
                        <span>{career}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
              <div className="rounded-3xl border border-[#C7D8EF] bg-[#0B1F4D] p-6 text-white shadow-[0_20px_60px_rgba(11,31,77,0.14)]">
                <Target className="h-6 w-6 text-[#F4B400]" />
                <p className="mt-4 text-lg font-bold">Clear direction, not just content</p>
                <p className="mt-2 text-sm leading-7 text-[#D7E3F4]">The curriculum is organized to make the next academic step obvious for students and families.</p>
              </div>
              <div className="rounded-3xl border border-[#C7D8EF] bg-white p-6 shadow-[0_20px_60px_rgba(11,31,77,0.08)]">
                <Users className="h-6 w-6 text-[#F4B400]" />
                <p className="mt-4 text-lg font-bold text-[#0B1F4D]">Mentoring and monitoring</p>
                <p className="mt-2 text-sm leading-7 text-[#4A5568]">Students stay on track with regular guidance, review cycles, and academic support.</p>
              </div>
              <div className="rounded-3xl border border-[#C7D8EF] bg-white p-6 shadow-[0_20px_60px_rgba(11,31,77,0.08)]">
                <School className="h-6 w-6 text-[#F4B400]" />
                <p className="mt-4 text-lg font-bold text-[#0B1F4D]">Built for the next stage</p>
                <p className="mt-2 text-sm leading-7 text-[#4A5568]">Each stream balances board preparation with the academic foundations needed beyond Intermediate.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="border-y border-[#D7E3F4] bg-white py-16 sm:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
            <div className="sticky top-24 rounded-3xl border border-[#D7E3F4] bg-[#F8FBFF] p-6">
              <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#F4B400]">Navigation</p>
              <h2 className="mt-2 text-2xl font-black tracking-tight text-[#0B1F4D]">{course.structureTitle}</h2>
              <div className="mt-6 space-y-3 text-sm text-[#334155]">
                {sectionLinks.map((item) => (
                  <a key={item.id} href={`#${item.id}`} className="flex items-center justify-between rounded-2xl border border-[#D7E3F4] bg-white px-4 py-3 font-semibold transition-colors hover:border-[#F4B400] hover:text-[#0B1F4D]">
                    <span>{item.label}</span>
                    <ChevronRight className="h-4 w-4 text-[#F4B400]" />
                  </a>
                ))}
              </div>
              <div className="mt-6 rounded-2xl bg-[#0B1F4D] p-5 text-white">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#F4B400]">Need help choosing?</p>
                <p className="mt-2 text-sm leading-6 text-[#D7E3F4]">Use the overview page to compare all streams if you are deciding between courses.</p>
                <button type="button" onClick={onNavigateToCourses} className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-white underline decoration-[#F4B400] decoration-2 underline-offset-4">
                  View all course pages
                </button>
              </div>
            </div>

            <div className="space-y-6">
              <motion.section
                id="course-overview"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45 }}
                className="rounded-3xl border border-[#C7D8EF] bg-[#F8FBFF] p-6 sm:p-8"
              >
                <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#1C3B7A]">Overview</p>
                <h3 className="mt-2 text-2xl font-black tracking-tight text-[#0B1F4D]">Academic direction for {course.stream}</h3>
                <p className="mt-4 text-sm leading-7 text-[#334155]">{course.overview}</p>
              </motion.section>

              <motion.section
                id="program-structure"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45 }}
                className="rounded-3xl border border-[#C7D8EF] bg-white p-6 sm:p-8 shadow-[0_20px_60px_rgba(11,31,77,0.08)]"
              >
                <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#1C3B7A]">Program structure</p>
                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  {course.structure.map((item) => (
                    <div key={item} className="flex items-start gap-3 rounded-2xl border border-[#D7E3F4] bg-[#F8FBFF] p-4 text-sm text-[#0B1F4D]">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#F4B400]" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </motion.section>

              <motion.section
                id="program-features"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45 }}
                className="rounded-3xl border border-[#C7D8EF] bg-[#0B1F4D] p-6 sm:p-8 text-white"
              >
                <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#F4B400]">Features</p>
                <h3 className="mt-2 text-2xl font-black tracking-tight">{course.featuresTitle}</h3>
                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  {course.features.map((item) => (
                    <div key={item} className="rounded-2xl border border-white/10 bg-white/10 p-4 text-sm text-[#EAF3FF] backdrop-blur-sm">
                      {item}
                    </div>
                  ))}
                </div>
              </motion.section>

              <motion.section
                id="outcome"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45 }}
                className="rounded-3xl border border-[#C7D8EF] bg-white p-6 sm:p-8 shadow-[0_20px_60px_rgba(11,31,77,0.08)]"
              >
                <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#1C3B7A]">Outcome</p>
                <h3 className="mt-2 text-2xl font-black tracking-tight text-[#0B1F4D]">{course.outcomeTitle}</h3>
                <p className="mt-4 text-sm leading-7 text-[#334155]">{course.outcome}</p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <button type="button" onClick={onNavigateToCourses} className="inline-flex items-center gap-2 rounded-2xl bg-[#0B1F4D] px-4 py-3 text-sm font-bold text-white transition-colors hover:bg-[#102A5C]">
                    Compare another stream
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </motion.section>

              <motion.section
                id="other-courses"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45 }}
                className="rounded-3xl border border-[#C7D8EF] bg-[#F8FBFF] p-6 sm:p-8"
              >
                <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#1C3B7A]">Other courses</p>
                <h3 className="mt-2 text-2xl font-black tracking-tight text-[#0B1F4D]">Explore the remaining streams</h3>
                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  {course.relatedCourses.map((relatedSlug) => {
                    const relatedCourse = COURSE_PROGRAMS[relatedSlug];

                    return (
                      <button
                        key={relatedSlug}
                        type="button"
                        onClick={() => onNavigateCourse(relatedSlug)}
                        className="flex items-center justify-between rounded-2xl border border-[#D7E3F4] bg-white px-4 py-4 text-left transition-colors hover:border-[#F4B400] hover:bg-[#FFFDF3]"
                      >
                        <div>
                          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#1C3B7A]">{relatedCourse.stream}</p>
                          <p className="mt-1 text-sm font-bold text-[#0B1F4D]">{relatedCourse.title}</p>
                        </div>
                        <ChevronRight className="h-4 w-4 text-[#F4B400]" />
                      </button>
                    );
                  })}
                </div>
              </motion.section>

              <motion.section
                id="faqs"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45 }}
                className="rounded-3xl border border-[#C7D8EF] bg-[#F8FBFF] p-6 sm:p-8"
              >
                <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#1C3B7A]">FAQs</p>
                <h3 className="mt-2 text-2xl font-black tracking-tight text-[#0B1F4D]">{course.faqTitle}</h3>
                <div className="mt-5 space-y-4">
                  {course.faqs.map((faq) => (
                    <div key={faq.question} className="rounded-2xl border border-[#D7E3F4] bg-white p-5">
                      <p className="text-sm font-bold text-[#0B1F4D]">{faq.question}</p>
                      <p className="mt-2 text-sm leading-7 text-[#4A5568]">{faq.answer}</p>
                    </div>
                  ))}
                </div>
              </motion.section>
            </div>
          </div>
        </section>

        <section className="bg-[#0B1F4D] py-16 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#F4B400]">Ready for next step</p>
              <h2 className="mt-2 text-3xl font-black tracking-tight">Talk to KCJC about this stream.</h2>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-[#D7E3F4]">Use the course overview to compare options, then move into admissions or campus visit planning from the home page.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => setIsAdmissionModalOpen(true)}
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#F4B400] to-[#FFD76A] px-5 py-3 text-sm font-extrabold uppercase tracking-wide text-[#0B1F4D] shadow-lg shadow-black/20 transition-transform hover:translate-y-[-1px] hover:brightness-105"
              >
                <Award className="h-4 w-4" />
                Admission
              </button>
              <button type="button" onClick={onNavigateHome} className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/15 bg-white/10 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-white/15">
              Return to home
              <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </section>
      </main>

      <AdmissionModal
        isOpen={isAdmissionModalOpen}
        onClose={() => setIsAdmissionModalOpen(false)}
      />
    </div>
  );
}
