export type JobSource = 'LinkedIn' | 'Indeed' | 'Greenhouse' | 'Lever' | 'CareerPage' | 'AuthorizedFeed';

export interface JobMatchDetails {
  skillsMatch: number;
  experienceMatch: number;
  locationMatch: number;
  salaryMatch: number;
  trajectoryMatch: number;
  whyGoodFit: string[];
  potentialGaps: string[];
  skillsToImprove: string[];
  applicationStrength: 'Very High' | 'High' | 'Moderate' | 'Low';
  suggestedKeywords: string[];
  suggestedInterviewTopics: string[];
}

export interface Job {
  id: string;
  source: JobSource;
  sourceUrl: string;
  title: string;
  company: string;
  companyLogo: string;
  companyId?: string;
  location: string;
  remoteType: 'Remote' | 'Hybrid' | 'On-site';
  employmentType: 'Full-time' | 'Part-time' | 'Contract' | 'Internship' | 'Temporary';
  experienceLevel: 'Internship' | 'Entry level' | 'Mid level' | 'Senior' | 'Lead' | 'Executive';
  salaryMin: number;
  salaryMax: number;
  currency: string;
  salaryPeriod: 'year' | 'month' | 'hour';
  description: string;
  responsibilities: string[];
  requirements: string[];
  niceToHave: string[];
  benefits: string[];
  skills: string[];
  postedAt: string;
  expiresAt?: string;
  industry: string;
  
  matchScore: number;
  matchDetails?: JobMatchDetails;
}

export type SavedStage = 'Saved' | 'Interested' | 'Applied' | 'Interview' | 'Offer' | 'Rejected';

export interface Application {
  id: string;
  jobId: string;
  jobTitle: string;
  company: string;
  companyLogo: string;
  location: string;
  appliedDate: string;
  status: SavedStage;
  nextAction?: string;
  interviewDate?: string;
  notes?: string;
  contactName?: string;
  contactEmail?: string;
  source: JobSource;
  salary: string;
}

export interface UserProfile {
  name: string;
  title: string;
  yearsOfExperience: number;
  location: string;
  remotePreference: 'Remote' | 'Hybrid' | 'On-site' | 'Any';
  desiredSalaryMin: number;
  skills: string[];
  companies: string[];
  education: string;
  resumeFileName?: string;
  bio: string;
}

export interface Company {
  id: string;
  name: string;
  logo: string;
  industry: string;
  location: string;
  size: string;
  website: string;
  summary: string;
  openPositionsCount: number;
  isFollowing?: boolean;
}

export interface JobAlert {
  id: string;
  keywords: string;
  location: string;
  salaryMin: number;
  frequency: 'Instant' | 'Daily' | 'Weekly';
  emailNotifications: boolean;
  inAppNotifications: boolean;
  createdAt: string;
}
