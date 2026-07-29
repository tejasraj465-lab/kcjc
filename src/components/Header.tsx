import React, { useState, memo } from 'react';
import {
  Phone,
  Calendar,
  Menu,
  X,
  Award,
  MapPin,
  GraduationCap,
  ChevronDown
} from 'lucide-react';
import { COLLEGE_INFO } from '../data/kcjcData';
import { COURSE_PROGRAMS, COURSE_SLUGS, type CourseSlug } from '../data/coursePrograms';
import { KCJCLogo } from './KCJCLogo';

interface HeaderProps {
  onOpenAdmissionModal: () => void;
  onOpenCampusVisitModal: () => void;
  onOpenCoursePage: (slug: CourseSlug) => void;
  onSelectTab: (tabId: string) => void;
  activeTab: string;
}

export const Header: React.FC<HeaderProps> = memo(({
  onOpenAdmissionModal,
  onOpenCampusVisitModal,
  onOpenCoursePage,
  onSelectTab,
  activeTab
}) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCoursesDropdownOpen, setIsCoursesDropdownOpen] = useState(false);

  const navItems = [
    { id: 'about', label: 'About' },
    { id: 'leadership', label: 'Leadership' },
    { id: 'courses', label: 'Courses' },
    { id: 'branches', label: 'Campuses' },
    { id: 'faculty', label: 'Faculty' },
    { id: 'facilities', label: 'Facilities' },
    { id: 'gallery', label: 'Gallery' },
    { id: 'achievements', label: 'Performance' },
    { id: 'admissions', label: 'Admissions' },
    { id: 'contact', label: 'Contact' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md shadow-sm border-b border-[#D7E3F4] transition-all">
      {/* Ultra-Slim Top Info Strip */}
      <div className="bg-[#0B1F4D] text-[#EAF3FF] text-[11px] py-1 px-3 sm:px-6 border-b border-[#1C3B7A] flex justify-between items-center">
        <div className="max-w-7xl mx-auto w-full flex justify-between items-center gap-2">
          <div className="flex items-center gap-2 font-medium">
            <span className="bg-[#F4B400] text-[#0B1F4D] text-[9px] font-extrabold px-1.5 py-0.5 rounded uppercase tracking-wider">
              Admissions 2026-27
            </span>
            <span className="text-[#EAF3FF] hidden md:inline text-[11px]">
              Intermediate MPC • BiPC • MEC • CEC
            </span>
          </div>

          <div className="flex items-center gap-3 text-[11px]">
            <a
              href={`tel:${COLLEGE_INFO.helplinePhone}`}
              className="flex items-center gap-1 hover:text-[#F4B400] transition-colors"
            >
              <Phone className="w-3 h-3 text-[#F4B400]" aria-hidden="true" />
              <span className="hidden sm:inline text-[#C9D8F0]">Helpline:</span>
              <strong className="text-white font-semibold">{COLLEGE_INFO.helplinePhone}</strong>
            </a>
            <span className="text-[#7A94BF] hidden sm:inline" aria-hidden="true">|</span>
            <span className="hidden sm:flex items-center gap-1 text-[#EAF3FF]">
              <MapPin className="w-3 h-3 text-[#F4B400]" aria-hidden="true" />
              Nellore, AP
            </span>
          </div>
        </div>
      </div>

      {/* Main Compact Navbar */}
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-2 flex items-center justify-between gap-2">
        {/* Brand Logo & Title */}
        <button
          type="button"
          onClick={() => {
            onSelectTab('about');
            setIsMobileMenuOpen(false);
          }}
          className="flex items-center gap-2.5 text-left focus:outline-none rounded-lg group shrink-0"
          aria-label="Krishna Chaitanya Junior College Home"
        >
          {/* Official KCJC College Emblem Logo */}
          <KCJCLogo className="w-10 h-10 sm:w-12 sm:h-12 shrink-0 group-hover:scale-105 transition-transform" />

          <div>
            <span className="text-sm sm:text-base font-black text-[#0B1F4D] leading-none block tracking-tight group-hover:text-[#F4B400] transition-colors">
              KRISHNA CHAITANYA
            </span>
            <p className="text-[10px] font-bold text-[#F4B400] tracking-wider uppercase mt-0.5 flex items-center gap-1">
              <span>Junior College</span>
              <span className="text-[#7A94BF] font-normal">•</span>
              <span className="text-[#333333] font-extrabold">Nellore</span>
            </p>
          </div>
        </button>

        {/* Desktop Navigation Links (Visible on lg and larger) */}
        <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1" aria-label="Main Navigation">
          {navItems.map((item) => {
            if (item.id === 'courses') {
              return (
                <div
                  key={item.id}
                  className="relative"
                  onMouseEnter={() => setIsCoursesDropdownOpen(true)}
                  onMouseLeave={() => setIsCoursesDropdownOpen(false)}
                >
                  <button
                    type="button"
                    onClick={() => setIsCoursesDropdownOpen((isOpen) => !isOpen)}
                    onFocus={() => setIsCoursesDropdownOpen(true)}
                    className={`px-2 py-1 text-[11px] xl:text-xs font-bold rounded-md transition-all whitespace-nowrap inline-flex items-center gap-1 ${
                      activeTab === item.id
                        ? 'bg-[#F4B400] text-[#0B1F4D] font-extrabold'
                        : 'text-[#4A5568] hover:text-[#0B1F4D] hover:bg-[#EAF3FF]/80'
                    }`}
                    aria-expanded={isCoursesDropdownOpen}
                    aria-haspopup="menu"
                  >
                    <span>{item.label}</span>
                    <ChevronDown className={`w-3 h-3 transition-transform ${isCoursesDropdownOpen ? 'rotate-180' : ''}`} />
                  </button>

                  {isCoursesDropdownOpen && (
                    <div
                      className="absolute left-0 top-full pt-2 w-56"
                      role="menu"
                    >
                      <div className="rounded-xl border border-[#D7E3F4] bg-white p-2 shadow-xl">
                        {COURSE_SLUGS.map((slug) => {
                          const course = COURSE_PROGRAMS[slug];

                          return (
                            <button
                              key={slug}
                              type="button"
                              onClick={() => {
                                onOpenCoursePage(slug);
                                setIsCoursesDropdownOpen(false);
                              }}
                              className="w-full rounded-lg px-3 py-2 text-left transition-colors hover:bg-[#EAF3FF] focus:bg-[#EAF3FF] focus:outline-none"
                              role="menuitem"
                            >
                              <span className="flex items-center gap-2 text-xs font-black text-[#0B1F4D]">
                                <GraduationCap className="w-3.5 h-3.5 text-[#F4B400]" aria-hidden="true" />
                                {course.stream}
                              </span>
                              <span className="block pl-6 text-[10px] font-semibold text-[#4A5568]">
                                {course.title}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              );
            }

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                className={`px-2 py-1 text-[11px] xl:text-xs font-bold rounded-md transition-all whitespace-nowrap ${
                  activeTab === item.id
                    ? 'bg-[#F4B400] text-[#0B1F4D] font-extrabold'
                    : 'text-[#4A5568] hover:text-[#0B1F4D] hover:bg-[#EAF3FF]/80'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Action Buttons */}
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={onOpenCampusVisitModal}
            className="hidden sm:flex px-2.5 py-1.5 text-xs font-bold text-[#0B1F4D] bg-[#EAF3FF] hover:bg-white rounded-md border border-[#C7D8EF] items-center gap-1 transition-all whitespace-nowrap"
          >
            <Calendar className="w-3.5 h-3.5 text-[#F4B400]" aria-hidden="true" />
            <span>Visit</span>
          </button>

          <button
            type="button"
            onClick={onOpenAdmissionModal}
            className="px-3 py-1.5 text-xs font-bold text-[#0B1F4D] bg-gradient-to-r from-[#F4B400] to-[#FFD76A] hover:brightness-105 rounded-md shadow-sm transition-all flex items-center gap-1 uppercase tracking-wide whitespace-nowrap"
          >
            <Award className="w-3.5 h-3.5 text-[#0B1F4D]" aria-hidden="true" />
            <span>Admission</span>
          </button>

          {/* Mobile Hamburger Toggle */}
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-1.5 rounded-md text-[#4A5568] hover:bg-[#EAF3FF] focus:outline-none"
            aria-label="Toggle navigation menu"
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-[#0B1F4D] text-white border-t border-[#1C3B7A] px-4 py-3 space-y-1 shadow-2xl animate-in fade-in duration-150">
          <div className="grid grid-cols-2 gap-1 py-1">
            {navItems.map((item) => {
              if (item.id === 'courses') {
                return (
                  <div key={item.id} className="col-span-2 rounded-xl border border-[#1C3B7A] bg-[#102A5C]/70 p-2">
                    <div className="px-1 pb-2 text-[11px] font-black uppercase tracking-wider text-[#F4B400]">
                      Courses
                    </div>
                    <div className="grid grid-cols-2 gap-1">
                      {COURSE_SLUGS.map((slug) => {
                        const course = COURSE_PROGRAMS[slug];

                        return (
                          <button
                            key={slug}
                            type="button"
                            onClick={() => {
                              onOpenCoursePage(slug);
                              setIsMobileMenuOpen(false);
                            }}
                            className="rounded-md bg-white/10 px-3 py-2 text-left text-xs font-bold text-white transition-colors hover:bg-[#F4B400] hover:text-[#0B1F4D]"
                          >
                            {course.stream}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              }

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    onSelectTab(item.id);
                    setIsMobileMenuOpen(false);
                  }}
                  className={`text-left py-2 px-3 rounded-md text-xs font-bold transition-colors ${
                    activeTab === item.id
                      ? 'bg-[#F4B400] text-[#0B1F4D] font-extrabold'
                      : 'text-[#EAF3FF] hover:bg-[#102A5C]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <div className="pt-2 border-t border-[#1C3B7A] grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => {
                onOpenCampusVisitModal();
                setIsMobileMenuOpen(false);
              }}
              className="py-2 px-3 bg-[#102A5C] text-white font-bold text-xs rounded-md flex items-center justify-center gap-1.5"
            >
              <Calendar className="w-3.5 h-3.5 text-[#F4B400]" />
              <span>Campus Visit</span>
            </button>

            <button
              type="button"
              onClick={() => {
                onOpenAdmissionModal();
                setIsMobileMenuOpen(false);
              }}
              className="py-2 px-3 bg-[#F4B400] text-[#0B1F4D] font-bold text-xs rounded-md flex items-center justify-center gap-1.5 uppercase"
            >
              <Award className="w-3.5 h-3.5" />
              <span>Admission</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
});

Header.displayName = 'Header';
