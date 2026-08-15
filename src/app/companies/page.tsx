'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useJobFlow } from '@/context/JobFlowContext';
import { Building2, MapPin, Users, Globe, Plus, Check } from 'lucide-react';

export default function CompaniesPage() {
  const { companies, jobs } = useJobFlow();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="border-b border-border/60 pb-6">
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground flex items-center gap-2">
          <Building2 className="w-6 h-6 text-emerald-500" />
          <span>Top Hiring Companies</span>
        </h1>
        <p className="text-xs text-muted-foreground mt-1">
          Explore company profiles, open engineering & product roles, and AI company summaries.
        </p>
      </div>

      {/* Companies Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {companies.map((company) => {
          const companyJobs = jobs.filter((j) => j.companyId === company.id || j.company === company.name);

          return (
            <div
              key={company.id}
              className="bg-card border border-border/80 rounded-3xl p-6 shadow-sm hover:border-primary/40 transition-all flex flex-col justify-between space-y-5 group"
            >
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl overflow-hidden border border-border bg-muted flex items-center justify-center shrink-0">
                      <Image
                        src={company.logo}
                        alt={company.name}
                        width={48}
                        height={48}
                        className="object-cover group-hover:scale-105 transition-transform"
                      />
                    </div>
                    <div>
                      <h3 className="font-bold text-base text-foreground">{company.name}</h3>
                      <p className="text-xs font-semibold text-emerald-500">{company.industry}</p>
                    </div>
                  </div>

                  <button className="px-3 py-1 rounded-full text-xs font-semibold border border-primary/30 text-primary bg-primary/10 hover:bg-primary hover:text-primary-foreground transition-all flex items-center gap-1">
                    <Plus className="w-3.5 h-3.5" /> Follow
                  </button>
                </div>

                <p className="text-xs text-muted-foreground leading-relaxed line-clamp-3">
                  {company.summary}
                </p>

                <div className="space-y-1.5 text-xs text-muted-foreground border-t border-border/40 pt-3">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-3.5 h-3.5 text-cyan-500" />
                    <span>{company.location}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="w-3.5 h-3.5 text-emerald-500" />
                    <span>{company.size}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Globe className="w-3.5 h-3.5 text-blue-500" />
                    <a href={company.website} target="_blank" rel="noopener noreferrer" className="hover:underline text-foreground">
                      {company.website.replace('https://', '')}
                    </a>
                  </div>
                </div>
              </div>

              {/* Open Roles Footer */}
              <div className="pt-3 border-t border-border/40 flex items-center justify-between">
                <span className="text-xs font-bold text-foreground">
                  {companyJobs.length} Open Positions
                </span>

                <Link
                  href={`/jobs?company=${encodeURIComponent(company.name)}`}
                  className="px-3 py-1.5 rounded-xl text-xs font-bold bg-muted hover:bg-primary hover:text-primary-foreground transition-colors"
                >
                  View Roles
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
