'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useJobFlow } from '@/context/JobFlowContext';
import { JobCard } from '@/components/JobCard';
import {
  Sparkles,
  Bookmark,
  Briefcase,
  Calendar,
  Bell,
  ArrowRight,
  TrendingUp,
  Sliders,
  Plus,
  CheckCircle2,
} from 'lucide-react';

export default function DashboardPage() {
  const { userProfile, savedJobIds, applications, jobs, alerts, createAlert } = useJobFlow();
  const [showAlertModal, setShowAlertModal] = useState(false);
  const [alertKeywords, setAlertKeywords] = useState('Product Designer');
  const [alertLocation, setAlertLocation] = useState('Remote');
  const [alertSalary, setAlertSalary] = useState(3500000);

  const activeInterviewsCount = applications.filter((a) => a.status === 'Interview').length;

  const handleCreateAlert = (e: React.FormEvent) => {
    e.preventDefault();
    createAlert({
      keywords: alertKeywords,
      location: alertLocation,
      salaryMin: alertSalary,
      frequency: 'Daily',
      emailNotifications: true,
      inAppNotifications: true,
    });
    setShowAlertModal(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Greeting Banner */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-border/60 pb-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground flex items-center gap-2">
            <span>Good morning, {userProfile.name.split(' ')[0]} 👋</span>
          </h1>
          <p className="text-xs text-muted-foreground mt-1">
            Here are today's best AI-matched opportunities and active interview milestones.
          </p>
        </div>

        <button
          onClick={() => setShowAlertModal(true)}
          className="px-4 py-2.5 rounded-xl font-bold text-xs bg-primary text-primary-foreground hover:bg-emerald-600 transition-all shadow-sm flex items-center gap-1.5"
        >
          <Bell className="w-4 h-4" />
          <span>Create Job Alert</span>
        </button>
      </div>

      {/* Overview Stat Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {/* Card 1 */}
        <div className="p-5 rounded-2xl bg-card border border-border/80 shadow-sm space-y-1">
          <span className="text-xs font-semibold text-muted-foreground flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-emerald-500" /> New matches
          </span>
          <p className="text-3xl font-extrabold text-foreground font-mono">18</p>
          <span className="text-[10px] text-emerald-500 font-medium">+4 since yesterday</span>
        </div>

        {/* Card 2 */}
        <div className="p-5 rounded-2xl bg-card border border-border/80 shadow-sm space-y-1">
          <span className="text-xs font-semibold text-muted-foreground flex items-center gap-1.5">
            <Bookmark className="w-4 h-4 text-blue-500" /> Saved jobs
          </span>
          <p className="text-3xl font-extrabold text-foreground font-mono">{savedJobIds.length}</p>
          <span className="text-[10px] text-muted-foreground">In active pipeline</span>
        </div>

        {/* Card 3 */}
        <div className="p-5 rounded-2xl bg-card border border-border/80 shadow-sm space-y-1">
          <span className="text-xs font-semibold text-muted-foreground flex items-center gap-1.5">
            <Briefcase className="w-4 h-4 text-cyan-500" /> Applications
          </span>
          <p className="text-3xl font-extrabold text-foreground font-mono">{applications.length}</p>
          <span className="text-[10px] text-cyan-500 font-medium">Active submissions</span>
        </div>

        {/* Card 4 */}
        <div className="p-5 rounded-2xl bg-card border border-border/80 shadow-sm space-y-1">
          <span className="text-xs font-semibold text-muted-foreground flex items-center gap-1.5">
            <Calendar className="w-4 h-4 text-amber-500" /> Interviews
          </span>
          <p className="text-3xl font-extrabold text-foreground font-mono">{activeInterviewsCount}</p>
          <span className="text-[10px] text-amber-500 font-medium">Scheduled this week</span>
        </div>
      </div>

      {/* Main Content Grid: Recommended Jobs + Activity & Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Recommended Roles */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-foreground flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-emerald-500" />
              <span>Recommended for you</span>
            </h2>
            <Link href="/jobs" className="text-xs font-semibold text-primary hover:underline">
              View all
            </Link>
          </div>

          <div className="space-y-4">
            {jobs.slice(0, 5).map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
        </div>

        {/* Right Column: Alerts & Activity Timeline */}
        <div className="space-y-6">
          {/* Active Job Alerts Widget */}
          <div className="p-6 rounded-3xl bg-card border border-border/80 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-sm text-foreground flex items-center gap-2">
                <Bell className="w-4 h-4 text-emerald-500" />
                <span>Active Job Alerts</span>
              </h3>
              <span className="text-xs font-bold text-muted-foreground">{alerts.length} Active</span>
            </div>

            <div className="space-y-3">
              {alerts.map((al) => (
                <div key={al.id} className="p-3.5 rounded-xl bg-muted/50 border border-border/50 text-xs space-y-1">
                  <div className="flex items-center justify-between">
                    <strong className="font-bold text-foreground">{al.keywords}</strong>
                    <span className="px-2 py-0.5 rounded text-[10px] bg-emerald-500/10 text-emerald-500 font-bold">
                      {al.frequency}
                    </span>
                  </div>
                  <p className="text-muted-foreground">
                    📍 {al.location} • ₹{(al.salaryMin / 100000).toFixed(0)}L+
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Application Activity Chart simulation */}
          <div className="p-6 rounded-3xl bg-card border border-border/80 shadow-sm space-y-4">
            <h3 className="font-bold text-sm text-foreground flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-cyan-500" />
              <span>Application Activity</span>
            </h3>

            {/* Simple Bar visualization */}
            <div className="space-y-2 text-xs">
              <div className="flex items-center justify-between text-muted-foreground">
                <span>Profile Views</span>
                <span className="font-bold text-foreground">142</span>
              </div>
              <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                <div className="h-full bg-emerald-500 w-[75%]" />
              </div>

              <div className="flex items-center justify-between text-muted-foreground pt-2">
                <span>Recruiter Outreach</span>
                <span className="font-bold text-foreground">8</span>
              </div>
              <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                <div className="h-full bg-cyan-500 w-[45%]" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Create Alert Modal */}
      {showAlertModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <form
            onSubmit={handleCreateAlert}
            className="w-full max-w-md bg-card border border-border rounded-3xl p-6 shadow-2xl space-y-4"
          >
            <h3 className="font-bold text-lg">Create Automated Job Alert</h3>

            <div>
              <label className="text-xs font-bold block mb-1">Keywords</label>
              <input
                type="text"
                value={alertKeywords}
                onChange={(e) => setAlertKeywords(e.target.value)}
                className="w-full p-2.5 rounded-xl bg-muted border border-border text-xs"
                required
              />
            </div>

            <div>
              <label className="text-xs font-bold block mb-1">Location</label>
              <input
                type="text"
                value={alertLocation}
                onChange={(e) => setAlertLocation(e.target.value)}
                className="w-full p-2.5 rounded-xl bg-muted border border-border text-xs"
                required
              />
            </div>

            <div>
              <label className="text-xs font-bold block mb-1">Minimum Salary (₹ L/yr)</label>
              <input
                type="number"
                value={alertSalary}
                onChange={(e) => setAlertSalary(Number(e.target.value))}
                className="w-full p-2.5 rounded-xl bg-muted border border-border text-xs"
              />
            </div>

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowAlertModal(false)}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-muted-foreground"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl text-xs font-bold bg-primary text-primary-foreground"
              >
                Create Alert
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
