import type { Metadata } from 'next';
import './globals.css';
import { JobFlowProvider } from '@/context/JobFlowContext';
import { Header } from '@/components/Header';
import { JobFlowCopilot } from '@/components/JobFlowCopilot';
import { AuthModal } from '@/components/AuthModal';

export const metadata: Metadata = {
  title: 'JobFlow AI — Find the right job. Faster.',
  description:
    'Search thousands of jobs from LinkedIn, Indeed, and top tech career pages with AI-powered match scores and Kanban application tracking.',
  keywords: ['Jobs', 'LinkedIn Jobs', 'AI Job Search', 'Software Engineer Jobs', 'JobFlow'],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark scroll-smooth" data-scroll-behavior="smooth">
      <body className="min-h-screen bg-background text-foreground antialiased selection:bg-primary/20 selection:text-primary flex flex-col font-sans">
        <JobFlowProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <JobFlowCopilot />
          <AuthModal />
          
          <footer className="border-t border-border/40 py-8 bg-card/40 mt-16 text-sm text-muted-foreground">
            <div className="max-w-7xl mx-auto px-4 text-center space-y-2">
              <p className="font-semibold text-foreground text-base">
                JobFlow AI — Find the right job. Faster.
              </p>
              <p>
                Authorized integration model. LinkedIn, Indeed, Greenhouse, Lever data normalized for discovery.
              </p>
              <p>© 2026 JobFlow AI Inc. All rights reserved.</p>
            </div>
          </footer>
        </JobFlowProvider>
      </body>
    </html>
  );
}
