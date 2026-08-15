'use client';

import React from 'react';
import { useParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { useJobFlow } from '@/context/JobFlowContext';
import { JobSourceBadge } from '@/components/JobSourceBadge';
import {
  MapPin,
  Heart,
  Sparkles,
  ExternalLink,
  ArrowLeft,
  CheckCircle2,
  AlertTriangle,
  Lightbulb,
  Building2,
  BookOpen,
  Columns3,
} from 'lucide-react';

export default function JobDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { jobs, toggleSaveJob, isJobSaved, toggleCompareJob, comparedJobIds, addApplication, userProfile } = useJobFlow();

  const jobId = params.id as string;
  const job = jobs.find((j) => j.id === jobId) || jobs[0];
  const saved = isJobSaved(job.id);
  const isCompared = comparedJobIds.includes(job.id);

  const formatSalary = (min: number, max: number, curr: string) => {
    const minL = (min / 100000).toFixed(0);
    const maxL = (max / 100000).toFixed(0);
    return `${curr}${minL}L – ${curr}${maxL}L/yr`;
  };

  const handleApplyClick = () => {
    // Track as application automatically when applying
    addApplication({
      jobId: job.id,
      jobTitle: job.title,
      company: job.company,
      companyLogo: job.companyLogo,
      location: job.location,
      status: 'Applied',
      source: job.source,
      salary: formatSalary(job.salaryMin, job.salaryMax, job.currency),
    });
    // Open source URL in new window
    window.open(job.sourceUrl, '_blank');
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Back Button */}
      <button
        onClick={() => router.back()}
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground hover:text-foreground transition-colors"
      >
        <ArrowLeft className="w-4 h-4" /> Back to job list
      </button>

      {/* Top Banner Header */}
      <div className="bg-card border border-border/80 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <div className="relative w-16 h-16 rounded-2xl overflow-hidden border border-border bg-muted flex items-center justify-center shrink-0">
              <Image
                src={job.companyLogo}
                alt={job.company}
                width={64}
                height={64}
                className="object-cover"
              />
            </div>

            <div className="space-y-1">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="font-bold text-sm text-muted-foreground">{job.company}</span>
                <JobSourceBadge source={job.source} />
              </div>

              <h1 className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight">
                {job.title}
              </h1>

              <div className="flex items-center gap-3 text-xs text-muted-foreground flex-wrap pt-1">
                <span className="flex items-center gap-1 font-medium">
                  <MapPin className="w-3.5 h-3.5 text-emerald-500" />
                  {job.location} ({job.remoteType})
                </span>
                <span>•</span>
                <span className="font-bold text-foreground">
                  {formatSalary(job.salaryMin, job.salaryMax, job.currency)}
                </span>
                <span>•</span>
                <span>Posted {new Date(job.postedAt).toLocaleDateString()}</span>
              </div>
            </div>
          </div>

          {/* Primary Call to Action buttons */}
          <div className="flex items-center gap-3 w-full md:w-auto">
            <button
              onClick={() => toggleCompareJob(job.id)}
              className={`p-3 rounded-xl border text-xs font-semibold flex items-center gap-1.5 transition-all ${
                isCompared
                  ? 'bg-cyan-500/10 text-cyan-600 border-cyan-500/30'
                  : 'border-border text-muted-foreground hover:bg-muted'
              }`}
            >
              <Columns3 className="w-4 h-4" />
              <span>{isCompared ? 'Comparing' : 'Compare'}</span>
            </button>

            <button
              onClick={() => toggleSaveJob(job.id)}
              className={`p-3 rounded-xl border transition-all ${
                saved
                  ? 'bg-rose-500/10 border-rose-500/30 text-rose-500'
                  : 'border-border text-muted-foreground hover:text-rose-500 hover:bg-rose-500/5'
              }`}
            >
              <Heart className={`w-5 h-5 ${saved ? 'fill-current' : ''}`} />
            </button>

            <button
              onClick={handleApplyClick}
              className="flex-1 md:flex-none px-6 py-3.5 rounded-xl font-bold text-sm bg-primary text-primary-foreground hover:bg-emerald-600 transition-all shadow-md flex items-center justify-center gap-2"
            >
              <span>Apply on {job.source}</span>
              <ExternalLink className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Required Badges */}
        <div className="flex flex-wrap items-center gap-2 pt-4 border-t border-border/50 text-xs">
          <span className="px-3 py-1 rounded-lg bg-muted text-foreground font-semibold">
            {job.employmentType}
          </span>
          <span className="px-3 py-1 rounded-lg bg-muted text-foreground font-semibold">
            {job.experienceLevel} Level
          </span>
          <span className="px-3 py-1 rounded-lg bg-muted text-foreground font-semibold">
            {job.industry}
          </span>
        </div>
      </div>

      {/* Main Content Grid: Job Spec + AI Insights Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Job Description & Details */}
        <div className="lg:col-span-2 space-y-8 bg-card border border-border/80 rounded-3xl p-6 sm:p-8 shadow-sm">
          {/* Section 1: About Role */}
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-foreground">About the role</h2>
            <p className="text-sm text-muted-foreground leading-relaxed">{job.description}</p>
          </section>

          {/* Section 2: Responsibilities */}
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-foreground">Responsibilities</h2>
            <ul className="space-y-2 text-sm text-muted-foreground">
              {job.responsibilities.map((resp, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span>{resp}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Section 3: Requirements */}
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-foreground">Requirements</h2>
            <ul className="space-y-2 text-sm text-muted-foreground">
              {job.requirements.map((req, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary shrink-0 mt-2" />
                  <span>{req}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Section 4: Nice to Have */}
          {job.niceToHave && job.niceToHave.length > 0 && (
            <section className="space-y-3">
              <h2 className="text-lg font-bold text-foreground">Nice to Have</h2>
              <ul className="space-y-2 text-sm text-muted-foreground">
                {job.niceToHave.map((nth, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <div className="w-1.5 h-1.5 rounded-full bg-cyan-500 shrink-0 mt-2" />
                    <span>{nth}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Section 5: Benefits */}
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-foreground">Benefits</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              {job.benefits.map((ben, idx) => (
                <div key={idx} className="p-3 rounded-xl bg-muted/60 border border-border/50 font-medium">
                  ✨ {ben}
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Right Column: AI INSIGHTS PANEL */}
        <div className="space-y-6">
          <div className="bg-gradient-to-b from-card via-card to-emerald-950/20 border border-emerald-500/30 rounded-3xl p-6 shadow-lg space-y-6">
            <div className="flex items-center justify-between border-b border-border/60 pb-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-emerald-500/20 text-emerald-500 flex items-center justify-center">
                  <Sparkles className="w-4 h-4 animate-spin-slow" />
                </div>
                <h2 className="font-bold text-base text-foreground">AI Job Analysis</h2>
              </div>
              <span className="text-xs px-2.5 py-1 rounded-full font-extrabold bg-emerald-500/10 text-emerald-500 border border-emerald-500/30">
                {job.matchScore}% Match
              </span>
            </div>

            {/* Why fits you */}
            <div className="space-y-2">
              <h3 className="text-xs font-bold text-foreground flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                <span>Why this job fits you</span>
              </h3>
              <ul className="space-y-1.5 text-xs text-muted-foreground">
                {job.matchDetails?.whyGoodFit.map((fit, idx) => (
                  <li key={idx} className="bg-emerald-500/5 p-2 rounded-lg border border-emerald-500/10">
                    {fit}
                  </li>
                ))}
              </ul>
            </div>

            {/* Skills You Have */}
            <div className="space-y-2">
              <h3 className="text-xs font-bold text-foreground">Skills you have</h3>
              <div className="flex flex-wrap gap-1.5">
                {job.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-2 py-0.5 rounded-md text-xs font-semibold bg-primary/10 text-primary border border-primary/20"
                  >
                    ✓ {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Potential Gaps / Concerns */}
            {job.matchDetails?.potentialGaps && (
              <div className="space-y-2">
                <h3 className="text-xs font-bold text-foreground flex items-center gap-1.5">
                  <AlertTriangle className="w-4 h-4 text-amber-500" />
                  <span>Potential Gaps</span>
                </h3>
                <ul className="space-y-1 text-xs text-amber-600 dark:text-amber-400">
                  {job.matchDetails.potentialGaps.map((gap, idx) => (
                    <li key={idx} className="bg-amber-500/10 p-2 rounded-lg border border-amber-500/20">
                      ⚠️ {gap}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Suggested Resume Keywords */}
            {job.matchDetails?.suggestedKeywords && (
              <div className="space-y-2 pt-2 border-t border-border/60">
                <h3 className="text-xs font-bold text-foreground flex items-center gap-1.5">
                  <Lightbulb className="w-4 h-4 text-cyan-500" />
                  <span>Suggested Resume Keywords</span>
                </h3>
                <div className="flex flex-wrap gap-1">
                  {job.matchDetails.suggestedKeywords.map((kw) => (
                    <span
                      key={kw}
                      className="px-2 py-0.5 rounded-md text-[11px] font-medium bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border border-cyan-500/20"
                    >
                      {kw}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
