import React from 'react';
import { JobSource } from '@/types/job';
import { ExternalLink, Globe, Briefcase } from 'lucide-react';

interface JobSourceBadgeProps {
  source: JobSource;
  sourceUrl?: string;
  showApplyButton?: boolean;
}

export const JobSourceBadge: React.FC<JobSourceBadgeProps> = ({
  source,
  sourceUrl,
  showApplyButton = false,
}) => {
  const getSourceDetails = (src: JobSource) => {
    switch (src) {
      case 'LinkedIn':
        return {
          label: 'LinkedIn',
          bg: 'bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20',
          dot: 'bg-blue-500',
          icon: 'in',
        };
      case 'Indeed':
        return {
          label: 'Indeed',
          bg: 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border-indigo-500/20',
          dot: 'bg-indigo-500',
          icon: 'ind',
        };
      case 'Greenhouse':
        return {
          label: 'Greenhouse',
          bg: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20',
          dot: 'bg-emerald-500',
          icon: 'gh',
        };
      case 'Lever':
        return {
          label: 'Lever',
          bg: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20',
          dot: 'bg-amber-500',
          icon: 'lvr',
        };
      case 'CareerPage':
        return {
          label: 'Company Careers',
          bg: 'bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/20',
          dot: 'bg-purple-500',
          icon: 'cp',
        };
      case 'AuthorizedFeed':
      default:
        return {
          label: 'Verified Feed',
          bg: 'bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border-cyan-500/20',
          dot: 'bg-cyan-500',
          icon: 'vf',
        };
    }
  };

  const details = getSourceDetails(source);

  if (showApplyButton && sourceUrl) {
    return (
      <a
        href={sourceUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium text-sm transition-all duration-200 shadow-sm bg-primary text-primary-foreground hover:bg-emerald-600 active:scale-95"
      >
        <span>Apply on {source}</span>
        <ExternalLink className="w-4 h-4" />
      </a>
    );
  }

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold border ${details.bg}`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${details.dot} animate-pulse`} />
      <span>{details.label}</span>
    </span>
  );
};
