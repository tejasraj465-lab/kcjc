import {
  CourseProgram,
  RankHolder,
  FacultyMember,
  Testimonial,
  CampusFacility,
  LeadershipMember,
  CollegeBranch
} from '../types';

export const COLLEGE_INFO = {
  name: 'Krishna Chaitanya Junior College',
  shortName: 'KCJC',
  tagline: 'Quality Intermediate Education with Integrated Entrance Coaching',
  location: 'Nellore, Andhra Pradesh',
  established: 2007,
  affiliation: 'Recognized by Board of Intermediate Education, Andhra Pradesh (BIEAP)',
  collegeCode: 'AP-JCL-NEL-0812',
  logoUrl: 'https://images.unsplash.com/photo-1592280771190-3e2e4d571952?auto=format&fit=crop&q=80&w=200',
  campusAddress: 'Trunk Road, Opposite Town Hall, Nellore, Andhra Pradesh - 524001',
  helplinePhone: '+91 94402 88888',
  admissionHelpline: '+91 98481 99999',
  email: 'admissions@krishnachaitanya.edu.in',
  visitingHours: 'Monday – Saturday: 9:00 AM – 6:00 PM',
  instagramUrl: 'https://www.instagram.com/krishnachaitanyacollege/',
  instagramHandle: '@krishnachaitanyacollege',
  aboutOverview: 'Krishna Chaitanya Junior College (KCJC), established in 2007 in Nellore, is a premier educational institution offering Intermediate education (MPC, BiPC, MEC, CEC) integrated with entrance coaching for JEE, NEET, AP EAMCET, and Civils/Law foundation. Affiliated with the Board of Intermediate Education, Andhra Pradesh, KCJC is committed to disciplined academic learning, dedicated faculty guidance, and student-centered support.',
  keyHighlights: [
    'Affiliated with BIEAP (Board of Intermediate Education, Andhra Pradesh)',
    'Integrated Coaching for JEE Main, NEET & AP EAMCET',
    'Experienced Full-Time Faculty Team',
    'Modern Classrooms, Science Labs & CBT Computer Labs',
    'Separate Gated Hostels for Boys & Girls with Dining',
    'Regular Academic Progress Tracking & Parent Communication'
  ]
};

