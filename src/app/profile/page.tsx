'use client';

import React, { useState } from 'react';
import { useJobFlow } from '@/context/JobFlowContext';
import { User, Sparkles, Upload, Save, CheckCircle2, Plus, X } from 'lucide-react';

export default function ProfilePage() {
  const { userProfile, updateUserProfile, handleResumeUpload, isParsingResume } = useJobFlow();

  const [name, setName] = useState(userProfile.name);
  const [title, setTitle] = useState(userProfile.title);
  const [years, setYears] = useState(userProfile.yearsOfExperience);
  const [location, setLocation] = useState(userProfile.location);
  const [salary, setSalary] = useState(userProfile.desiredSalaryMin);
  const [bio, setBio] = useState(userProfile.bio);
  const [newSkill, setNewSkill] = useState('');

  const [isSaved, setIsSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateUserProfile({
      name,
      title,
      yearsOfExperience: years,
      location,
      desiredSalaryMin: salary,
      bio,
    });
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2500);
  };

  const handleAddSkill = () => {
    if (!newSkill.trim()) return;
    updateUserProfile({
      skills: Array.from(new Set([...userProfile.skills, newSkill.trim()])),
    });
    setNewSkill('');
  };

  const handleRemoveSkill = (skillToRemove: string) => {
    updateUserProfile({
      skills: userProfile.skills.filter((s) => s !== skillToRemove),
    });
  };

  const handleFileDrop = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleResumeUpload(e.target.files[0]);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="border-b border-border/60 pb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground flex items-center gap-2">
            <User className="w-6 h-6 text-emerald-500" />
            <span>Career Profile & Resume Vector</span>
          </h1>
          <p className="text-xs text-muted-foreground mt-1">
            Manage your AI match preferences, extracted technical skills, and resume metadata.
          </p>
        </div>

        {isSaved && (
          <span className="text-xs font-bold text-emerald-500 flex items-center gap-1 bg-emerald-500/10 px-3 py-1.5 rounded-full border border-emerald-500/20">
            <CheckCircle2 className="w-4 h-4" /> Profile Updated
          </span>
        )}
      </div>

      {/* Resume Upload Box */}
      <div className="bg-card border border-border/80 rounded-3xl p-6 shadow-sm space-y-4">
        <h2 className="text-sm font-bold text-foreground flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-emerald-500" />
          <span>Resume & AI Vector Extract</span>
        </h2>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 rounded-2xl bg-muted/40 border border-border/60">
          <div>
            <span className="text-xs font-bold text-foreground block">
              {userProfile.resumeFileName || 'Alex_Rivera_Senior_Frontend_Resume.pdf'}
            </span>
            <span className="text-[11px] text-muted-foreground">
              Parsed 8 technical skills • WCAG & System Design highlights
            </span>
          </div>

          <label className="px-4 py-2 rounded-xl text-xs font-semibold bg-primary text-primary-foreground hover:bg-emerald-600 transition-colors cursor-pointer flex items-center gap-2">
            <Upload className="w-4 h-4" />
            <span>Re-upload Resume</span>
            <input type="file" accept=".pdf,.docx" onChange={handleFileDrop} className="hidden" />
          </label>
        </div>

        {isParsingResume && (
          <div className="text-xs text-emerald-500 font-semibold flex items-center gap-2">
            <Sparkles className="w-4 h-4 animate-spin" />
            <span>AI parsing resume document...</span>
          </div>
        )}
      </div>

      {/* Profile Form */}
      <form onSubmit={handleSave} className="bg-card border border-border/80 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="text-xs font-bold block text-foreground mb-1">Full Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full p-3 rounded-xl bg-muted/60 border border-border text-xs focus:ring-1 focus:ring-primary focus:outline-none"
            />
          </div>

          <div>
            <label className="text-xs font-bold block text-foreground mb-1">Primary Job Title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full p-3 rounded-xl bg-muted/60 border border-border text-xs focus:ring-1 focus:ring-primary focus:outline-none"
            />
          </div>

          <div>
            <label className="text-xs font-bold block text-foreground mb-1">Years of Experience</label>
            <input
              type="number"
              value={years}
              onChange={(e) => setYears(Number(e.target.value))}
              className="w-full p-3 rounded-xl bg-muted/60 border border-border text-xs focus:ring-1 focus:ring-primary focus:outline-none"
            />
          </div>

          <div>
            <label className="text-xs font-bold block text-foreground mb-1">Location</label>
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full p-3 rounded-xl bg-muted/60 border border-border text-xs focus:ring-1 focus:ring-primary focus:outline-none"
            />
          </div>

          <div>
            <label className="text-xs font-bold block text-foreground mb-1">Target Minimum Salary (₹/yr)</label>
            <input
              type="number"
              step={100000}
              value={salary}
              onChange={(e) => setSalary(Number(e.target.value))}
              className="w-full p-3 rounded-xl bg-muted/60 border border-border text-xs focus:ring-1 focus:ring-primary focus:outline-none"
            />
          </div>

          <div>
            <label className="text-xs font-bold block text-foreground mb-1">Education</label>
            <input
              type="text"
              value={userProfile.education}
              disabled
              className="w-full p-3 rounded-xl bg-muted/30 border border-border text-xs text-muted-foreground"
            />
          </div>
        </div>

        {/* Bio */}
        <div>
          <label className="text-xs font-bold block text-foreground mb-1">Professional Bio</label>
          <textarea
            rows={3}
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            className="w-full p-3 rounded-xl bg-muted/60 border border-border text-xs focus:ring-1 focus:ring-primary focus:outline-none"
          />
        </div>

        {/* Skills Management */}
        <div className="space-y-2 pt-2 border-t border-border/60">
          <label className="text-xs font-bold block text-foreground">Skills Matrix</label>
          <div className="flex items-center gap-2 mb-3">
            <input
              type="text"
              value={newSkill}
              onChange={(e) => setNewSkill(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddSkill())}
              placeholder="Add skill (e.g. GraphQL, Docker)..."
              className="flex-1 p-2.5 rounded-xl bg-muted/60 border border-border text-xs"
            />
            <button
              type="button"
              onClick={handleAddSkill}
              className="px-4 py-2.5 rounded-xl text-xs font-bold bg-secondary text-secondary-foreground hover:bg-muted"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {userProfile.skills.map((s) => (
              <span
                key={s}
                className="px-3 py-1 rounded-lg text-xs font-medium bg-primary/10 text-primary border border-primary/20 flex items-center gap-1.5"
              >
                <span>{s}</span>
                <button
                  type="button"
                  onClick={() => handleRemoveSkill(s)}
                  className="hover:text-rose-500"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            ))}
          </div>
        </div>

        <button
          type="submit"
          className="w-full py-3.5 rounded-xl font-bold text-sm bg-primary text-primary-foreground hover:bg-emerald-600 transition-all shadow-md flex items-center justify-center gap-2"
        >
          <Save className="w-4 h-4" />
          <span>Save Changes</span>
        </button>
      </form>
    </div>
  );
}
