'use client';

import React, { useState } from 'react';
import { useJobFlow } from '@/context/JobFlowContext';
import { JobCard } from '@/components/JobCard';
import {
  Search,
  Filter,
  X,
  SlidersHorizontal,
  RotateCcw,
  Sparkles,
  MapPin,
  Building2,
  DollarSign,
  Briefcase,
} from 'lucide-react';

export default function JobsPage() {
  const { filteredJobs, filters, setFilters, resetFilters, jobs } = useJobFlow();
  const [sortBy, setSortBy] = useState<'match' | 'recent' | 'salary'>('match');
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  // Sorting
  const sortedJobs = [...filteredJobs].sort((a, b) => {
    if (sortBy === 'match') return b.matchScore - a.matchScore;
    if (sortBy === 'salary') return b.salaryMax - a.salaryMax;
    if (sortBy === 'recent') return new Date(b.postedAt).getTime() - new Date(a.postedAt).getTime();
    return 0;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Top Banner / Breadcrumb */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground flex items-center gap-2">
            <span>Explore Opportunities</span>
            <span className="text-xs px-2.5 py-1 rounded-full font-bold bg-primary/10 text-primary border border-primary/20">
              {sortedJobs.length} Roles Found
            </span>
          </h1>
          <p className="text-xs text-muted-foreground mt-1">
            Real-time feed normalized from LinkedIn, Indeed, Greenhouse, and top company career pages.
          </p>
        </div>

        {/* Search bar & Sort Controls */}
        <div className="flex items-center gap-2 w-full md:w-auto">
          <div className="relative flex-1 md:w-72">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              value={filters.keyword}
              onChange={(e) => setFilters((prev) => ({ ...prev, keyword: e.target.value }))}
              placeholder="Search title, skill, company..."
              className="w-full pl-9 pr-3 py-2 rounded-xl text-xs bg-card border border-border/80 focus:outline-none focus:ring-1 focus:ring-primary"
            />
            {filters.keyword && (
              <button
                onClick={() => setFilters((prev) => ({ ...prev, keyword: '' }))}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Sort Dropdown */}
          <select
            value={sortBy}
            onChange={(e: any) => setSortBy(e.target.value)}
            className="px-3 py-2 rounded-xl text-xs bg-card border border-border/80 font-semibold focus:outline-none focus:ring-1 focus:ring-primary"
          >
            <option value="match">✨ Best Match</option>
            <option value="recent">⏱️ Most Recent</option>
            <option value="salary">💰 Highest Salary</option>
          </select>

          {/* Mobile Filter Trigger */}
          <button
            onClick={() => setMobileFilterOpen(true)}
            className="md:hidden p-2 rounded-xl bg-card border border-border text-foreground flex items-center gap-1 text-xs font-semibold"
          >
            <SlidersHorizontal className="w-4 h-4" />
            <span>Filters</span>
          </button>
        </div>
      </div>

      {/* Main Two-Column Layout */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Left Sidebar Filters (Desktop) */}
        <aside className="hidden md:block md:col-span-1 space-y-6 bg-card border border-border/80 p-5 rounded-2xl h-fit sticky top-20 shadow-sm">
          <div className="flex items-center justify-between border-b border-border/60 pb-3">
            <h2 className="font-bold text-sm text-foreground flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4 text-emerald-500" />
              <span>Filter Jobs</span>
            </h2>
            <button
              onClick={resetFilters}
              className="text-xs text-muted-foreground hover:text-primary flex items-center gap-1 font-medium transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Clear all
            </button>
          </div>

          {/* Filter 1: Remote Type */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-foreground block">Work Environment</label>
            <div className="grid grid-cols-2 gap-1.5">
              {['All', 'Remote', 'Hybrid', 'On-site'].map((type) => (
                <button
                  key={type}
                  onClick={() => setFilters((prev) => ({ ...prev, remoteType: type }))}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium border text-center transition-all ${
                    filters.remoteType === type
                      ? 'border-primary bg-primary/10 text-primary font-bold'
                      : 'border-border/60 text-muted-foreground hover:bg-muted'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          {/* Filter 2: Experience Level */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-foreground block">Experience Level</label>
            <select
              value={filters.experienceLevel}
              onChange={(e) => setFilters((prev) => ({ ...prev, experienceLevel: e.target.value }))}
              className="w-full p-2.5 rounded-xl text-xs bg-muted/50 border border-border text-foreground focus:outline-none"
            >
              <option value="All">All Levels</option>
              <option value="Internship">Internship</option>
              <option value="Entry level">Entry level</option>
              <option value="Mid level">Mid level</option>
              <option value="Senior">Senior</option>
              <option value="Lead">Lead</option>
              <option value="Executive">Executive</option>
            </select>
          </div>

          {/* Filter 3: Employment Type */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-foreground block">Job Type</label>
            <select
              value={filters.employmentType}
              onChange={(e) => setFilters((prev) => ({ ...prev, employmentType: e.target.value }))}
              className="w-full p-2.5 rounded-xl text-xs bg-muted/50 border border-border text-foreground focus:outline-none"
            >
              <option value="All">All Types</option>
              <option value="Full-time">Full-time</option>
              <option value="Part-time">Part-time</option>
              <option value="Contract">Contract</option>
              <option value="Internship">Internship</option>
              <option value="Temporary">Temporary</option>
            </select>
          </div>

          {/* Filter 4: Salary Minimum Slider */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <label className="font-bold text-foreground">Min Salary Threshold</label>
              <span className="font-semibold text-emerald-500">
                ₹{(filters.salaryMin / 100000).toFixed(0)}L+
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={6000000}
              step={200000}
              value={filters.salaryMin}
              onChange={(e) => setFilters((prev) => ({ ...prev, salaryMin: Number(e.target.value) }))}
              className="w-full accent-emerald-500"
            />
          </div>

          {/* Filter 5: Source */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-foreground block">Job Source</label>
            <select
              value={filters.source}
              onChange={(e) => setFilters((prev) => ({ ...prev, source: e.target.value }))}
              className="w-full p-2.5 rounded-xl text-xs bg-muted/50 border border-border text-foreground focus:outline-none"
            >
              <option value="All">All Sources</option>
              <option value="LinkedIn">LinkedIn</option>
              <option value="Indeed">Indeed</option>
              <option value="Greenhouse">Greenhouse</option>
              <option value="Lever">Lever</option>
            </select>
          </div>
        </aside>

        {/* Right Column: Job Cards Grid */}
        <main className="md:col-span-3 space-y-4">
          {sortedJobs.length > 0 ? (
            sortedJobs.map((job) => <JobCard key={job.id} job={job} />)
          ) : (
            <div className="p-12 text-center bg-card border border-border/70 rounded-2xl space-y-3">
              <Briefcase className="w-10 h-10 text-muted-foreground mx-auto" />
              <h3 className="text-base font-bold text-foreground">No jobs match your current filters</h3>
              <p className="text-xs text-muted-foreground max-w-sm mx-auto">
                Try clearing your search term or adjusting the salary slider to view more opportunities.
              </p>
              <button
                onClick={resetFilters}
                className="px-4 py-2 rounded-xl text-xs font-semibold bg-primary text-primary-foreground hover:bg-emerald-600 transition-colors"
              >
                Reset All Filters
              </button>
            </div>
          )}
        </main>
      </div>

      {/* Mobile Filter Sheet Modal */}
      {mobileFilterOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-end justify-center p-0 md:hidden animate-in fade-in">
          <div className="w-full max-h-[85vh] overflow-y-auto bg-card rounded-t-3xl p-6 space-y-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-border pb-3">
              <h3 className="font-bold text-base">Filters</h3>
              <button onClick={() => setMobileFilterOpen(false)} className="p-1 text-muted-foreground">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Mobile Filter Options */}
            <div className="space-y-4 text-xs">
              <div>
                <label className="font-bold block mb-1">Work Environment</label>
                <div className="grid grid-cols-2 gap-2">
                  {['All', 'Remote', 'Hybrid', 'On-site'].map((type) => (
                    <button
                      key={type}
                      onClick={() => setFilters((prev) => ({ ...prev, remoteType: type }))}
                      className={`p-2 rounded-lg border text-center font-medium ${
                        filters.remoteType === type ? 'bg-primary/10 border-primary text-primary' : 'border-border'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="font-bold block mb-1">Min Salary (₹ L/yr)</label>
                <input
                  type="range"
                  min={0}
                  max={6000000}
                  step={200000}
                  value={filters.salaryMin}
                  onChange={(e) => setFilters((prev) => ({ ...prev, salaryMin: Number(e.target.value) }))}
                  className="w-full accent-emerald-500"
                />
              </div>
            </div>

            <button
              onClick={() => setMobileFilterOpen(false)}
              className="w-full py-3 rounded-xl font-bold bg-primary text-primary-foreground"
            >
              Apply Filters ({sortedJobs.length} roles)
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
