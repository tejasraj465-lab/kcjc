import React, { useEffect, useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { AboutKCJC } from './components/AboutKCJC';
import { LeadershipTeam } from './components/LeadershipTeam';
import { CoursesAndCoaching } from './components/CoursesAndCoaching';
import { CampusBranches } from './components/CampusBranches';
import { FacultyAndMentors } from './components/FacultyAndMentors';
import { CampusHostelExperience } from './components/CampusHostelExperience';
import { GallerySection } from './components/GallerySection';
import { StudentAchievements } from './components/StudentAchievements';
import { AdmissionsSection } from './components/AdmissionsSection';
import { ContactSection } from './components/ContactSection';
import { AdmissionModal } from './components/AdmissionModal';
import { CampusVisitScheduler } from './components/CampusVisitScheduler';
import { Footer } from './components/Footer';
import { QuickEnquiryDrawer } from './components/QuickEnquiryDrawer';
import { WhatsAppButton } from './components/WhatsAppButton';
import { CourseDetailPage } from './components/courses/CourseDetailPage';
import { FREQUENT_QUESTIONS } from './data/kcjcData';
import type { CourseSlug } from './data/coursePrograms';
import { HelpCircle, ChevronDown, ChevronUp } from 'lucide-react';

function getPathname() {
  return window.location.pathname;
}

function usePathname() {
  const [pathname, setPathname] = useState(getPathname);

  useEffect(() => {
    const handlePopState = () => setPathname(getPathname());
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  return pathname;
}

function useScrollToTopOnRouteChange(pathname: string) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname]);
}

function navigateTo(pathname: string) {
  if (window.location.pathname !== pathname) {
    window.history.pushState({}, '', pathname);
    window.dispatchEvent(new PopStateEvent('popstate'));
  }
}

interface HomePageProps {
  onOpenCoursePage: (slug: CourseSlug) => void;
}

function HomePage({ onOpenCoursePage }: HomePageProps) {
  const [activeTab, setActiveTab] = useState<string>('about');
  const [isAdmissionModalOpen, setIsAdmissionModalOpen] = useState<boolean>(false);
  const [isVisitModalOpen, setIsVisitModalOpen] = useState<boolean>(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const handleSelectTab = (tabId: string) => {
    setActiveTab(tabId);
    const el = document.getElementById(tabId);
    if (el) {
      const yOffset = -55;
      const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#EAF3FF] text-[#333333] font-sans selection:bg-[#F4B400] selection:text-[#0B1F4D] pb-16 lg:pb-0">
      <Header
        onOpenAdmissionModal={() => setIsAdmissionModalOpen(true)}
        onOpenCampusVisitModal={() => setIsVisitModalOpen(true)}
        onOpenCoursePage={onOpenCoursePage}
        onSelectTab={handleSelectTab}
        activeTab={activeTab}
      />

      <main id="main-content">
        <Hero
          onOpenAdmissionModal={() => setIsAdmissionModalOpen(true)}
          onOpenCampusVisitModal={() => setIsVisitModalOpen(true)}
        />

        <AboutKCJC />

        <LeadershipTeam
          onOpenAdmissionModal={() => setIsAdmissionModalOpen(true)}
          onOpenCampusVisitModal={() => setIsVisitModalOpen(true)}
        />

        <CoursesAndCoaching
          onOpenAdmissionModal={() => setIsAdmissionModalOpen(true)}
          onOpenCoursePage={onOpenCoursePage}
        />

        <CampusBranches
          onOpenAdmissionModal={() => setIsAdmissionModalOpen(true)}
        />

        <FacultyAndMentors />

        <CampusHostelExperience />

        <GallerySection />

        <StudentAchievements />

        <AdmissionsSection
          onOpenAdmissionModal={() => setIsAdmissionModalOpen(true)}
        />

        <ContactSection />

        <section className="py-16 sm:py-20 bg-[#0B1F4D] text-white border-t border-[#1C3B7A]">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-10">
              <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-3.5 py-1 text-xs font-bold text-[#F4B400] uppercase tracking-widest mb-3">
                <HelpCircle className="w-4 h-4 text-[#F4B400]" />
                <span>Frequently Asked Questions</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                Common Questions & Answers
              </h2>
            </div>

            <div className="space-y-3">
              {FREQUENT_QUESTIONS.map((faq, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div
                    key={idx}
                    className="bg-[#102A5C] border border-[#1C3B7A] rounded-xl overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                      className="w-full text-left p-4 sm:p-5 text-sm sm:text-base font-bold text-white hover:text-[#F4B400] flex items-center justify-between gap-4 transition-colors"
                    >
                      <span>{faq.question}</span>
                      {isOpen ? (
                        <ChevronUp className="w-5 h-5 text-[#F4B400] shrink-0" />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-[#C9D8F0] shrink-0" />
                      )}
                    </button>
                    {isOpen && (
                      <div className="px-4 pb-5 sm:px-5 text-xs sm:text-sm text-[#EAF3FF] border-t border-[#1C3B7A] pt-3 leading-relaxed">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      <Footer
        onSelectTab={handleSelectTab}
        onOpenAdmissionModal={() => setIsAdmissionModalOpen(true)}
        onOpenCampusVisitModal={() => setIsVisitModalOpen(true)}
        onOpenCoursesPage={() => handleSelectTab('courses-section')}
      />

      <QuickEnquiryDrawer
        onOpenAdmissionModal={() => setIsAdmissionModalOpen(true)}
        onOpenCampusVisitModal={() => setIsVisitModalOpen(true)}
      />

      <WhatsAppButton />

      <AdmissionModal
        isOpen={isAdmissionModalOpen}
        onClose={() => setIsAdmissionModalOpen(false)}
      />

      <CampusVisitScheduler
        isOpen={isVisitModalOpen}
        onClose={() => setIsVisitModalOpen(false)}
      />
    </div>
  );
}

function CoursesSectionRedirect({ onOpenCoursePage }: HomePageProps) {
  useEffect(() => {
    navigateTo('/');
    window.setTimeout(() => {
      const coursesSection = document.getElementById('courses-section');
      coursesSection?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 0);
  }, []);

  return <HomePage onOpenCoursePage={onOpenCoursePage} />;
}

export default function App() {
  const pathname = usePathname();
  useScrollToTopOnRouteChange(pathname);
  const openCoursePage = (slug: CourseSlug) => navigateTo(`/courses/${slug}`);

  if (pathname === '/courses') {
    return <CoursesSectionRedirect onOpenCoursePage={openCoursePage} />;
  }

  if (pathname.startsWith('/courses/')) {
    return (
      <CourseDetailPage
        pathname={pathname}
        onNavigateHome={() => navigateTo('/')}
        onNavigateToCourses={() => navigateTo('/')}
        onNavigateCourse={(slug) => openCoursePage(slug as CourseSlug)}
      />
    );
  }

  if (pathname !== '/') {
    return <HomePage onOpenCoursePage={openCoursePage} />;
  }

  return <HomePage onOpenCoursePage={openCoursePage} />;
}
