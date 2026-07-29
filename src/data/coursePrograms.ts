import { BookOpen, FlaskConical, Landmark, Scale } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { StreamType } from '../types';

export type CourseSlug = 'mpc' | 'bipc' | 'mec' | 'cec';

export interface CourseProgramContent {
  slug: CourseSlug;
  stream: StreamType;
  name: string;
  title: string;
  subtitle: string;
  overviewTitle: string;
  overview: string;
  structureTitle: string;
  structure: string[];
  featuresTitle: string;
  features: string[];
  outcomeTitle: string;
  outcome: string;
  faqTitle: string;
  faqs: { question: string; answer: string }[];
  keySubjects: string[];
  careerOpportunities: string[];
  icon: LucideIcon;
  bannerImage: string;
  overviewImage: string;
  relatedCourses: CourseSlug[];
}

export const COURSE_PROGRAMS: Record<CourseSlug, CourseProgramContent> = {
  mpc: {
    slug: 'mpc',
    stream: 'MPC',
    name: 'MPC Spark Program',
    title: 'MPC Spark Program',
    subtitle: 'Intermediate + AP EAPCET',
    overviewTitle: 'Course Overview',
    overview: 'The MPC Spark Program at Krishna Chaitanya Junior College is designed for students who aspire to excel in both the Intermediate Public Examinations (IPE) and AP EAPCET Engineering Entrance Examination. The program builds a strong academic foundation in Mathematics, Physics, and Chemistry while integrating objective-oriented preparation for competitive examinations. Through concept-based classroom learning, regular practice sessions, continuous assessments, and academic mentoring, students develop analytical thinking, problem-solving ability, and confidence for higher education.',
    structureTitle: 'Course Structure',
    structure: [
      'Integrated preparation for Intermediate Public Examinations (IPE) and AP EAPCET',
      'Concept-based teaching in Mathematics, Physics and Chemistry',
      'Regular classroom practice',
      'Objective-based problem solving',
      'Chapter-wise assessments',
      'Full-length mock examinations',
      'Revision sessions',
      'Continuous mentoring'
    ],
    featuresTitle: 'Program Features',
    features: [
      'Strong focus on Intermediate Board preparation',
      'AP EAPCET-oriented learning',
      'Concept-driven teaching',
      'Regular assessments',
      'Performance monitoring',
      'Individual doubt clarification',
      'Personalized mentoring'
    ],
    outcomeTitle: 'Outcome',
    outcome: 'The MPC Spark Program prepares students for excellent performance in Intermediate Public Examinations while building a strong academic foundation for AP EAPCET and future engineering education.',
    faqTitle: 'Frequently Asked Questions',
    faqs: [
      {
        question: 'Who should choose the MPC Spark Program?',
        answer: 'Students who want a strong Mathematics, Physics, and Chemistry foundation with AP EAPCET preparation should consider this program.'
      },
      {
        question: 'Does the program include board and entrance preparation together?',
        answer: 'Yes. The program is planned to support Intermediate board learning and objective-oriented AP EAPCET preparation together.'
      },
      {
        question: 'How are students supported during the course?',
        answer: 'Students receive classroom teaching, regular practice, assessments, revision sessions, and academic mentoring.'
      }
    ],
    keySubjects: ['Mathematics', 'Physics', 'Chemistry'],
    careerOpportunities: ['Engineering', 'Architecture', 'Pure Sciences', 'Technology Research'],
    icon: BookOpen,
    bannerImage: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&q=80&w=1600',
    overviewImage: 'https://images.unsplash.com/photo-1513258496099-48168024aec0?auto=format&fit=crop&q=80&w=1200',
    relatedCourses: ['bipc', 'mec', 'cec']
  },
  bipc: {
    slug: 'bipc',
    stream: 'BiPC',
    name: 'BiPC Spark Program',
    title: 'BiPC Spark Program',
    subtitle: 'Intermediate + AP EAPCET',
    overviewTitle: 'Course Overview',
    overview: 'The BiPC Spark Program is designed for students aiming to excel in Intermediate Public Examinations while preparing for AP EAPCET and future studies in life sciences. The curriculum builds strong conceptual understanding in Biology, Physics, and Chemistry through structured academic planning and continuous learning.',
    structureTitle: 'Course Structure',
    structure: [
      'Integrated Intermediate + AP EAPCET preparation',
      'Biology',
      'Physics',
      'Chemistry',
      'Daily academic practice',
      'Chapter-wise assessments',
      'Mock examinations',
      'Revision',
      'Continuous mentoring'
    ],
    featuresTitle: 'Program Features',
    features: [
      'Concept-based teaching',
      'Academic monitoring',
      'Regular assessments',
      'Faculty mentoring',
      'Individual guidance'
    ],
    outcomeTitle: 'Outcome',
    outcome: 'The BiPC Spark Program helps students build strong academic foundations for higher education in life sciences and healthcare-related disciplines.',
    faqTitle: 'Frequently Asked Questions',
    faqs: [
      {
        question: 'What is the focus of the BiPC Spark Program?',
        answer: 'The program focuses on Biology, Physics, and Chemistry with support for board exams and AP EAPCET preparation.'
      },
      {
        question: 'Is there mentoring support?',
        answer: 'Yes. Students receive regular mentoring, assessments, and academic monitoring throughout the program.'
      },
      {
        question: 'What kind of careers can BiPC students pursue?',
        answer: 'BiPC students can move into life sciences, healthcare, pharmacy, and related higher education paths.'
      }
    ],
    keySubjects: ['Biology', 'Physics', 'Chemistry'],
    careerOpportunities: ['Medical and Life Sciences', 'Healthcare', 'Pharmacy', 'Biotechnology'],
    icon: FlaskConical,
    bannerImage: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=1600',
    overviewImage: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&q=80&w=1200',
    relatedCourses: ['mpc', 'mec', 'cec']
  },
  mec: {
    slug: 'mec',
    stream: 'MEC',
    name: 'MEC Program',
    title: 'MEC Program',
    subtitle: 'Mathematics • Economics • Commerce',
    overviewTitle: 'Course Overview',
    overview: 'The MEC Program provides students with a strong academic foundation in Mathematics, Economics, and Commerce while preparing them for higher education in commerce, finance, business, and management.',
    structureTitle: 'Course Structure',
    structure: [
      'Concept-based teaching',
      'Regular assessments',
      'Revision',
      'Academic mentoring',
      'Structured syllabus completion'
    ],
    featuresTitle: 'Program Features',
    features: [
      'Commerce-focused learning',
      'Business fundamentals',
      'Economics concepts',
      'Continuous monitoring',
      'Career guidance'
    ],
    outcomeTitle: 'Outcome',
    outcome: 'The MEC Program prepares students for higher education in Commerce, Business Administration, Finance, Economics, and Management.',
    faqTitle: 'Frequently Asked Questions',
    faqs: [
      {
        question: 'Who is MEC best suited for?',
        answer: 'MEC is a strong choice for students who want to study commerce, finance, economics, and management after Intermediate.'
      },
      {
        question: 'Does MEC include regular assessments?',
        answer: 'Yes. The program includes concept-based teaching, regular assessments, revision, and mentoring.'
      },
      {
        question: 'What areas can MEC students move into later?',
        answer: 'Students can continue into commerce, finance, business administration, and economics-related higher education.'
      }
    ],
    keySubjects: ['Mathematics', 'Economics', 'Commerce'],
    careerOpportunities: ['Commerce', 'Business Administration', 'Finance', 'Management'],
    icon: Landmark,
    bannerImage: 'https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?auto=format&fit=crop&q=80&w=1600',
    overviewImage: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=1200',
    relatedCourses: ['mpc', 'bipc', 'cec']
  },
  cec: {
    slug: 'cec',
    stream: 'CEC',
    name: 'CEC Program',
    title: 'CEC Program',
    subtitle: 'Civics • Economics • Commerce',
    overviewTitle: 'Course Overview',
    overview: 'The CEC Program develops students\' understanding of Civics, Economics, and Commerce while preparing them for higher education in law, management, commerce, public administration, and social sciences.',
    structureTitle: 'Course Structure',
    structure: [
      'Concept-based teaching',
      'Academic assessments',
      'Revision',
      'Mentoring',
      'Structured learning'
    ],
    featuresTitle: 'Program Features',
    features: [
      'Commerce foundation',
      'Social science learning',
      'Regular monitoring',
      'Career guidance',
      'Faculty mentoring'
    ],
    outcomeTitle: 'Outcome',
    outcome: 'The CEC Program prepares students for higher education in Commerce, Law, Public Administration, Humanities, and related academic fields.',
    faqTitle: 'Frequently Asked Questions',
    faqs: [
      {
        question: 'What does CEC focus on?',
        answer: 'CEC focuses on Civics, Economics, and Commerce with structured learning and mentoring support.'
      },
      {
        question: 'Can CEC students pursue law or public administration?',
        answer: 'Yes. The program supports students interested in law, public administration, humanities, and commerce-related studies.'
      },
      {
        question: 'How are students tracked academically?',
        answer: 'Students receive regular assessments, revision support, and faculty mentoring throughout the course.'
      }
    ],
    keySubjects: ['Civics', 'Economics', 'Commerce'],
    careerOpportunities: ['Law', 'Public Administration', 'Commerce', 'Humanities'],
    icon: Scale,
    bannerImage: 'https://images.unsplash.com/photo-1528747045269-390fe33c19f2?auto=format&fit=crop&q=80&w=1600',
    overviewImage: 'https://images.unsplash.com/photo-1521336575822-6da63fb45455?auto=format&fit=crop&q=80&w=1200',
    relatedCourses: ['mpc', 'bipc', 'mec']
  }
};

export const COURSE_SLUGS: CourseSlug[] = ['mpc', 'bipc', 'mec', 'cec'];
