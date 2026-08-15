'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { useJobFlow } from '@/context/JobFlowContext';
import { JobSourceBadge } from '@/components/JobSourceBadge';
import { SavedStage } from '@/types/job';
import {
  Briefcase,
  Calendar,
  Clock,
  UserCheck,
  Plus,
  CheckCircle2,
  FileEdit,
  Mail,
  AlertCircle,
  BellRing,
} from 'lucide-react';

export default function ApplicationsPage() {
  const { applications, updateApplicationStatus, addApplication } = useJobFlow();
  const [showAddModal, setShowAddModal] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newCompany, setNewCompany] = useState('');
  const [newStatus, setNewStatus] = useState<SavedStage>('Applied');
  const [newNextAction, setNewNextAction] = useState('');

  const getStatusBadge = (status: SavedStage) => {
    switch (status) {
      case 'Offer':
        return 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20';
      case 'Interview':
        return 'bg-cyan-500/10 text-cyan-500 border-cyan-500/20';
      case 'Applied':
        return 'bg-amber-500/10 text-amber-500 border-amber-500/20';
      case 'Rejected':
        return 'bg-rose-500/10 text-rose-500 border-rose-500/20';
      default:
        return 'bg-muted text-muted-foreground border-border';
    }
  };

  const handleManualAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle || !newCompany) return;
    addApplication({
      jobTitle: newTitle,
      company: newCompany,
      status: newStatus,
      nextAction: newNextAction,
      appliedDate: new Date().toISOString().split('T')[0],
      source: 'LinkedIn',
    });
    setNewTitle('');
    setNewCompany('');
    setNewNextAction('');
    setShowAddModal(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-border/60 pb-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground flex items-center gap-2">
            <Briefcase className="w-6 h-6 text-emerald-500" />
            <span>Application Tracker</span>
          </h1>
          <p className="text-xs text-muted-foreground mt-1">
            Keep track of interviews, recruiter contacts, next milestones, and reminders.
          </p>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="px-4 py-2.5 rounded-xl font-semibold text-xs bg-primary text-primary-foreground hover:bg-emerald-600 flex items-center gap-2 transition-all shadow-sm"
        >
          <Plus className="w-4 h-4" />
          <span>Add Application</span>
        </button>
      </div>

      {/* Applications Table / Cards */}
      <div className="space-y-4">
        {applications.map((app) => (
          <div
            key={app.id}
            className="p-5 rounded-2xl bg-card border border-border/80 shadow-sm hover:border-primary/40 transition-all space-y-4"
          >
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div className="flex items-start gap-3.5">
                <Image
                  src={app.companyLogo}
                  alt={app.company}
                  width={44}
                  height={44}
                  className="rounded-xl object-cover shrink-0"
                />
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-bold text-base text-foreground">{app.jobTitle}</h3>
                    <JobSourceBadge source={app.source} />
                  </div>
                  <p className="text-xs font-semibold text-muted-foreground mt-0.5">
                    {app.company} • {app.location}
                  </p>
                </div>
              </div>

              {/* Status & Date */}
              <div className="flex items-center gap-3">
                <select
                  value={app.status}
                  onChange={(e) => updateApplicationStatus(app.id, e.target.value as SavedStage)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold border focus:outline-none ${getStatusBadge(
                    app.status
                  )}`}
                >
                  <option value="Interested">Status: Interested</option>
                  <option value="Applied">Status: Applied</option>
                  <option value="Interview">Status: Interviewing</option>
                  <option value="Offer">Status: Offer Received</option>
                  <option value="Rejected">Status: Rejected</option>
                </select>

                <span className="text-xs text-muted-foreground flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" />
                  Applied {app.appliedDate}
                </span>
              </div>
            </div>

            {/* Next Action & Reminders Highlight */}
            {app.nextAction && (
              <div className="p-3.5 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-xs flex items-center justify-between gap-3 text-cyan-600 dark:text-cyan-400">
                <div className="flex items-center gap-2">
                  <BellRing className="w-4 h-4 text-cyan-500 animate-bounce" />
                  <div>
                    <strong className="font-bold">Next Action:</strong> {app.nextAction}
                    {app.interviewDate && (
                      <span className="ml-2 font-mono text-[11px] bg-cyan-500/20 px-2 py-0.5 rounded">
                        🗓️ {new Date(app.interviewDate).toLocaleString()}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Recruiter & Notes */}
            <div className="flex flex-wrap items-center justify-between text-xs text-muted-foreground pt-2 border-t border-border/40 gap-2">
              {app.contactName && (
                <span className="flex items-center gap-1">
                  <UserCheck className="w-3.5 h-3.5 text-emerald-500" />
                  Contact: <strong className="text-foreground">{app.contactName}</strong> ({app.contactEmail})
                </span>
              )}

              {app.notes && (
                <p className="text-muted-foreground italic truncate max-w-md">
                  "{app.notes}"
                </p>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Manual Add Application Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <form
            onSubmit={handleManualAdd}
            className="w-full max-w-md bg-card border border-border rounded-3xl p-6 shadow-2xl space-y-4"
          >
            <h3 className="font-bold text-lg">Add New Application</h3>

            <div>
              <label className="text-xs font-bold block mb-1">Job Title</label>
              <input
                type="text"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="e.g. Senior Frontend Engineer"
                className="w-full p-2.5 rounded-xl bg-muted border border-border text-xs"
                required
              />
            </div>

            <div>
              <label className="text-xs font-bold block mb-1">Company</label>
              <input
                type="text"
                value={newCompany}
                onChange={(e) => setNewCompany(e.target.value)}
                placeholder="e.g. Stripe"
                className="w-full p-2.5 rounded-xl bg-muted border border-border text-xs"
                required
              />
            </div>

            <div>
              <label className="text-xs font-bold block mb-1">Status</label>
              <select
                value={newStatus}
                onChange={(e) => setNewStatus(e.target.value as SavedStage)}
                className="w-full p-2.5 rounded-xl bg-muted border border-border text-xs"
              >
                <option value="Applied">Applied</option>
                <option value="Interview">Interviewing</option>
                <option value="Offer">Offer</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-bold block mb-1">Next Action / Interview Date</label>
              <input
                type="text"
                value={newNextAction}
                onChange={(e) => setNewNextAction(e.target.value)}
                placeholder="e.g. System Design Interview Friday 2 PM"
                className="w-full p-2.5 rounded-xl bg-muted border border-border text-xs"
              />
            </div>

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-muted-foreground"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl text-xs font-bold bg-primary text-primary-foreground"
              >
                Save Application
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