export const COURSES: CourseProgram[] = [
  {
    id: 'mpc-jee',
    name: 'MPC + Integrated JEE (Main & Advanced) / AP EAMCET',
    stream: 'MPC',
    tagline: 'Mathematics, Physics, Chemistry with Engineering Entrance Coaching',
    coachingIntegrated: ['JEE Main', 'JEE Advanced', 'AP EAMCET'],
    duration: '2 Years (1st & 2nd Year Intermediate)',
    eligibility: 'Pass in 10th Class (SSC / CBSE / ICSE or equivalent)',
    description: 'Combines the Andhra Pradesh Board Intermediate MPC syllabus with systematic coaching for national and state engineering entrance examinations.',
    keySubjects: ['Mathematics (1A, 1B, 2A, 2B)', 'Physics', 'Chemistry'],
    careerProspects: ['Engineering (CSE, ECE, Mechanical, Civil, AI/ML)', 'Architecture', 'Pure Sciences & Technology Research'],
    topDestinations: ['IITs, NITs, IIITs, BITS, Deemed Universities, State Engineering Colleges'],
    batchSize: 40,
    highlightBadge: 'Integrated Engineering Stream',
    weeklySchedule: {
      theoryHours: 24,
      labHours: 6,
      mockTests: 3,
      doubtClearing: 8
    }
  },
  {
    id: 'bipc-neet',
    name: 'BiPC + Integrated NEET Medical / AP EAMCET',
    stream: 'BiPC',
    tagline: 'Biology, Physics, Chemistry with Medical Entrance Coaching',
    coachingIntegrated: ['NEET-UG', 'AP EAMCET (Agriculture/Pharmacy)'],
    duration: '2 Years (1st & 2nd Year Intermediate)',
    eligibility: 'Pass in 10th Class (SSC / CBSE / ICSE or equivalent)',
    description: 'Comprehensive coverage of Board Biology, Physics, and Chemistry alongside NCERT-based medical entrance preparation for NEET-UG and AP EAMCET.',
    keySubjects: ['Botany', 'Zoology', 'Physics', 'Chemistry'],
    careerProspects: ['MBBS', 'BDS', 'BAMS/BHMS', 'Veterinary Science', 'Agriculture', 'Pharmacy & Biotechnology'],
    topDestinations: ['Government Medical Colleges, AIIMS, State Universities, Pharmacy Institutes'],
    batchSize: 40,
    highlightBadge: 'Integrated Medical Stream',
    weeklySchedule: {
      theoryHours: 26,
      labHours: 6,
      mockTests: 3,
      doubtClearing: 8
    }
  },
  {
    id: 'mec-ca',
    name: 'MEC + Commerce & Management Foundation',
    stream: 'MEC',
    tagline: 'Mathematics, Economics, Commerce with Academic & Professional Foundations',
    coachingIntegrated: ['Commerce & Accountancy', 'Management Entrance Prep'],
    duration: '2 Years (1st & 2nd Year Intermediate)',
    eligibility: 'Pass in 10th Class (SSC / CBSE / ICSE or equivalent)',
    description: 'Integrates Intermediate MEC board coursework with quantitative reasoning, economics, and accountancy fundamentals for higher education and career success.',
    keySubjects: ['Mathematics', 'Economics', 'Commerce & Accountancy'],
    careerProspects: ['Business Administration (BBA/BCom)', 'Banking & Finance', 'Corporate Management', 'Economics & Statistics'],
    topDestinations: ['Top Commerce Colleges, Universities, Business Schools'],
    batchSize: 40,
    highlightBadge: 'Integrated Commerce & Finance Stream',
    weeklySchedule: {
      theoryHours: 22,
      labHours: 4,
      mockTests: 2,
      doubtClearing: 6
    }
  },
  {
    id: 'cec-civils',
    name: 'CEC + Civils & Law Foundation',
    stream: 'CEC',
    tagline: 'Civics, Economics, Commerce with Foundation Training',
    coachingIntegrated: ['Civils Foundation', 'CLAT / Law Entrance'],
    duration: '2 Years (1st & 2nd Year Intermediate)',
    eligibility: 'Pass in 10th Class (SSC / CBSE / ICSE or equivalent)',
    description: 'Provides a solid grounding in Civics, Economics, and Commerce along with foundational exposure to General Studies, Law Entrance (CLAT), and Public Administration.',
    keySubjects: ['Civics', 'Economics', 'Commerce'],
    careerProspects: ['Civil Services (UPSC/APPSC)', 'Legal Profession (Corporate & Litigation)', 'Public Policy', 'Business & Governance'],
    topDestinations: ['National Law Universities (NLUs), Central & State Universities'],
    batchSize: 40,
    highlightBadge: 'Integrated Arts & Commerce Stream',
    weeklySchedule: {
      theoryHours: 20,
      labHours: 4,
      mockTests: 2,
      doubtClearing: 6
    }
  }
];

export const TOP_RANKERS: RankHolder[] = [
  {
    id: 'rank-1',
    name: 'P. Sai Vardhan Reddy',
    exam: 'JEE Advanced',
    rank: 'Qualified for IIT Admission',
    stream: 'MPC',
    year: '2025',
    hometown: 'Nellore',
    photoUrl: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=400',
    quote: 'The systematic faculty guidance and regular practice tests at KCJC helped me build clear fundamentals in Physics and Mathematics.',
    parentName: 'P. Venkata Subbaiah',
    parentOccupation: 'Government Service',
    collegeAdmitted: 'IIT Madras'
  },
  {
    id: 'rank-2',
    name: 'K. Sravani',
    exam: 'AP EAMCET',
    rank: 'Top State Qualifier',
    stream: 'MPC',
    year: '2025',
    hometown: 'Gudur, Nellore Dist',
    photoUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400',
    quote: 'The disciplined campus routine and approachable lecturers made my 2-year Intermediate study smooth and structured.',
    parentName: 'K. Madhusudhan Rao',
    parentOccupation: 'Business',
    collegeAdmitted: 'JNTU Kakinada'
  },
  {
    id: 'rank-3',
    name: 'M. Harshitha',
    exam: 'NEET UG',
    rank: 'High Score Qualifier',
    stream: 'BiPC',
    year: '2025',
    hometown: 'Kavali',
    photoUrl: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=400',
    quote: 'Detailed NCERT coverage by our Biology and Chemistry lecturers gave me confidence during the final NEET examination.',
    parentName: 'Dr. M. Ramaniah',
    parentOccupation: 'Medical Officer',
    collegeAdmitted: 'Government Medical College'
  },
  {
    id: 'rank-4',
    name: 'V. Teja Sree',
    exam: 'CA Foundation',
    rank: 'First Attempt Qualifier',
    stream: 'MEC',
    year: '2024',
    hometown: 'Atmakur, Nellore',
    photoUrl: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&q=80&w=400',
    quote: 'Clearing CA Foundation alongside 2nd year Intermediate exams was possible because of well-planned Commerce classes.',
    parentName: 'V. Sundara Ramaiah',
    parentOccupation: 'Accountant',
    collegeAdmitted: 'ICAI CA Intermediate'
  }
];

