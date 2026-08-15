'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Job } from '@/types/job';
import { useJobFlow } from '@/context/JobFlowContext';
import { JobSourceBadge } from './JobSourceBadge';
import { MapPin, Heart, Sparkles, Columns3 } from 'lucide-react';

interface JobCardProps {
  job: Job;
  compact?: boolean;
}

export const JobCard: React.FC<JobCardProps> = ({ job, compact = false }) => {
  const { toggleSaveJob, isJobSaved, comparedJobIds, toggleCompareJob } = useJobFlow();
  const saved = isJobSaved(job.id);
  const isCompared = comparedJobIds.includes(job.id);

  // Format salary
  const formatSalary = (min: number, max: number, curr: string) => {
    const minL = (min / 100000).toFixed(0);
    const maxL = (max / 100000).toFixed(0);
    return `${curr}${minL}L – ${curr}${maxL}L/yr`;
  };

  // Match score color badge
  const getMatchColor = (score: number) => {
    if (score >= 90) return 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20';
    if (score >= 80) return 'text-cyan-500 bg-cyan-500/10 border-cyan-500/20';
    return 'text-amber-500 bg-amber-500/10 border-amber-500/20';
  };

  return (
    <div className="group relative rounded-2xl border border-border/70 bg-card p-6 transition-all duration-300 hover:border-primary/40 hover:shadow-glass hover:-translate-y-0.5">
      <div className="flex items-start justify-between gap-4">
        {/* Company Logo & Basic Details */}
        <div className="flex items-start gap-4">
          <div className="relative w-14 h-14 rounded-xl overflow-hidden border border-border/60 bg-muted flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
            <Image
              src={job.companyLogo}
              alt={job.company}
              width={56}
              height={56}
              style={{ width: 'auto', height: 'auto' }}
              className="object-cover"
            />
          </div>

          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="font-semibold text-sm text-muted-foreground">{job.company}</span>
              <JobSourceBadge source={job.source} />
            </div>

            <Link href={`/jobs/${job.id}`} className="hover:underline">
              <h3 className="text-lg font-bold text-foreground mt-0.5 group-hover:text-primary transition-colors line-clamp-1">
                {job.title}
              </h3>
            </Link>

            <div className="flex items-center gap-3 text-sm text-muted-foreground mt-1.5 flex-wrap">
              <span className="flex items-center gap-1 font-medium">
                <MapPin className="w-4 h-4 text-emerald-500" />
                {job.location}
              </span>
              <span>•</span>
              <span className="font-bold text-foreground">
                {formatSalary(job.salaryMin, job.salaryMax, job.currency)}
              </span>
            </div>
          </div>
        </div>

        {/* AI Match Circle / Pill */}
        <div className="flex flex-col items-end gap-1.5 shrink-0">
          <div
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-sm font-bold border ${getMatchColor(
              job.matchScore
            )}`}
          >
            <Sparkles className="w-4 h-4 animate-spin-slow" />
            <span>{job.matchScore}% Match</span>
          </div>
          <span className="text-xs text-muted-foreground">AI Calculated</span>
        </div>
      </div>

      {/* Badges & Skills */}
      {!compact && (
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="px-3 py-1 rounded-md text-xs font-semibold bg-muted text-muted-foreground border border-border/50">
            {job.remoteType}
          </span>
          <span className="px-3 py-1 rounded-md text-xs font-semibold bg-muted text-muted-foreground border border-border/50">
            {job.employmentType}
          </span>
          <span className="px-3 py-1 rounded-md text-xs font-semibold bg-muted text-muted-foreground border border-border/50">
            {job.experienceLevel}
          </span>

          <div className="h-4 w-[1px] bg-border mx-1" />

          {job.skills.slice(0, 3).map((skill) => (
            <span
              key={skill}
              className="px-2.5 py-1 rounded-md text-xs font-semibold bg-primary/10 text-primary border border-primary/20"
            >
              {skill}
            </span>
          ))}
          {job.skills.length > 3 && (
            <span className="text-xs font-medium text-muted-foreground">+ {job.skills.length - 3} more</span>
          )}
        </div>
      )}

      {/* Footer Actions */}
      <div className="mt-5 pt-3.5 border-t border-border/40 flex items-center justify-between gap-2 text-xs sm:text-sm">
        <span className="text-muted-foreground">Posted 3h ago</span>

        <div className="flex items-center gap-2">
          {/* Compare toggle button */}
          <button
            onClick={() => toggleCompareJob(job.id)}
            className={`px-3 py-1.5 rounded-lg border text-xs font-semibold flex items-center gap-1.5 transition-all ${
              isCompared
                ? 'bg-cyan-500/10 text-cyan-600 border-cyan-500/30'
                : 'border-border/60 text-muted-foreground hover:text-foreground hover:bg-muted'
            }`}
            title="Compare Job"
          >
            <Columns3 className="w-4 h-4" />
            <span className="hidden sm:inline">{isCompared ? 'Comparing' : 'Compare'}</span>
          </button>

          {/* Save button */}
          <button
            onClick={() => toggleSaveJob(job.id)}
            className={`p-2 rounded-lg border transition-all ${
              saved
                ? 'bg-rose-500/10 border-rose-500/30 text-rose-500'
                : 'border-border/60 text-muted-foreground hover:text-rose-500 hover:bg-rose-500/5'
            }`}
            title={saved ? 'Unsave Job' : 'Save Job'}
          >
            <Heart className={`w-4 h-4 ${saved ? 'fill-current' : ''}`} />
          </button>

          {/* View Job CTA */}
          <Link
            href={`/jobs/${job.id}`}
            className="px-4 py-2 rounded-xl font-bold text-xs sm:text-sm bg-secondary text-secondary-foreground hover:bg-primary hover:text-primary-foreground transition-all duration-200"
          >
            View Job
          </Link>
        </div>
      </div>
    </div>
  );
};
