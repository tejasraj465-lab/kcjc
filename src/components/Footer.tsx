import React from 'react';
import {
  GraduationCap,
  Phone,
  Mail,
  MapPin,
  ChevronRight,
  Instagram
} from 'lucide-react';
import { COLLEGE_INFO } from '../data/kcjcData';
import { KCJCLogo } from './KCJCLogo';

interface FooterProps {
  onSelectTab: (tabId: string) => void;
  onOpenAdmissionModal: () => void;
  onOpenCampusVisitModal: () => void;
  onOpenCoursesPage: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onSelectTab,
  onOpenAdmissionModal,
  onOpenCampusVisitModal,
  onOpenCoursesPage
}) => {
  return (
    <footer className="bg-[#0B1F4D] text-[#EAF3FF] border-t border-[#1C3B7A] pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pb-12 border-b border-white/10">
          
          {/* Col 1: Brand & Contact Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <KCJCLogo className="w-12 h-12 shrink-0" />
              <div>
                <h3 className="text-lg font-extrabold text-white tracking-tight">
                  KRISHNA CHAITANYA JUNIOR COLLEGE
                </h3>
                <p className="text-xs font-semibold text-[#F4B400] uppercase tracking-wider">
                  Nellore, Andhra Pradesh
                </p>
              </div>
            </div>

            <p className="text-xs text-[#D7E3F4] leading-relaxed max-w-sm">
              Recognized by Board of Intermediate Education, Andhra Pradesh (BIEAP). College Code: {COLLEGE_INFO.collegeCode}. Offering Intermediate education integrated with entrance examination coaching.
            </p>

            <div className="space-y-2 pt-2 text-xs">
              <div className="flex items-start gap-2 text-[#EAF3FF]">
                <MapPin className="w-4 h-4 text-[#F4B400] shrink-0 mt-0.5" />
                <span>{COLLEGE_INFO.campusAddress}</span>
              </div>
              <div className="flex items-center gap-2 text-[#EAF3FF]">
                <Phone className="w-4 h-4 text-[#F4B400] shrink-0" />
                <span>Admission Helpline: <strong className="text-white">{COLLEGE_INFO.admissionHelpline}</strong></span>
              </div>
              <div className="flex items-center gap-2 text-[#EAF3FF]">
                <Mail className="w-4 h-4 text-[#F4B400] shrink-0" />
                <span>{COLLEGE_INFO.email}</span>
              </div>
              <div className="flex items-center gap-2 text-[#EAF3FF]">
                <Instagram className="w-4 h-4 text-[#F4B400] shrink-0" />
                <a
                  href={COLLEGE_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#F4B400] hover:underline"
                >
                  Instagram: <strong className="text-white">{COLLEGE_INFO.instagramHandle}</strong>
                </a>
              </div>
            </div>
          </div>

          {/* Col 2: Website Sections */}
          <div>
            <h4 className="text-xs font-bold text-[#F4B400] uppercase tracking-wider mb-4">
              Website Navigation
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button type="button" onClick={() => onSelectTab('about')} className="hover:text-[#F4B400] transition-colors flex items-center gap-1">
                  <ChevronRight className="w-3 h-3 text-[#F4B400]" />
                  <span>About KCJC</span>
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onSelectTab('leadership')} className="hover:text-[#F4B400] transition-colors flex items-center gap-1">
                  <ChevronRight className="w-3 h-3 text-[#F4B400]" />
                  <span>Leadership Team</span>
                </button>
              </li>
              <li>
                <button type="button" onClick={onOpenCoursesPage} className="hover:text-[#F4B400] transition-colors flex items-center gap-1">
                  <ChevronRight className="w-3 h-3 text-[#F4B400]" />
                  <span>Intermediate Courses</span>
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onSelectTab('branches')} className="hover:text-[#F4B400] transition-colors flex items-center gap-1">
                  <ChevronRight className="w-3 h-3 text-[#F4B400]" />
                  <span>Campuses & Sub Branches</span>
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onSelectTab('faculty')} className="hover:text-[#F4B400] transition-colors flex items-center gap-1">
                  <ChevronRight className="w-3 h-3 text-[#F4B400]" />
                  <span>Faculty & Mentors</span>
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onSelectTab('facilities')} className="hover:text-[#F4B400] transition-colors flex items-center gap-1">
                  <ChevronRight className="w-3 h-3 text-[#F4B400]" />
                  <span>Campus Facilities</span>
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onSelectTab('gallery')} className="hover:text-[#F4B400] transition-colors flex items-center gap-1">
                  <ChevronRight className="w-3 h-3 text-[#F4B400]" />
                  <span>Photo Gallery</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Admissions & Actions */}
          <div>
            <h4 className="text-xs font-bold text-[#F4B400] uppercase tracking-wider mb-4">
              Admissions 2026-27
            </h4>
            <div className="space-y-3 text-xs">
              <button
                type="button"
                onClick={() => onSelectTab('admissions')}
                className="w-full py-2.5 px-3 bg-gradient-to-r from-[#F4B400] to-[#FFD76A] text-[#0B1F4D] font-bold rounded-lg uppercase tracking-wider text-[11px] shadow hover:brightness-110"
              >
                Admission Enquiry Form
              </button>

              <button
                type="button"
                onClick={onOpenCampusVisitModal}
                className="w-full py-2.5 px-3 bg-white/10 hover:bg-white/15 text-white font-bold rounded-lg border border-white/15 text-[11px]"
              >
                Schedule Campus Visit
              </button>

              <div className="p-3 bg-white/10 rounded-lg border border-white/10 text-[10px] text-[#EAF3FF]">
                BIEAP Affiliation: <span className="text-[#F4B400] font-bold">{COLLEGE_INFO.collegeCode}</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-[#C9D8F0] gap-4">
          <div>
            © {new Date().getFullYear()} Krishna Chaitanya Junior College, Nellore. All Rights Reserved.
          </div>
          <div className="flex items-center gap-4 text-[11px]">
            <span>Terms of Admission</span>
            <span>•</span>
            <span className="text-[#F4B400] font-semibold">Affiliated to BIEAP</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
