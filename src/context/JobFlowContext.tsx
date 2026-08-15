'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { Job, Application, UserProfile, JobAlert, SavedStage, Company } from '@/types/job';
import { MOCK_JOBS, MOCK_COMPANIES, INITIAL_USER_PROFILE, INITIAL_APPLICATIONS, INITIAL_ALERTS } from '@/data/mockData';

interface JobFilters {
  keyword: string;
  location: string;
  remoteType: string;
  experienceLevel: string;
  employmentType: string;
  salaryMin: number;
  salaryMax: number;
  datePosted: string;
  company: string;
  industry: string;
  source: string;
}

const DEFAULT_FILTERS: JobFilters = {
  keyword: '',
  location: '',
  remoteType: 'All',
  experienceLevel: 'All',
  employmentType: 'All',
  salaryMin: 0,
  salaryMax: 10000000,
  datePosted: 'Anytime',
  company: 'All',
  industry: 'All',
  source: 'All',
};

interface JobFlowContextType {
  jobs: Job[];
  companies: Company[];
  filteredJobs: Job[];
  filters: JobFilters;
  setFilters: React.Dispatch<React.SetStateAction<JobFilters>>;
  resetFilters: () => void;
  savedJobIds: string[];
  toggleSaveJob: (jobId: string) => void;
  isJobSaved: (jobId: string) => boolean;
  
  applications: Application[];
  updateApplicationStatus: (id: string, newStatus: SavedStage) => void;
  addApplication: (app: Partial<Application>) => void;
  
  userProfile: UserProfile;
  updateUserProfile: (profile: Partial<UserProfile>) => void;
  
  alerts: JobAlert[];
  createAlert: (alert: Omit<JobAlert, 'id' | 'createdAt'>) => void;
  
  comparedJobIds: string[];
  toggleCompareJob: (jobId: string) => void;
  clearComparedJobs: () => void;
  
  isCopilotOpen: boolean;
  setIsCopilotOpen: (open: boolean) => void;
  
  isAuthModalOpen: boolean;
  setIsAuthModalOpen: (open: boolean) => void;
  isLoggedIn: boolean;
  setIsLoggedIn: (login: boolean) => void;
  
  // Theme state
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  
  // Custom resume upload parser simulation
  handleResumeUpload: (file: File) => Promise<void>;
  isParsingResume: boolean;
}

const JobFlowContext = createContext<JobFlowContextType | undefined>(undefined);

