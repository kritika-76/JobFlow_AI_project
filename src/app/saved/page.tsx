'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useJobFlow } from '@/context/JobFlowContext';
import { SavedStage } from '@/types/job';
import { JobSourceBadge } from '@/components/JobSourceBadge';
import {
  Bookmark,
  Briefcase,
  CheckCircle2,
  Clock,
  ArrowRight,
  Sparkles,
  MapPin,
  MoveRight,
  Trash2,
} from 'lucide-react';

const STAGES: { id: SavedStage; label: string; color: string; bg: string }[] = [
  { id: 'Interested', label: 'Interested / Saved', color: 'text-blue-500', bg: 'bg-blue-500/10 border-blue-500/20' },
  { id: 'Applied', label: 'Applied', color: 'text-amber-500', bg: 'bg-amber-500/10 border-amber-500/20' },
  { id: 'Interview', label: 'Interviewing', color: 'text-cyan-500', bg: 'bg-cyan-500/10 border-cyan-500/20' },
  { id: 'Offer', label: 'Offer Received', color: 'text-emerald-500', bg: 'bg-emerald-500/10 border-emerald-500/20' },
];

export default function SavedJobsPage() {
  const { savedJobIds, jobs, applications, updateApplicationStatus, toggleSaveJob } = useJobFlow();
  const [activeTab, setActiveTab] = useState<string>('all');

  // Combine saved job objects & application objects into unified Kanban cards
  const savedJobs = jobs.filter((j) => savedJobIds.includes(j.id));

  // Determine stage for each job
  const getJobStage = (jobId: string): SavedStage => {
    const foundApp = applications.find((a) => a.jobId === jobId);
    return foundApp ? foundApp.status : 'Interested';
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-border/60 pb-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground flex items-center gap-2">
            <Bookmark className="w-6 h-6 text-emerald-500" />
            <span>Job Pipeline & Saved Roles</span>
          </h1>
          <p className="text-xs text-muted-foreground mt-1">
            Track saved roles through every hiring stage with Linear-style workflow cards.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold px-3 py-1.5 rounded-full bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">
            {savedJobs.length} Saved Roles
          </span>
          <span className="text-xs font-semibold px-3 py-1.5 rounded-full bg-cyan-500/10 text-cyan-500 border border-cyan-500/20">
            {applications.length} Active Applications
          </span>
        </div>
      </div>

      {/* Kanban Board Columns */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 overflow-x-auto pb-6">
        {STAGES.map((stage) => {
          const stageJobs = savedJobs.filter((job) => getJobStage(job.id) === stage.id);

          return (
            <div key={stage.id} className="space-y-4 min-w-[260px]">
              {/* Column Header */}
              <div className={`p-3 rounded-xl border flex items-center justify-between font-bold text-xs ${stage.bg}`}>
                <span className={`flex items-center gap-2 ${stage.color}`}>
                  <span className="w-2 h-2 rounded-full bg-current" />
                  {stage.label}
                </span>
                <span className="px-2 py-0.5 rounded-full bg-card text-foreground font-mono text-[10px]">
                  {stageJobs.length}
                </span>
              </div>

              {/* Cards in Stage Column */}
              <div className="space-y-3 min-h-[400px] p-2 rounded-2xl bg-muted/20 border border-border/40">
                {stageJobs.length > 0 ? (
                  stageJobs.map((job) => {
                    const currentApp = applications.find((a) => a.jobId === job.id);

                    return (
                      <div
                        key={job.id}
                        className="bg-card border border-border/80 p-4 rounded-xl shadow-sm hover:border-primary/40 transition-all space-y-3 group"
                      >
                        {/* Company & Title */}
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex items-center gap-2.5">
                            <Image
                              src={job.companyLogo}
                              alt={job.company}
                              width={32}
                              height={32}
                              className="rounded-lg object-cover"
                            />
                            <div>
                              <h4 className="font-bold text-xs text-foreground group-hover:text-primary transition-colors">
                                {job.title}
                              </h4>
                              <p className="text-[11px] text-muted-foreground">{job.company}</p>
                            </div>
                          </div>

                          <JobSourceBadge source={job.source} />
                        </div>

                        {/* Salary & Match */}
                        <div className="flex items-center justify-between text-[11px]">
                          <span className="font-semibold text-emerald-500">{job.matchScore}% Match</span>
                          <span className="text-muted-foreground">{job.location}</span>
                        </div>

                        {/* Notes if application exists */}
                        {currentApp?.nextAction && (
                          <div className="p-2 rounded-lg bg-cyan-500/10 border border-cyan-500/20 text-[10px] text-cyan-600 dark:text-cyan-400">
                            <strong>Next:</strong> {currentApp.nextAction}
                          </div>
                        )}

                        {/* Move Stage Selector & Actions */}
                        <div className="pt-2 border-t border-border/40 flex items-center justify-between gap-2 text-xs">
                          {/* Stage Dropdown */}
                          <select
                            value={stage.id}
                            onChange={(e) => {
                              const newStg = e.target.value as SavedStage;
                              if (currentApp) {
                                updateApplicationStatus(currentApp.id, newStg);
                              } else {
                                updateApplicationStatus(job.id, newStg);
                              }
                            }}
                            className="text-[10px] p-1.5 rounded-lg bg-muted border border-border/60 font-semibold focus:outline-none"
                          >
                            <option value="Interested">Move: Interested</option>
                            <option value="Applied">Move: Applied</option>
                            <option value="Interview">Move: Interview</option>
                            <option value="Offer">Move: Offer</option>
                            <option value="Rejected">Move: Rejected</option>
                          </select>

                          <div className="flex items-center gap-1">
                            <button
                              onClick={() => toggleSaveJob(job.id)}
                              className="p-1 rounded text-muted-foreground hover:text-rose-500"
                              title="Unsave"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                            <Link
                              href={`/jobs/${job.id}`}
                              className="p-1 rounded text-muted-foreground hover:text-primary"
                              title="View"
                            >
                              <ArrowRight className="w-3.5 h-3.5" />
                            </Link>
                          </div>
                        </div>
                      </div>
                    );
                  })
                ) : (
                  <div className="p-6 text-center text-xs text-muted-foreground italic border border-dashed border-border/60 rounded-xl">
                    No jobs in {stage.label}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
