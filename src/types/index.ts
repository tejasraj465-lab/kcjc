export type StreamType = 'MPC' | 'BiPC' | 'MEC' | 'CEC';
export type CoachingType = string;

export interface CourseProgram {
  id: string;
  name: string;
  stream: StreamType;
  tagline: string;
  coachingIntegrated: CoachingType[];
  duration: string;
  eligibility: string;
  description: string;
  keySubjects: string[];
  careerProspects: string[];
  topDestinations: string[];
  batchSize: number;
  highlightBadge: string;
  weeklySchedule: {
    theoryHours: number;
    labHours: number;
    mockTests: number;
    doubtClearing: number;
  };
}

export interface RankHolder {
  id: string;
  name: string;
  exam: string;
  rank: string;
  stream: StreamType;
  year: string;
  hometown: string;
  photoUrl: string;
  quote: string;
  parentName: string;
  parentOccupation: string;
  collegeAdmitted: string;
}

export interface DailyScheduleItem {
  time: string;
  activity: string;
  description: string;
  category: 'Academics' | 'Practice' | 'Wellness' | 'Mentorship' | 'ParentUpdate';
  iconName: string;
}

export interface ParentPillar {
  title: string;
  subtitle: string;
  description: string;
  icon: string;
  metric: string;
  corporateComparison: string;
}

export interface FacultyMember {
  id: string;
  name: string;
  role: string;
  subject: string;
  experienceYears: number;
  almaMater: string;
  ranksProduced: string;
  bio: string;
  photoUrl: string;
  specialization: string;
}

export interface CareerNode {
  id: string;
  title: string;
  stream: StreamType;
  industry: string;
  startingSalaryRange: string;
  topEmployers: string[];
  requiredDegree: string;
  kcjcPreparationStrategy: string;
  demandGrowth: string;
}

export interface DreamPredictionInput {
  tenthPercentage: number;
  targetExam: 'JEE Main' | 'AP EAMCET' | 'NEET' | 'CA Foundation' | 'Civils';
  studyHoursDaily: number;
  preferredStream: StreamType;
  studentAspiration: string;
  hometown: string;
}

export interface DreamPredictionResult {
  predictedRankRange: string;
  topTargetColleges: string[];
  successProbability: number;
  recommendedBatch: string;
  scholarshipEligiblePercent: number;
  roadmapSummary: string[];
  weeklyMockTestTarget: number;
}

export interface Testimonial {
  id: string;
  parentName: string;
  studentName: string;
  studentRank: string;
  hometown: string;
  parentOccupation: string;
  videoUrl?: string;
  quoteEnglish: string;
  quoteTelugu: string;
  rating: number;
  year: string;
  photoUrl: string;
}

export interface LeadershipMember {
  id: string;
  name: string;
  designation: string;
  experienceYears: number;
  qualifications: string;
  photoUrl: string;
  quote: string;
  visionStatement: string;
  personalMessageToParents: string;
  fullMessageToParents: string;
  educationalBackground: string[];
  keyAchievements: { title: string; subtitle: string }[];
  stats: { label: string; value: string; description: string }[];
  timelineMilestones: { year: string; title: string; description: string }[];
  signatureTitle: string;
}

export interface CampusFacility {
  id: string;
  title: string;
  category: 'Academics' | 'Hostel' | 'Safety' | 'Dining' | 'Sports';
  description: string;
  imageUrl: string;
  highlights: string[];
}

export interface CollegeBranch {
  id: string;
  name: string;
  type: 'Main Campus' | 'Sub Branch' | 'Girls Special Campus' | 'Co-Ed Day Campus';
  address: string;
  landmark: string;
  city: string;
  district: string;
  phone: string;
  contactPerson: string;
  offeredStreams: StreamType[];
  hasHostel: boolean;
  hostelType?: 'Boys & Girls' | 'Girls Only' | 'Boys Only' | 'Day Scholar Only';
  imageUrl: string;
  googleMapUrl: string;
  highlights: string[];
}