export const FACULTY_MEMBERS: FacultyMember[] = [
  {
    id: 'fac-1',
    name: 'Prof. K. Rama Krishna',
    role: 'Senior Faculty & HOD - Mathematics',
    subject: 'Mathematics (Algebra, Calculus & Coordinate Geometry)',
    experienceYears: 22,
    almaMater: 'M.Sc. Mathematics',
    ranksProduced: 'Guided numerous JEE and EAMCET rankers over two decades',
    bio: 'Dedicated mathematics educator focused on step-by-step problem-solving methods and conceptual accuracy.',
    photoUrl: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400',
    specialization: 'Mathematics for Intermediate & Entrance Exams'
  },
  {
    id: 'fac-2',
    name: 'Dr. V. Subba Rao',
    role: 'Senior Faculty & Academic Coordinator',
    subject: 'Physics (Mechanics, Electromagnetism & Optics)',
    experienceYears: 19,
    almaMater: 'Ph.D. in Physics',
    ranksProduced: 'Mentored state top scorers in Physics',
    bio: 'Experienced physics teacher specializing in making complex concepts easy to understand through practical examples.',
    photoUrl: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=400',
    specialization: 'Physics Theory and Numerical Problem Solving'
  },
  {
    id: 'fac-3',
    name: 'Smt. S. Anitha Reddy',
    role: 'Senior Faculty - Chemistry',
    subject: 'Organic, Inorganic & Physical Chemistry',
    experienceYears: 16,
    almaMater: 'M.Sc. Chemistry',
    ranksProduced: 'Guided top NEET & IPE Board Chemistry scorers',
    bio: 'Focuses on NCERT alignment, reaction mechanisms, and systematic revision for board and entrance exams.',
    photoUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400',
    specialization: 'Chemistry for Board & Entrance Coaching'
  },
  {
    id: 'fac-4',
    name: 'Sri C. Murali Mohan',
    role: 'Head of Commerce & Economics Department',
    subject: 'Accountancy, Commerce & Economics',
    experienceYears: 18,
    almaMater: 'M.Com, FCA',
    ranksProduced: 'Mentored MEC & CEC students for CA Foundation success',
    bio: 'Brings practical accounting insights and exam preparation strategies to MEC and CEC students.',
    photoUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=400',
    specialization: 'Accountancy and Business Mathematics'
  }
];