export const JobFlowProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [jobs] = useState<Job[]>(MOCK_JOBS);
  const [companies, setCompanies] = useState<Company[]>(MOCK_COMPANIES);
  const [filters, setFilters] = useState<JobFilters>(DEFAULT_FILTERS);
  const [savedJobIds, setSavedJobIds] = useState<string[]>(['job-1', 'job-3']);
  const [applications, setApplications] = useState<Application[]>(INITIAL_APPLICATIONS);
  const [userProfile, setUserProfile] = useState<UserProfile>(INITIAL_USER_PROFILE);
  const [alerts, setAlerts] = useState<JobAlert[]>(INITIAL_ALERTS);
  const [comparedJobIds, setComparedJobIds] = useState<string[]>(['job-1', 'job-3']);
  const [isCopilotOpen, setIsCopilotOpen] = useState<boolean>(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState<boolean>(false);
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(true);
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');
  const [isParsingResume, setIsParsingResume] = useState<boolean>(false);

  useEffect(() => {
    // Sync document dark class
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const resetFilters = () => setFilters(DEFAULT_FILTERS);

  const toggleSaveJob = (jobId: string) => {
    setSavedJobIds((prev) =>
      prev.includes(jobId) ? prev.filter((id) => id !== jobId) : [...prev, jobId]
    );
  };

  const isJobSaved = (jobId: string) => savedJobIds.includes(jobId);

  const updateApplicationStatus = (id: string, newStatus: SavedStage) => {
    setApplications((prev) =>
      prev.map((app) => (app.id === id ? { ...app, status: newStatus } : app))
    );
  };

  const addApplication = (appData: Partial<Application>) => {
    const newApp: Application = {
      id: `app-${Date.now()}`,
      jobId: appData.jobId || 'job-custom',
      jobTitle: appData.jobTitle || 'Role',
      company: appData.company || 'Company',
      companyLogo: appData.companyLogo || 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=120&auto=format&fit=crop&q=80',
      location: appData.location || 'Remote',
      appliedDate: new Date().toISOString().split('T')[0],
      status: appData.status || 'Applied',
      notes: appData.notes || '',
      source: appData.source || 'LinkedIn',
      salary: appData.salary || 'Competitive',
      ...appData,
    };
    setApplications((prev) => [newApp, ...prev]);
  };

  const updateUserProfile = (profileData: Partial<UserProfile>) => {
    setUserProfile((prev) => ({ ...prev, ...profileData }));
  };

  const createAlert = (newAlertData: Omit<JobAlert, 'id' | 'createdAt'>) => {
    const newAlert: JobAlert = {
      id: `alert-${Date.now()}`,
      createdAt: new Date().toISOString().split('T')[0],
      ...newAlertData,
    };
    setAlerts((prev) => [newAlert, ...prev]);
  };

  const toggleCompareJob = (jobId: string) => {
    setComparedJobIds((prev) => {
      if (prev.includes(jobId)) {
        return prev.filter((id) => id !== jobId);
      }
      if (prev.length >= 3) {
        // max 3 jobs to compare
        return [...prev.slice(1), jobId];
      }
      return [...prev, jobId];
    });
  };

  const clearComparedJobs = () => setComparedJobIds([]);

  const handleResumeUpload = async (file: File) => {
    setIsParsingResume(true);
    // Simulate AI parsing delay
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setUserProfile((prev) => ({
      ...prev,
      resumeFileName: file.name,
      skills: Array.from(new Set([...prev.skills, 'System Architecture', 'GraphQL', 'Next.js 15', 'Docker'])),
      bio: `Extracted from ${file.name}: Experienced software engineer specializing in scalable frontends, TypeScript, and modern web architectures.`,
    }));
    setIsParsingResume(false);
  };

  // Filter jobs logic
  const filteredJobs = jobs.filter((job) => {
    if (filters.keyword) {
      const q = filters.keyword.toLowerCase();
      const matchTitle = job.title.toLowerCase().includes(q);
      const matchCompany = job.company.toLowerCase().includes(q);
      const matchSkill = job.skills.some((s) => s.toLowerCase().includes(q));
      if (!matchTitle && !matchCompany && !matchSkill) return false;
    }
    if (filters.location && !job.location.toLowerCase().includes(filters.location.toLowerCase())) {
      return false;
    }
    if (filters.remoteType !== 'All' && job.remoteType !== filters.remoteType) {
      return false;
    }
    if (filters.experienceLevel !== 'All' && job.experienceLevel !== filters.experienceLevel) {
      return false;
    }
    if (filters.employmentType !== 'All' && job.employmentType !== filters.employmentType) {
      return false;
    }
    if (job.salaryMax < filters.salaryMin) {
      return false;
    }
    if (filters.company !== 'All' && job.company !== filters.company) {
      return false;
    }
    if (filters.source !== 'All' && job.source !== filters.source) {
      return false;
    }
    return true;
  });

  return (
    <JobFlowContext.Provider
      value={{
        jobs,
        companies,
        filteredJobs,
        filters,
        setFilters,
        resetFilters,
        savedJobIds,
        toggleSaveJob,
        isJobSaved,
        applications,
        updateApplicationStatus,
        addApplication,
        userProfile,
        updateUserProfile,
        alerts,
        createAlert,
        comparedJobIds,
        toggleCompareJob,
        clearComparedJobs,
        isCopilotOpen,
        setIsCopilotOpen,
        isAuthModalOpen,
        setIsAuthModalOpen,
        isLoggedIn,
        setIsLoggedIn,
        theme,
        toggleTheme,
        handleResumeUpload,
        isParsingResume,
      }}
    >
      {children}
    </JobFlowContext.Provider>
  );
};

export const useJobFlow = () => {
  const context = useContext(JobFlowContext);
  if (!context) {
    throw new Error('useJobFlow must be used within a JobFlowProvider');
  }
  return context;
};
