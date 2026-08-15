'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useJobFlow } from '@/context/JobFlowContext';
import {
  Sparkles,
  Search,
  Bookmark,
  Briefcase,
  Building2,
  Columns3,
  Bot,
  Sun,
  Moon,
  User,
  Bell,
  SlidersHorizontal,
} from 'lucide-react';

export const Header: React.FC = () => {
  const pathname = usePathname();
  const {
    savedJobIds,
    applications,
    comparedJobIds,
    isCopilotOpen,
    setIsCopilotOpen,
    setIsAuthModalOpen,
    isLoggedIn,
    theme,
    toggleTheme,
    userProfile,
  } = useJobFlow();

  const navItems = [
    { label: 'Find Jobs', href: '/jobs', icon: Search },
    { label: 'AI Match', href: '/ai-match', icon: Sparkles },
    { label: 'Saved', href: '/saved', icon: Bookmark, badge: savedJobIds.length },
    { label: 'Applications', href: '/applications', icon: Briefcase, badge: applications.length },
    { label: 'Companies', href: '/companies', icon: Building2 },
    { label: 'Compare', href: '/compare', icon: Columns3, badge: comparedJobIds.length },
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/50 bg-background/85 backdrop-blur-md transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-emerald-500 via-teal-500 to-cyan-500 flex items-center justify-center text-white shadow-glow-accent group-hover:scale-105 transition-transform">
            <Sparkles className="w-5 h-5 animate-pulse" />
          </div>
          <div className="flex flex-col">
            <span className="font-bold text-xl tracking-tight text-foreground flex items-center gap-1.5">
              JobFlow <span className="text-xs px-1.5 py-0.5 rounded-full font-semibold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">AI</span>
            </span>
          </div>
        </Link>

        {/* Main Navigation */}
        <nav className="hidden md:flex items-center gap-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative px-3.5 py-2 rounded-lg font-medium text-sm transition-all duration-200 flex items-center gap-2 ${
                  isActive
                    ? 'text-primary bg-primary/10 font-semibold'
                    : 'text-muted-foreground hover:text-foreground hover:bg-muted/60'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{item.label}</span>
                {item.badge !== undefined && item.badge > 0 && (
                  <span className="ml-0.5 px-1.5 py-0.2 rounded-full text-[10px] font-bold bg-primary/20 text-primary">
                    {item.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2">
          {/* Copilot Launcher */}
          <button
            onClick={() => setIsCopilotOpen(!isCopilotOpen)}
            className={`hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all duration-200 ${
              isCopilotOpen
                ? 'bg-gradient-to-r from-emerald-500 to-cyan-500 text-white border-transparent shadow-sm'
                : 'border-emerald-500/30 text-emerald-600 dark:text-emerald-400 bg-emerald-500/5 hover:bg-emerald-500/10'
            }`}
          >
            <Bot className="w-4 h-4" />
            <span>Copilot</span>
          </button>

          {/* Dark / Light Toggle */}
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted/80 transition-colors"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          {/* Profile / Auth */}
          {isLoggedIn ? (
            <Link
              href="/profile"
              className="flex items-center gap-2 p-1 rounded-full border border-border hover:border-primary/50 transition-colors"
            >
              <div className="w-7 h-7 rounded-full bg-gradient-to-br from-emerald-400 to-cyan-600 flex items-center justify-center text-white text-xs font-bold">
                {userProfile.name.charAt(0)}
              </div>
            </Link>
          ) : (
            <button
              onClick={() => setIsAuthModalOpen(true)}
              className="px-4 py-2 rounded-xl text-sm font-semibold bg-primary text-primary-foreground hover:bg-emerald-600 transition-all shadow-sm"
            >
              Get Started
            </button>
          )}
        </div>
      </div>

      {/* Mobile Nav Bar */}
      <div className="md:hidden flex items-center justify-around py-2 px-1 border-t border-border/40 bg-background/95">
        {navItems.slice(0, 5).map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex flex-col items-center gap-1 p-2 rounded-lg text-xs font-medium ${
                isActive ? 'text-primary font-semibold' : 'text-muted-foreground'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </div>
    </header>
  );
};
