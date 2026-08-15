'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useJobFlow } from '@/context/JobFlowContext';
import { JobSourceBadge } from '@/components/JobSourceBadge';
import { Columns3, Sparkles, X, ArrowRight, CheckCircle2 } from 'lucide-react';

export default function ComparePage() {
  const { comparedJobIds, jobs, toggleCompareJob, clearComparedJobs } = useJobFlow();

  const comparedJobs = jobs.filter((j) => comparedJobIds.includes(j.id));

  const formatSalary = (min: number, max: number, curr: string) => {
    const minL = (min / 100000).toFixed(0);
    const maxL = (max / 100000).toFixed(0);
    return `${curr}${minL}L – ${curr}${maxL}L/yr`;
  };

  // Determine best match among compared
  const bestMatchJob = comparedJobs.length > 0
    ? [...comparedJobs].sort((a, b) => b.matchScore - a.matchScore)[0]
    : null;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-border/60 pb-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground flex items-center gap-2">
            <Columns3 className="w-6 h-6 text-cyan-500" />
            <span>Side-by-Side Job Comparison</span>
          </h1>
          <p className="text-xs text-muted-foreground mt-1">
            Compare compensation, match scores, tech stack requirements, and perks across multiple roles.
          </p>
        </div>

        {comparedJobs.length > 0 && (
          <button
            onClick={clearComparedJobs}
            className="text-xs text-muted-foreground hover:text-rose-500 font-semibold transition-colors"
          >
            Clear selection
          </button>
        )}
      </div>

      {/* AI Recommendation Banner */}
      {bestMatchJob && (
        <div className="p-5 rounded-2xl bg-gradient-to-r from-emerald-950/40 via-card to-cyan-950/40 border border-emerald-500/30 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-500 flex items-center justify-center">
              <Sparkles className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <span className="text-xs font-bold text-emerald-500 uppercase tracking-widest block">
                AI Recommendation
              </span>
              <p className="text-sm font-bold text-foreground mt-0.5">
                Best overall match: <strong className="text-emerald-500">{bestMatchJob.title}</strong> at {bestMatchJob.company} ({bestMatchJob.matchScore}% Match)
              </p>
            </div>
          </div>

          <Link
            href={`/jobs/${bestMatchJob.id}`}
            className="px-4 py-2 rounded-xl text-xs font-bold bg-primary text-primary-foreground hover:bg-emerald-600 transition-all flex items-center gap-1.5 shrink-0"
          >
            <span>View Top Choice</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      )}

      {/* Comparison Matrix Table */}
      {comparedJobs.length > 0 ? (
        <div className="overflow-x-auto rounded-3xl border border-border/80 bg-card shadow-sm">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-border/60 bg-muted/40">
                <th className="p-4 font-bold text-muted-foreground w-48">Feature</th>
                {comparedJobs.map((job) => (
                  <th key={job.id} className="p-4 font-bold text-foreground min-w-[240px]">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <Image
                          src={job.companyLogo}
                          alt={job.company}
                          width={28}
                          height={28}
                          className="rounded-lg"
                        />
                        <div>
                          <h3 className="font-bold text-xs text-foreground line-clamp-1">{job.title}</h3>
                          <span className="text-[10px] text-muted-foreground">{job.company}</span>
                        </div>
                      </div>
                      <button
                        onClick={() => toggleCompareJob(job.id)}
                        className="p-1 text-muted-foreground hover:text-foreground"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border/50">
              {/* Row 1: AI Match Score */}
              <tr>
                <td className="p-4 font-bold text-foreground bg-muted/20">AI Match Score</td>
                {comparedJobs.map((job) => (
                  <td key={job.id} className="p-4 font-mono font-bold text-emerald-500">
                    ✨ {job.matchScore}% Match
                  </td>
                ))}
              </tr>

              {/* Row 2: Salary */}
              <tr>
                <td className="p-4 font-bold text-foreground bg-muted/20">Salary Package</td>
                {comparedJobs.map((job) => (
                  <td key={job.id} className="p-4 font-semibold text-foreground">
                    {formatSalary(job.salaryMin, job.salaryMax, job.currency)}
                  </td>
                ))}
              </tr>

              {/* Row 3: Location */}
              <tr>
                <td className="p-4 font-bold text-foreground bg-muted/20">Location & Mode</td>
                {comparedJobs.map((job) => (
                  <td key={job.id} className="p-4 text-muted-foreground">
                    {job.location} ({job.remoteType})
                  </td>
                ))}
              </tr>

              {/* Row 4: Source */}
              <tr>
                <td className="p-4 font-bold text-foreground bg-muted/20">Source Platform</td>
                {comparedJobs.map((job) => (
                  <td key={job.id} className="p-4">
                    <JobSourceBadge source={job.source} />
                  </td>
                ))}
              </tr>

              {/* Row 5: Experience */}
              <tr>
                <td className="p-4 font-bold text-foreground bg-muted/20">Experience Level</td>
                {comparedJobs.map((job) => (
                  <td key={job.id} className="p-4 text-muted-foreground">
                    {job.experienceLevel}
                  </td>
                ))}
              </tr>

              {/* Row 6: Skills Required */}
              <tr>
                <td className="p-4 font-bold text-foreground bg-muted/20">Core Skills</td>
                {comparedJobs.map((job) => (
                  <td key={job.id} className="p-4 space-y-1">
                    <div className="flex flex-wrap gap-1">
                      {job.skills.map((skill) => (
                        <span
                          key={skill}
                          className="px-2 py-0.5 rounded text-[10px] bg-primary/10 text-primary border border-primary/20"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </td>
                ))}
              </tr>

              {/* Row 7: Benefits */}
              <tr>
                <td className="p-4 font-bold text-foreground bg-muted/20">Perks & Benefits</td>
                {comparedJobs.map((job) => (
                  <td key={job.id} className="p-4 text-muted-foreground space-y-1">
                    {job.benefits.slice(0, 3).map((ben, idx) => (
                      <div key={idx} className="text-[11px]">
                        • {ben}
                      </div>
                    ))}
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      ) : (
        <div className="p-12 text-center bg-card border border-border/70 rounded-3xl space-y-3">
          <Columns3 className="w-10 h-10 text-muted-foreground mx-auto" />
          <h3 className="text-base font-bold">No jobs selected for comparison</h3>
          <p className="text-xs text-muted-foreground max-w-sm mx-auto">
            Click the "Compare" button on any job card to view side-by-side salary, match score, and perk differences.
          </p>
          <Link
            href="/jobs"
            className="inline-block px-4 py-2 rounded-xl text-xs font-semibold bg-primary text-primary-foreground hover:bg-emerald-600 transition-colors"
          >
            Browse Jobs
          </Link>
        </div>
      )}
    </div>
  );
}
