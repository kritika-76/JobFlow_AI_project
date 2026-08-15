'use client';

import React, { useState } from 'react';
import { useJobFlow } from '@/context/JobFlowContext';
import { JobCard } from '@/components/JobCard';
import {
  Sparkles,
  Upload,
  CheckCircle2,
  AlertTriangle,
  Lightbulb,
  ArrowRight,
  User,
  Sliders,
  DollarSign,
  MapPin,
  FileText,
} from 'lucide-react';

export default function AIMatchPage() {
  const { jobs, userProfile, updateUserProfile, handleResumeUpload, isParsingResume } = useJobFlow();
  const [selectedJobId, setSelectedJobId] = useState<string>('job-1');

  const selectedJob = jobs.find((j) => j.id === selectedJobId) || jobs[0];
  const details = selectedJob.matchDetails;

  const handleFileDrop = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleResumeUpload(e.target.files[0]);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Page Title */}
      <div className="border-b border-border/60 pb-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 mb-3">
          <Sparkles className="w-4 h-4 animate-spin-slow" />
          <span>AI Match Engine v4.0</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground">
          AI Career & Job Match Analysis
        </h1>
        <p className="text-xs text-muted-foreground mt-1">
          Multi-dimensional matching against your skills, career goals, and desired compensation threshold.
        </p>
      </div>

      {/* Resume Upload Dropzone */}
      <div className="bg-card border border-border/80 rounded-3xl p-6 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-base font-bold text-foreground flex items-center gap-2">
              <FileText className="w-5 h-5 text-emerald-500" />
              <span>Your Career Profile & Resume</span>
            </h2>
            <p className="text-xs text-muted-foreground mt-0.5">
              Active resume: <strong className="text-foreground">{userProfile.resumeFileName || 'Default Resume'}</strong> • {userProfile.yearsOfExperience} yrs exp
            </p>
          </div>

          <label className="px-4 py-2.5 rounded-xl text-xs font-semibold bg-primary/10 text-primary border border-primary/20 hover:bg-primary/20 transition-all cursor-pointer flex items-center gap-2">
            <Upload className="w-4 h-4" />
            <span>Upload New Resume (PDF / DOCX)</span>
            <input type="file" accept=".pdf,.docx" onChange={handleFileDrop} className="hidden" />
          </label>
        </div>

        {isParsingResume && (
          <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-xs text-emerald-500 font-semibold flex items-center gap-2">
            <Sparkles className="w-4 h-4 animate-spin" />
            <span>Extracting skills & updating job compatibility vector...</span>
          </div>
        )}

        {/* Skill Pills */}
        <div className="flex flex-wrap items-center gap-1.5 pt-2">
          <span className="text-xs font-bold text-foreground mr-2">Top Extracted Skills:</span>
          {userProfile.skills.map((skill) => (
            <span
              key={skill}
              className="px-2.5 py-1 rounded-lg text-xs font-medium bg-muted border border-border text-foreground"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>

      {/* Two Column Analysis Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Select Job to Inspect */}
        <div className="space-y-4">
          <h3 className="text-sm font-bold text-foreground">Select Role to Inspect AI Match</h3>
          <div className="space-y-3">
            {jobs.map((job) => (
              <div
                key={job.id}
                onClick={() => setSelectedJobId(job.id)}
                className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                  selectedJobId === job.id
                    ? 'bg-primary/10 border-primary shadow-sm'
                    : 'bg-card border-border/70 hover:border-border'
                }`}
              >
                <div>
                  <h4 className="font-bold text-xs text-foreground">{job.title}</h4>
                  <p className="text-[11px] text-muted-foreground">{job.company}</p>
                </div>

                <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">
                  {job.matchScore}% Match
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Deep AI Analysis Details */}
        {selectedJob && details && (
          <div className="lg:col-span-2 space-y-6 bg-card border border-border/80 rounded-3xl p-6 sm:p-8 shadow-sm">
            {/* Top Score Banner */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-6 p-6 rounded-2xl bg-gradient-to-r from-emerald-950/30 via-card to-cyan-950/30 border border-emerald-500/30">
              <div>
                <span className="text-xs font-bold text-emerald-500 uppercase tracking-widest block">
                  AI Fit Score
                </span>
                <h2 className="text-3xl font-extrabold text-foreground mt-1">
                  {selectedJob.matchScore}% Overall Match
                </h2>
                <p className="text-xs text-muted-foreground mt-1">
                  Application Strength: <strong className="text-emerald-500">{details.applicationStrength}</strong>
                </p>
              </div>

              {/* Progress Ring / Bar */}
              <div className="w-24 h-24 rounded-full border-4 border-emerald-500/30 flex items-center justify-center bg-card text-emerald-500 font-extrabold text-2xl font-mono shadow-glow-accent">
                {selectedJob.matchScore}%
              </div>
            </div>

            {/* Score Breakdowns */}
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 text-center">
              <div className="p-3 rounded-xl bg-muted/60 border border-border/50">
                <span className="text-[10px] text-muted-foreground block">Skills</span>
                <span className="font-bold text-sm text-foreground">{details.skillsMatch}%</span>
              </div>
              <div className="p-3 rounded-xl bg-muted/60 border border-border/50">
                <span className="text-[10px] text-muted-foreground block">Experience</span>
                <span className="font-bold text-sm text-foreground">{details.experienceMatch}%</span>
              </div>
              <div className="p-3 rounded-xl bg-muted/60 border border-border/50">
                <span className="text-[10px] text-muted-foreground block">Location</span>
                <span className="font-bold text-sm text-foreground">{details.locationMatch}%</span>
              </div>
              <div className="p-3 rounded-xl bg-muted/60 border border-border/50">
                <span className="text-[10px] text-muted-foreground block">Salary</span>
                <span className="font-bold text-sm text-foreground">{details.salaryMatch}%</span>
              </div>
              <div className="p-3 rounded-xl bg-muted/60 border border-border/50">
                <span className="text-[10px] text-muted-foreground block">Trajectory</span>
                <span className="font-bold text-sm text-foreground">{details.trajectoryMatch}%</span>
              </div>
            </div>

            {/* Why fit */}
            <div className="space-y-3">
              <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                <span>Why you're a good fit</span>
              </h3>
              <ul className="space-y-2 text-xs text-muted-foreground">
                {details.whyGoodFit.map((fit, idx) => (
                  <li key={idx} className="p-3 rounded-xl bg-emerald-500/5 border border-emerald-500/10">
                    {fit}
                  </li>
                ))}
              </ul>
            </div>

            {/* Gaps & Skills to Improve */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-border/50">
              <div className="space-y-3">
                <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-amber-500" />
                  <span>Potential Gaps</span>
                </h3>
                <ul className="space-y-2 text-xs text-amber-600 dark:text-amber-400">
                  {details.potentialGaps.map((gap, idx) => (
                    <li key={idx} className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20">
                      {gap}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-3">
                <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <Lightbulb className="w-4 h-4 text-cyan-500" />
                  <span>Skills to Improve</span>
                </h3>
                <ul className="space-y-2 text-xs text-cyan-600 dark:text-cyan-400">
                  {details.skillsToImprove.map((skill, idx) => (
                    <li key={idx} className="p-3 rounded-xl bg-cyan-500/10 border border-cyan-500/20">
                      💡 {skill}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
