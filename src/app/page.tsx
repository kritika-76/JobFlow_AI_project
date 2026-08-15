'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useJobFlow } from '@/context/JobFlowContext';
import { JobCard } from '@/components/JobCard';
import {
  Search,
  MapPin,
  Sparkles,
  ArrowRight,
  TrendingUp,
  ShieldCheck,
  Zap,
  Briefcase,
  Building2,
  CheckCircle2,
} from 'lucide-react';

export default function HomePage() {
  const router = RouterHook();
  const { jobs, filters, setFilters, companies } = useJobFlow();
  const [keyword, setKeyword] = useState('');
  const [location, setLocation] = useState('');

  const popularSearches = [
    'Software Engineer',
    'Product Manager',
    'Data Scientist',
    'UI/UX Designer',
    'Marketing Manager',
    'Business Analyst',
  ];

  const handleSearchSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setFilters((prev) => ({ ...prev, keyword, location }));
    router.push('/jobs');
  };

  const handlePopularSearchClick = (term: string) => {
    setKeyword(term);
    setFilters((prev) => ({ ...prev, keyword: term }));
    router.push('/jobs');
  };

  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Background Subtle Gradient & Glow Orbs */}
      <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-hero-gradient dark:bg-hero-dark blur-3xl opacity-70" />
        <div className="absolute top-1/3 left-10 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 right-10 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl" />
      </div>

      {/* Hero Section */}
      <section className="pt-16 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center relative">
        {/* Top Tagline Pill */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold bg-primary/10 border border-primary/20 text-primary mb-6 animate-in fade-in slide-in-from-top-4">
          <Sparkles className="w-4 h-4" />
          <span>JobFlow AI — Find the right job. Faster.</span>
        </div>

        {/* Main Headline */}
        <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-foreground max-w-4xl mx-auto leading-[1.15]">
          Your next opportunity is <span className="text-gradient">out there.</span>
        </h1>

        {/* Subheadline */}
        <p className="mt-5 text-base sm:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
          Search thousands of jobs, discover roles that match your skills, and keep your entire job search organized in one place.
        </p>

        {/* Large Elegant Search Interface */}
        <form
          onSubmit={handleSearchSubmit}
          className="mt-10 max-w-3xl mx-auto bg-card border border-border/80 p-2.5 rounded-2xl sm:rounded-full shadow-2xl backdrop-blur-xl flex flex-col sm:flex-row items-center gap-2 transition-all focus-within:border-primary/50 focus-within:shadow-glow-accent"
        >
          {/* Keyword Input */}
          <div className="flex-1 flex items-center gap-3 px-4 py-2 w-full">
            <Search className="w-5 h-5 text-emerald-500 shrink-0" />
            <input
              type="text"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              placeholder="Job title, skill, or company..."
              className="w-full bg-transparent border-none text-sm sm:text-base focus:outline-none placeholder:text-muted-foreground text-foreground"
            />
          </div>

          <div className="hidden sm:block h-8 w-[1px] bg-border" />

          {/* Location Input */}
          <div className="flex-1 flex items-center gap-3 px-4 py-2 w-full">
            <MapPin className="w-5 h-5 text-cyan-500 shrink-0" />
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="Location or 'Remote'..."
              className="w-full bg-transparent border-none text-sm sm:text-base focus:outline-none placeholder:text-muted-foreground text-foreground"
            />
          </div>

          {/* CTA Buttons */}
          <div className="flex items-center gap-2 w-full sm:w-auto mt-2 sm:mt-0">
            <button
              type="submit"
              className="flex-1 sm:flex-none px-6 py-3.5 rounded-xl sm:rounded-full font-bold text-sm bg-primary text-primary-foreground hover:bg-emerald-600 transition-all shadow-md flex items-center justify-center gap-2 whitespace-nowrap"
            >
              <span>Search Jobs</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <Link
              href="/ai-match"
              className="px-4 py-3.5 rounded-xl sm:rounded-full font-bold text-sm bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border border-cyan-500/30 hover:bg-cyan-500/20 transition-all flex items-center justify-center gap-1.5 whitespace-nowrap"
            >
              <Sparkles className="w-4 h-4" />
              <span className="hidden md:inline">AI Job Match</span>
            </Link>
          </div>
        </form>

        {/* Popular Searches */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2 text-xs text-muted-foreground">
          <span className="font-semibold text-foreground">Popular:</span>
          {popularSearches.map((term) => (
            <button
              key={term}
              onClick={() => handlePopularSearchClick(term)}
              className="px-3 py-1 rounded-full bg-muted/60 hover:bg-muted border border-border/40 text-foreground transition-all hover:border-primary/40"
            >
              {term}
            </button>
          ))}
        </div>

        {/* Hero Floating Cards Preview */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
          {/* Card 1 */}
          <div className="p-6 rounded-2xl bg-card border border-border/70 shadow-sm relative overflow-hidden group hover:border-primary/40 transition-colors">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center mb-4">
              <Sparkles className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-base text-foreground">Multi-Factor AI Job Match</h3>
            <p className="text-xs text-muted-foreground mt-1.5 leading-relaxed">
              Instantly score every job listing against your skills, preferred salary, location, and career trajectory.
            </p>
          </div>

          {/* Card 2 */}
          <div className="p-6 rounded-2xl bg-card border border-border/70 shadow-sm relative overflow-hidden group hover:border-primary/40 transition-colors">
            <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-blue-500 flex items-center justify-center mb-4">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-base text-foreground">LinkedIn & Authorized Source Feeds</h3>
            <p className="text-xs text-muted-foreground mt-1.5 leading-relaxed">
              Every job displays clear source attribution (LinkedIn, Indeed, Greenhouse) with direct external application links.
            </p>
          </div>

          {/* Card 3 */}
          <div className="p-6 rounded-2xl bg-card border border-border/70 shadow-sm relative overflow-hidden group hover:border-primary/40 transition-colors">
            <div className="w-10 h-10 rounded-xl bg-cyan-500/10 text-cyan-500 flex items-center justify-center mb-4">
              <Zap className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-base text-foreground">Kanban Application Tracker</h3>
            <p className="text-xs text-muted-foreground mt-1.5 leading-relaxed">
              Organize saved jobs, upcoming technical interviews, offer negotiations, and reminders in one Linear-style board.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Jobs Section */}
      <section className="py-12 bg-muted/30 border-y border-border/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-foreground flex items-center gap-2">
                <span>Top AI Recommended Jobs</span>
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 font-semibold border border-emerald-500/20">
                  90%+ Match
                </span>
              </h2>
              <p className="text-xs text-muted-foreground mt-1">
                Hand-picked based on high salary offers and remote flexibility
              </p>
            </div>

            <Link
              href="/jobs"
              className="text-xs font-semibold text-primary hover:underline flex items-center gap-1"
            >
              <span>Explore all {jobs.length} roles</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {jobs.slice(0, 4).map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
        </div>
      </section>

      {/* Hiring Companies Bar */}
      <section className="py-16 max-w-7xl mx-auto px-4 text-center">
        <h3 className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-8">
          Discover opportunities at top engineering & product teams
        </h3>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-6 items-center">
          {companies.map((comp) => (
            <Link
              key={comp.id}
              href="/companies"
              className="p-4 rounded-xl border border-border/50 bg-card hover:border-primary/50 transition-all flex flex-col items-center gap-2 group"
            >
              <img
                src={comp.logo}
                alt={comp.name}
                className="w-10 h-10 rounded-lg object-cover group-hover:scale-105 transition-transform"
              />
              <span className="font-bold text-xs text-foreground">{comp.name}</span>
              <span className="text-[10px] text-emerald-500 font-medium">
                {comp.openPositionsCount} open roles
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

// Router Hook helper for navigation
function RouterHook() {
  return useRouter();
}