export const CAMPUS_FACILITIES: CampusFacility[] = [
  {
    id: 'fac-classrooms',
    title: 'Spacious & Well-Ventilated Classrooms',
    category: 'Academics',
    description: 'Classrooms equipped with comfortable seating, digital display tools, and proper lighting for an optimal learning atmosphere.',
    imageUrl: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&q=80&w=800',
    highlights: ['Comfortable seating arrangements', 'Digital display & audio aids', 'Well-ventilated learning halls']
  },
  {
    id: 'fac-labs',
    title: 'Physics, Chemistry & Computer Laboratories',
    category: 'Academics',
    description: 'Fully equipped science labs for practical experiments and a computer lab for computer-based entrance exam practice.',
    imageUrl: 'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&q=80&w=800',
    highlights: ['Standard science equipment & reagents', 'Computer lab terminals for practice tests', 'Supervised lab instruction']
  },
  {
    id: 'fac-hostels',
    title: 'Residential Hostels (Separate for Boys & Girls)',
    category: 'Hostel',
    description: 'Clean and secure residential facilities with wardens, study hours, solar water supply, and security.',
    imageUrl: 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&q=80&w=800',
    highlights: ['Separate boys and girls buildings', 'Resident warden supervision', 'Gated security & study halls']
  },
  {
    id: 'fac-dining',
    title: 'Hygienic Dining & Drinking Water',
    category: 'Dining',
    description: 'Mess facility serving fresh South Indian meals daily, along with purified RO drinking water across the campus.',
    imageUrl: 'https://images.unsplash.com/photo-1567521464027-f127ff144326?auto=format&fit=crop&q=80&w=800',
    highlights: ['Freshly cooked daily menu', 'RO purified drinking water', 'Clean dining halls']
  }
];

export const GALLERY_IMAGES = [
  {
    id: 'gal-1',
    title: 'Main Academic Building',
    category: 'Campus',
    imageUrl: 'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&q=80&w=800',
    caption: 'Front view of Krishna Chaitanya Junior College main building, Trunk Road, Nellore.'
  },
  {
    id: 'gal-2',
    title: 'Interactive Classroom',
    category: 'Classrooms',
    imageUrl: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&q=80&w=800',
    caption: 'Students attending a lecture in a spacious classroom.'
  },
  {
    id: 'gal-3',
    title: 'Science Laboratory',
    category: 'Labs',
    imageUrl: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&q=80&w=800',
    caption: 'Practical session in the Chemistry laboratory.'
  },
  {
    id: 'gal-4',
    title: 'Computer Practice Lab',
    category: 'Labs',
    imageUrl: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=800',
    caption: 'Computer terminals used for online mock test practice.'
  },
  {
    id: 'gal-5',
    title: 'College Library',
    category: 'Library',
    imageUrl: 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&q=80&w=800',
    caption: 'Reference books, textbooks, and study space in the library.'
  },
  {
    id: 'gal-6',
    title: 'Hostel Facility',
    category: 'Hostels',
    imageUrl: 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&q=80&w=800',
    caption: 'Clean and organized student accommodation.'
  }
];

export const FREQUENT_QUESTIONS = [
  {
    question: 'What courses are offered at Krishna Chaitanya Junior College?',
    answer: 'KCJC offers 2-year Intermediate programs recognized by BIEAP: MPC (Mathematics, Physics, Chemistry), BiPC (Biology, Physics, Chemistry), MEC (Mathematics, Economics, Commerce), and CEC (Civics, Economics, Commerce), integrated with entrance exam coaching for JEE, NEET, EAMCET, and CA Foundation.'
  },
  {
    question: 'Is Krishna Chaitanya Junior College affiliated with the AP State Board?',
    answer: 'Yes, KCJC is recognized and affiliated with the Board of Intermediate Education, Andhra Pradesh (BIEAP), under College Code AP-JCL-NEL-0812.'
  },
  {
    question: 'Are hostel facilities available for outstation students?',
    answer: 'Yes, KCJC provides separate residential hostels for boys and girls with resident wardens, study hours, security, and mess facilities serving hygienic meals.'
  },
  {
    question: 'How do I apply for admission to KCJC?',
    answer: 'Parents and students can visit our campus on Trunk Road, Nellore, submit an online enquiry through our website, or call our admission helpline at +91 94402 88888 / +91 98481 99999 for admission details.'
  }
];

export const LEADERSHIP_MEMBERS: LeadershipMember[] = [
  {
    id: 'founder-p-chandra-sekhar-reddy',
    name: 'Sri P. Chandra Sekhar Reddy',
    designation: 'Founder',
    experienceYears: 28,
    qualifications: 'M.Sc. (Maths - S.V. University), B.Ed., M.B.A.',
    photoUrl: 'https://ik.imagekit.io/tejasraju/Screenshot%202026-07-27%20162307.png?updatedAt=1785158548267',
    quote: 'His passion and commitment has inspired the college staff and students in their continuing pursuit of excellence for long-term and influential careers.',
    signatureTitle: 'Founder & Driving Force, Krishna Chaitanya Educational Institutions',
    visionStatement: 'To steer Krishna Chaitanya towards the heights of human excellence through versatile teaching, moral values, and rigorous academic guidance.',
    personalMessageToParents: 'Respected Parents, Krishna Chaitanya was built on a vision to set up an institution of learning that guides every student through humble beginnings to personal and professional excellence.',
    fullMessageToParents: `Dear Respected Parents & Students,

Sri Parvatha Reddy Chandra Sekhar Reddy was born in Vallipedu village in Nellore, Andhra Pradesh on 26 June 1972. He completed his post-graduation in Mathematics from Sri Venkateswara University (S.V. University).

Sri P. Chandra Sekhar Reddy had his humble beginning as a lecturer in mathematics. In no time, he became popular among the student community through his versatile teaching style. As a dedicated educator, he visualized setting up an institution of learning that would empower students across SPSR Nellore District.

Today, he is the Driving Force behind Krishna Chaitanya who steers the college towards the heights of human excellence. His passion and commitment inspire the college staff and students in their continuing pursuit of excellence for long-term and influential careers.

Direct Contact: 9248188888

Warm Regards,
Sri Parvatha Reddy Chandra Sekhar Reddy, M.Sc. (Maths), B.Ed., M.B.A.
Founder & Driving Force, Krishna Chaitanya Educational Institutions`,
    educationalBackground: [
      'Born on 26 June 1972 in Vallipedu Village, Nellore District, Andhra Pradesh',
      'Post-Graduation M.Sc. in Mathematics — Sri Venkateswara University (S.V. University)',
      'B.Ed. & M.B.A. in Educational Leadership',
      'Started as a Lecturer in Mathematics and grew into a renowned master educator'
    ],
    keyAchievements: [
      { title: 'Founding Visionary', subtitle: 'Driving force behind Krishna Chaitanya Educational Institutions' },
      { title: 'Direct Student Contact', subtitle: 'Direct Helpline & Contact: 9248188888' },
      { title: 'Versatile Math Educator', subtitle: 'Renowned for inspiring teaching methods and student-centric mentoring' }
    ],
    stats: [
      { label: 'Teaching & Leadership', value: '28+ Yrs', description: 'Years guiding students in S.V. University region & Nellore' },
      { label: 'Cell Contact', value: '9248188888', description: 'Direct management line for student & parent guidance' },
      { label: 'Rooted In Nellore', value: 'Vallipedu', description: 'Native of Vallipedu village, Nellore district' }
    ],
    timelineMilestones: [
      { year: '1972', title: 'Born in Vallipedu', description: 'Born in Vallipedu village, Nellore district on 26 June 1972.' },
      { year: '1995', title: 'M.Sc. Maths (S.V. University)', description: 'Completed post-graduation in Mathematics at SVU and began career as a Math lecturer.' },
      { year: '2007', title: 'Founded Krishna Chaitanya', description: 'Established Krishna Chaitanya Junior College to steer students towards human excellence.' },
      { year: '2025', title: 'Continuous Pursuit of Excellence', description: 'Inspiring thousands of Intermediate & entrance aspirants across Andhra Pradesh.' }
    ]
  },
  {
    id: 'md-a-krishna-chaitanya',
    name: 'Sri P. Rana Promod Reddy',
    designation: 'Managing Director',
    experienceYears: 9,
    qualifications: 'M.Tech, MBA',
    photoUrl: 'https://ik.imagekit.io/tejasraju/Screenshot%202026-07-27%20162221.png',
    quote: 'Combining modern learning technology with personal mentoring ensures our students stay ahead in competitive exams.',
    signatureTitle: 'Managing Director, KCJC Campuses',
    visionStatement: 'To modernize Intermediate science and commerce education with digital practice labs, structured testing, and comprehensive student support.',
    personalMessageToParents: 'Dear Parents, our focus is on structured daily routines, concept clarity in Physics, Chemistry, Maths & Biology, and individual student progress tracking.',
    fullMessageToParents: `Dear Parents & Aspirants,

As Managing Director of Krishna Chaitanya Educational Institutions, my goal is to ensure our students receive modern classroom instruction, computer-based testing practice, and continuous academic guidance.

We integrate standard Intermediate Board (BIEAP) syllabus coverage with daily practice problem (DPP) sessions for JEE Main, NEET UG, and AP EAMCET/EAPCET.

Our campus facilities, hostel dining, and faculty team are dedicated to supporting your child's educational journey.

Warm Regards,
Sri R.V. Krishna Chaitanya, M.Tech, MBA
Managing Director, KCJC`,
    educationalBackground: [
      'M.Tech in Computer Science & MBA in Educational Management',
      '20+ Years Administrative & Academic Management Experience'
    ],
    keyAchievements: [
      { title: 'Digital Test Hubs', subtitle: 'Computer-Based Practice Labs for JEE & NEET CBT pattern' },
      { title: 'Academic Scheduling', subtitle: 'Integrated Board + Entrance daily study schedules' },
      { title: 'Campus Expansion', subtitle: 'Modernizing Vedayapalem & Magunta Layout Girls Campuses' }
    ],
    stats: [
      { label: 'Coaching Focus', value: 'JEE / NEET', description: 'Structured practice tests and doubt resolution' },
      { label: 'Lab Infrastructure', value: 'Modern', description: 'Equipped Science and CBT Computer practice centers' },
      { label: 'Parent Connect', value: 'Direct', description: 'Regular SMS updates and progress reports' }
    ],
    timelineMilestones: [
      { year: '2005', title: 'Academic Administration', description: 'Introduced structured competitive exam schedules.' },
      { year: '2012', title: 'CBT Practice Hubs', description: 'Launched computer practice terminals for online entrance exams.' },
      { year: '2025', title: 'Student Excellence', description: 'Overseeing daily operations and academic standards across campuses.' }
    ]
  },
  {
    id: 'director-dr-rv-krishna-reddy',
    name: 'Sri Dr. R.V. Krishna Reddy',
    designation: 'Director & Co-Founder',
    experienceYears: 25,
    qualifications: 'M.Sc. (Maths), M.Sc. (Stat), M.Sc. (IT), M.Ed., M.B.A., M.Phil, Ph.D.',
    photoUrl: 'https://ik.imagekit.io/tejasraju/image.png?updatedAt=1785158598157',
    quote: 'He believes in taking teaching challenges head on and designing innovative techniques in teaching to create the best possible student outcomes.',
    signatureTitle: 'Director & Co-Founder, Krishna Chaitanya Educational Institutions',
    visionStatement: 'To empower students with deep mathematical and scientific understanding through innovative teaching techniques, continuous lecturer guidance, and unwavering dedication.',
    personalMessageToParents: 'Respected Parents, Krishna Chaitanya was built on simplicity, sincerity, and hard work. We take teaching challenges head on and guide every lecturer and student towards academic triumph.',
    fullMessageToParents: `Dear Respected Parents & Students,

Sri Dr. R.V. Krishna Reddy was born in Mypadu village in Nellore, Andhra Pradesh on 31 August 1964. He completed his post-graduation in Mathematics from Sri Venkateswara University (S.V. University).

He is a person of profound knowledge and vast experience spanning over 25 years in the field of teaching. He co-founded the college with Sri P. Chandra Sekhar Reddy in 1998.

A man with Simplicity, Sincerity, and Hard Working nature, Dr. R.V. Krishna Reddy believes in confronting teaching challenges head on. He has held the mantle of designing innovative techniques in teaching to create the best possible outcomes.

He has been continuously guiding and monitoring lecturers for student success. As a dedicated person, he has inspired the teaching, non-teaching, and student community of the college—leading Krishna Chaitanya to achieve exceptional academic results.

Direct Contact / Cell: 9248748129

Warm Regards,
Sri Dr. R.V. Krishna Reddy, M.Sc. (Maths), M.Sc. (Stat), M.Sc. (IT), M.Ed., M.B.A., M.Phil, Ph.D.
Director & Co-Founder, Krishna Chaitanya Educational Institutions`,
    educationalBackground: [
      'Born on 31 August 1964 in Mypadu Village, Nellore District, Andhra Pradesh',
      'Post-Graduation M.Sc. in Mathematics — Sri Venkateswara University (S.V. University)',
      'M.Sc. (Stat), M.Sc. (IT), M.Ed., M.B.A., M.Phil, Ph.D.',
      'Vast experience spanning over 25 years in teaching & academic direction',
      'Co-founded Krishna Chaitanya alongside Sri P. Chandra Sekhar Reddy in 1998'
    ],
    keyAchievements: [
      { title: 'Co-Founded College in 1998', subtitle: 'Established Krishna Chaitanya alongside Sri P. Chandra Sekhar Reddy' },
      { title: 'Distinguished Educator', subtitle: 'Holder of Ph.D., M.Phil, M.Sc. (Maths, Stat, IT), M.Ed., M.B.A.' },
      { title: 'Direct Management Cell', subtitle: 'Direct Helpline & Cell: 9248748129 for academic guidance' }
    ],
    stats: [
      { label: 'Teaching Experience', value: '25+ Yrs', description: 'Years of teaching excellence and academic leadership' },
      { label: 'Cell Contact', value: '9248748129', description: 'Direct contact line for Director\'s office' },
      { label: 'Rooted In Nellore', value: 'Mypadu', description: 'Native of Mypadu village, Nellore district' }
    ],
    timelineMilestones: [
      { year: '1964', title: 'Born in Mypadu', description: 'Born in Mypadu village, Nellore district on 31 August 1964.' },
      { year: '1988', title: 'M.Sc. Maths (SVU)', description: 'Completed post-graduation in Mathematics at Sri Venkateswara University.' },
      { year: '1998', title: 'Co-Founded Krishna Chaitanya', description: 'Started the college with Sri P. Chandra Sekhar Reddy.' },
      { year: '2025', title: 'Innovative Pedagogy', description: 'Continuously guiding and monitoring lecturers for student success.' }
    ]
  }
];

export const CAMPUS_BRANCHES: CollegeBranch[] = [
  {
    id: 'branch-main-trunkroad',
    name: 'KCJC Main Campus (Trunk Road)',
    type: 'Main Campus',
    address: 'Trunk Road, Opposite Town Hall, Nellore, AP - 524001',
    landmark: 'Opposite Town Hall',
    city: 'Nellore',
    district: 'SPSR Nellore',
    phone: '+91 94402 88888',
    contactPerson: 'Admissions Office / Principal Office',
    offeredStreams: ['MPC', 'BiPC', 'MEC', 'CEC'],
    hasHostel: true,
    hostelType: 'Boys & Girls',
    imageUrl: 'https://ik.imagekit.io/tejasraju/IMG_20260727_191203.jpg.jpeg',
    googleMapUrl: 'https://maps.google.com/?q=Trunk+Road+Nellore+Andhra+Pradesh',
    highlights: [
      'BIEAP College Code: AP-JCL-NEL-0812',
      'Integrated JEE / NEET / EAMCET Coaching',
      'Central Science & Computer Labs',
      'Separate Hostels with Dining Mess'
    ]
  },
  {
    id: 'branch-vedayapalem',
    name: 'KCJC Vedayapalem Campus',
    type: 'Sub Branch',
    address: 'GT Road Junction, Near Railway Overbridge, Vedayapalem, Nellore, AP - 524004',
    landmark: 'Vedayapalem GT Road Junction',
    city: 'Nellore',
    district: 'SPSR Nellore',
    phone: '+91 98481 99999',
    contactPerson: 'Branch Coordinator - Sri M. V. Subbaiah',
    offeredStreams: ['MPC', 'BiPC', 'MEC'],
    hasHostel: true,
    hostelType: 'Boys Only',
    imageUrl: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&q=80&w=800',
    googleMapUrl: 'https://maps.google.com/?q=Vedayapalem+Nellore+Andhra+Pradesh',
    highlights: [
      'Specialized JEE & EAMCET Focus Campus',
      'AC Computer Practice Terminal Hub',
      'Daily Practice Problem (DPP) Cell',
      'Spacious Boys Hostel Wing'
    ]
  },
  {
    id: 'branch-girls-magunta',
    name: 'KCJC Magunta Layout Girls Campus',
    type: 'Girls Special Campus',
    address: 'Magunta Layout, 2nd Cross Road, Opposite Children Park, Nellore, AP - 524003',
    landmark: 'Opposite Children Park, Magunta Layout',
    city: 'Nellore',
    district: 'SPSR Nellore',
    phone: '+91 94402 77777',
    contactPerson: 'Resident Officer - Smt. K. Vani Chaitanya',
    offeredStreams: ['MPC', 'BiPC', 'MEC'],
    hasHostel: true,
    hostelType: 'Girls Only',
    imageUrl: 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&q=80&w=800',
    googleMapUrl: 'https://maps.google.com/?q=Magunta+Layout+Nellore+Andhra+Pradesh',
    highlights: [
      'Dedicated Safe Gated Girls Campus',
      'Resident Lady Wardens & 24/7 Security',
      'In-house Medical & Dining Care',
      'NEET & EAMCET Special Coaching'
    ]
  },
  {
    id: 'branch-gudur',
    name: 'KCJC Gudur Sub Branch',
    type: 'Sub Branch',
    address: 'Station Road, Near RTC Bus Stand, Gudur, SPSR Nellore Dist, AP - 524101',
    landmark: 'Near RTC Bus Stand',
    city: 'Gudur',
    district: 'SPSR Nellore',
    phone: '+91 94405 11111',
    contactPerson: 'Gudur Branch Incharge - Sri V. Srinivasulu',
    offeredStreams: ['MPC', 'BiPC', 'MEC'],
    hasHostel: false,
    hostelType: 'Day Scholar Only',
    imageUrl: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&q=80&w=800',
    googleMapUrl: 'https://maps.google.com/?q=Gudur+Bus+Stand+Nellore+Andhra+Pradesh',
    highlights: [
      'Convenient Day Scholar Campus for Gudur & Surroundings',
      'Bus Facility for Rural Mandal Students',
      'Board Exam Focus & Foundation Coaching',
      'Special Weekend Doubt Classes'
    ]
  },
  {
    id: 'branch-kavali',
    name: 'KCJC Kavali Sub Branch',
    type: 'Sub Branch',
    address: 'Trunk Road, Opposite State Bank of India, Kavali, SPSR Nellore Dist, AP - 524201',
    landmark: 'Opposite SBI Main Branch',
    city: 'Kavali',
    district: 'SPSR Nellore',
    phone: '+91 98482 33333',
    contactPerson: 'Kavali Branch Coordinator - Sri K. Ramesh',
    offeredStreams: ['MPC', 'BiPC', 'CEC'],
    hasHostel: false,
    hostelType: 'Day Scholar Only',
    imageUrl: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=800',
    googleMapUrl: 'https://maps.google.com/?q=Kavali+Trunk+Road+Nellore+Andhra+Pradesh',
    highlights: [
      'Centrally Located in Kavali Town',
      'Digital Audio-Visual Classrooms',
      'EAMCET & NEET Foundation Cell',
      'Regular Parent Progress Meetings'
    ]
  },
  {
    id: 'branch-atmakur',
    name: 'KCJC Atmakur Sub Branch',
    type: 'Sub Branch',
    address: 'Main Road, Near Old Bus Stand, Atmakur, SPSR Nellore Dist, AP - 524322',
    landmark: 'Near Old Bus Stand',
    city: 'Atmakur',
    district: 'SPSR Nellore',
    phone: '+91 94408 44444',
    contactPerson: 'Atmakur Incharge - Sri P. Venkatesh',
    offeredStreams: ['MPC', 'BiPC', 'MEC'],
    hasHostel: false,
    hostelType: 'Day Scholar Only',
    imageUrl: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&q=80&w=800',
    googleMapUrl: 'https://maps.google.com/?q=Atmakur+Nellore+Andhra+Pradesh',
    highlights: [
      'High Quality Intermediate Education in Atmakur',
      'Experienced Visiting Lecturers from Nellore',
      'State Board Pattern Mock Test Series',
      'Scholarship Support for Meritorious Students'
    ]
  }
];

