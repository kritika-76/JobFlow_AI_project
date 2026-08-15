import { Job, Company, Application, UserProfile, JobAlert } from '@/types/job';

export const INITIAL_USER_PROFILE: UserProfile = {
  name: 'Alex Rivera',
  title: 'Senior Frontend Engineer',
  yearsOfExperience: 6,
  location: 'Bengaluru, India',
  remotePreference: 'Remote',
  desiredSalaryMin: 3000000, // ₹30L
  skills: ['React', 'TypeScript', 'Next.js', 'Tailwind CSS', 'Node.js', 'GraphQL', 'Redux', 'System Design'],
  companies: ['Stripe', 'Vercel', 'Razorpay'],
  education: 'B.Tech in Computer Science, IIT Bombay',
  resumeFileName: 'Alex_Rivera_Senior_Frontend_Resume.pdf',
  bio: 'Product-minded frontend architect passionate about high-performance UI systems, design tools, and AI integrations.',
};

export const MOCK_COMPANIES: Company[] = [
  {
    id: 'comp-1',
    name: 'Linear',
    logo: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=120&auto=format&fit=crop&q=80',
    industry: 'Software & Productivity Tools',
    location: 'San Francisco, CA / Remote',
    size: '50-200 employees',
    website: 'https://linear.app',
    summary: 'Linear is the standard for modern software development, powering issues, projects, and product roadmaps with unmatched speed and craftsmanship.',
    openPositionsCount: 8,
    isFollowing: true,
  },
  {
    id: 'comp-2',
    name: 'Stripe',
    logo: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=120&auto=format&fit=crop&q=80',
    industry: 'Fintech & Financial Infrastructure',
    location: 'Bengaluru, India / Hybrid',
    size: '5,000+ employees',
    website: 'https://stripe.com',
    summary: 'Stripe builds economic infrastructure for the internet. Businesses of every size use our software to accept payments and manage financial workflows.',
    openPositionsCount: 24,
    isFollowing: true,
  },
  {
    id: 'comp-3',
    name: 'Vercel',
    logo: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=120&auto=format&fit=crop&q=80',
    industry: 'Cloud Infrastructure & Developer Tools',
    location: 'Remote',
    size: '200-500 employees',
    website: 'https://vercel.com',
    summary: 'Vercel provides the developer experience and backend infrastructure to build, scale, and secure a faster, more personalized web.',
    openPositionsCount: 12,
    isFollowing: false,
  },
  {
    id: 'comp-4',
    name: 'OpenAI',
    logo: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=120&auto=format&fit=crop&q=80',
    industry: 'Artificial Intelligence & Research',
    location: 'San Francisco, CA / Hybrid',
    size: '1,000+ employees',
    website: 'https://openai.com',
    summary: 'OpenAI is an AI research and deployment company. Our mission is to ensure that artificial general intelligence benefits all of humanity.',
    openPositionsCount: 45,
    isFollowing: true,
  },
  {
    id: 'comp-5',
    name: 'Notion',
    logo: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=120&auto=format&fit=crop&q=80',
    industry: 'Workspace & AI Productivity',
    location: 'Bengaluru, India / Remote',
    size: '500-1,000 employees',
    website: 'https://notion.so',
    summary: 'Notion is the connected workspace where better, faster work happens. Notes, docs, tasks, and projects—all powered by embedded AI.',
    openPositionsCount: 15,
    isFollowing: false,
  },
  {
    id: 'comp-6',
    name: 'Google',
    logo: 'https://images.unsplash.com/photo-1573804633927-bfcbcd909acd?w=120&auto=format&fit=crop&q=80',
    industry: 'Consumer Tech & Cloud',
    location: 'Bengaluru / Hyderabad, India',
    size: '100,000+ employees',
    website: 'https://google.com',
    summary: 'Google organizes the world’s information and makes it universally accessible and useful through AI, search, Android, and Cloud.',
    openPositionsCount: 110,
    isFollowing: true,
  },
];

export const MOCK_JOBS: Job[] = [
  {
    id: 'job-1',
    source: 'LinkedIn',
    sourceUrl: 'https://linkedin.com/jobs/view/1001',
    title: 'Senior Frontend Engineer',
    company: 'Linear',
    companyLogo: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=120&auto=format&fit=crop&q=80',
    companyId: 'comp-1',
    location: 'Bengaluru, India',
    remoteType: 'Remote',
    employmentType: 'Full-time',
    experienceLevel: 'Senior',
    salaryMin: 3200000,
    salaryMax: 5000000,
    currency: '₹',
    salaryPeriod: 'year',
    description: 'We are seeking an exceptional Senior Frontend Engineer to build web application components for Linear. You will craft lightning-fast keyboard-first interfaces, real-time sync UI architectures, and slick micro-interactions.',
    responsibilities: [
      'Architect and craft fluid, 60fps web application experiences using React, TypeScript, and WebGL/Canvas primitives.',
      'Optimize web client latency for real-time collaborative issue tracking.',
      'Partner closely with product design to turn raw concepts into sublime user interactions.',
      'Maintain custom design system components with meticulous typography and spacing.'
    ],
    requirements: [
      '5+ years building complex web applications with React & TypeScript.',
      'Deep expertise in state management, render trees, and performance profiling.',
      'Strong eye for UI animations, micro-interactions, and accessibility.',
      'Demonstrated mastery of modern CSS, Tailwind, and custom theme systems.'
    ],
    niceToHave: [
      'Experience with WebGL or Canvas rendering engines.',
      'Prior work on developer tools or productivity products.'
    ],
    benefits: [
      'Top-of-market equity package & base salary',
      'Flexible remote policy with $2,000 desk stipend',
      'Full health, dental, & mental health benefits',
      'Annual team retreats in Iceland, Japan, and Spain'
    ],
    skills: ['React', 'TypeScript', 'Next.js', 'Tailwind CSS', 'Performance Optimization', 'System Design'],
    postedAt: '2026-08-15T08:30:00Z',
    industry: 'Software & Tech',
    matchScore: 96,
    matchDetails: {
      skillsMatch: 98,
      experienceMatch: 95,
      locationMatch: 100,
      salaryMatch: 92,
      trajectoryMatch: 95,
      whyGoodFit: [
        'You match 6 of the 6 primary required technical skills.',
        'Your 6 years of experience aligns perfectly with their Senior expectations.',
        'Your remote preference matches their distributed team setup.'
      ],
      potentialGaps: [
        'Linear prefers experience with WebGL/Canvas rendering.'
      ],
      skillsToImprove: [
        'WebGL rendering basics',
        'Offline-first sync algorithms'
      ],
      applicationStrength: 'Very High',
      suggestedKeywords: ['React Server Components', 'Optimistic UI Updates', 'Client Performance', 'Design Systems'],
      suggestedInterviewTopics: ['Real-time sync architectures', 'State batching in React 19', 'Custom hook optimizations']
    }
  },
  {
    id: 'job-2',
    source: 'LinkedIn',
    sourceUrl: 'https://linkedin.com/jobs/view/1002',
    title: 'Staff Full Stack Engineer (AI Platform)',
    company: 'Stripe',
    companyLogo: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=120&auto=format&fit=crop&q=80',
    companyId: 'comp-2',
    location: 'Bengaluru, India',
    remoteType: 'Hybrid',
    employmentType: 'Full-time',
    experienceLevel: 'Lead',
    salaryMin: 4500000,
    salaryMax: 7000000,
    currency: '₹',
    salaryPeriod: 'year',
    description: 'Stripe is looking for a Staff Engineer to join the Financial AI Platform group. You will lead the development of enterprise dashboard experiences powered by autonomous AI agents.',
    responsibilities: [
      'Design end-to-end full stack architecture for high-throughput billing and AI dashboards.',
      'Lead technical direction for a team of 8 engineers.',
      'Build low-latency API pipelines connecting LLMs to financial ledgers.'
    ],
    requirements: [
      '7+ years software engineering experience in enterprise scale platforms.',
      'Expertise in Node.js/Go backend and React frontend.',
      'Solid foundations in database architecture (PostgreSQL, Redis).'
    ],
    niceToHave: ['Experience with OpenAI or Claude APIs in production.'],
    benefits: [
      'Comprehensive wellness cover',
      'Generous parental leave policy',
      'Learning & conference budget ($3,000/yr)'
    ],
    skills: ['Node.js', 'React', 'TypeScript', 'PostgreSQL', 'GraphQL', 'System Architecture'],
    postedAt: '2026-08-14T14:15:00Z',
    industry: 'Fintech',
    matchScore: 91,
    matchDetails: {
      skillsMatch: 90,
      experienceMatch: 88,
      locationMatch: 95,
      salaryMatch: 98,
      trajectoryMatch: 94,
      whyGoodFit: [
        'Strong Node.js and TypeScript background fits their stack.',
        'Salary offer is significantly higher than your target minimum.'
      ],
      potentialGaps: [
        'Requires 7+ years while profile specifies 6 years.',
        'Requires deeper backend/database scaling experience.'
      ],
      skillsToImprove: [
        'Distributed systems design',
        'Go microservices'
      ],
      applicationStrength: 'High',
      suggestedKeywords: ['Fintech Infrastructure', 'LLM Agent APIs', 'High Scalability', 'PostgreSQL Optimization'],
      suggestedInterviewTopics: ['Database sharding & concurrency', 'Distributed transaction patterns', 'Node.js event loop']
    }
  },
  {
    id: 'job-3',
    source: 'Greenhouse',
    sourceUrl: 'https://boards.greenhouse.io/vercel/jobs/5003',
    title: 'Lead Frontend Developer - Design Systems',
    company: 'Vercel',
    companyLogo: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=120&auto=format&fit=crop&q=80',
    companyId: 'comp-3',
    location: 'Remote',
    remoteType: 'Remote',
    employmentType: 'Full-time',
    experienceLevel: 'Lead',
    salaryMin: 4000000,
    salaryMax: 6200000,
    currency: '₹',
    salaryPeriod: 'year',
    description: 'Vercel is looking for a Lead Developer to manage Geist UI system across Next.js and Vercel Dashboard products.',
    responsibilities: [
      'Maintain component architecture for Geist UI library.',
      'Ensure zero-runtime CSS efficiency and high accessibility scores.',
      'Collaborate with open source contributors and core Next.js team.'
    ],
    requirements: [
      '6+ years in frontend engineering with focus on UI component engineering.',
      'Demonstrated expertise in Next.js, Tailwind CSS, and Radix UI.',
      'Strong understanding of web accessibility standards (WCAG AAA).'
    ],
    niceToHave: ['Open source contributions to Next.js or React.'],
    benefits: ['100% remote global team', 'Unlimited PTO', 'Home office budget'],
    skills: ['React', 'Next.js', 'Tailwind CSS', 'TypeScript', 'Accessibility', 'Design Systems'],
    postedAt: '2026-08-15T06:00:00Z',
    industry: 'Cloud & Developer Tools',
    matchScore: 95,
    matchDetails: {
      skillsMatch: 100,
      experienceMatch: 95,
      locationMatch: 100,
      salaryMatch: 94,
      trajectoryMatch: 96,
      whyGoodFit: [
        'Next.js and Tailwind CSS are your primary core strengths.',
        '100% remote align perfectly with your preference.'
      ],
      potentialGaps: ['Formal WCAG AAA certification.'],
      skillsToImprove: ['Advanced WAI-ARIA pattern implementations'],
      applicationStrength: 'Very High',
      suggestedKeywords: ['Geist UI', 'Next.js App Router', 'Tailwind CSS v4', 'Open Source'],
      suggestedInterviewTopics: ['Component API design', 'Tree-shaking CSS bundles', 'Accessibility testing in CI/CD']
    }
  },
  {
    id: 'job-4',
    source: 'LinkedIn',
    sourceUrl: 'https://linkedin.com/jobs/view/1004',
    title: 'Senior Product Manager - AI Copilot',
    company: 'Notion',
    companyLogo: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=120&auto=format&fit=crop&q=80',
    companyId: 'comp-5',
    location: 'Bengaluru, India',
    remoteType: 'Hybrid',
    employmentType: 'Full-time',
    experienceLevel: 'Senior',
    salaryMin: 3500000,
    salaryMax: 5500000,
    currency: '₹',
    salaryPeriod: 'year',
    description: 'Notion is hiring a Senior PM to define the next generation of Notion AI writing and workflow automation tools.',
    responsibilities: [
      'Lead product roadmap for Notion AI assistant features.',
      'Run quantitative experiments and user interviews with 30M+ users.',
      'Partner with AI engineering to test new foundation models.'
    ],
    requirements: [
      '4+ years Product Management experience at high-growth SaaS companies.',
      'Track record launching user-facing AI features.',
      'Strong analytical mindset and UX intuition.'
    ],
    niceToHave: ['Technical degree or engineering background.'],
    benefits: ['Equity package', 'Notion Pro subscription for life', 'Health coverage'],
    skills: ['Product Strategy', 'AI/ML UX', 'User Research', 'Data Analytics', 'Agile Roadmaps'],
    postedAt: '2026-08-13T10:00:00Z',
    industry: 'Productivity & AI',
    matchScore: 78,
    matchDetails: {
      skillsMatch: 72,
      experienceMatch: 80,
      locationMatch: 90,
      salaryMatch: 85,
      trajectoryMatch: 75,
      whyGoodFit: [
        'Engineering background gives you strong technical PM credibility.',
        'High interest in AI tools.'
      ],
      potentialGaps: [
        'Profile is currently tailored toward Engineering rather than Product Management.'
      ],
      skillsToImprove: [
        'A/B Testing Frameworks',
        'Product Analytics (Mixpanel/Amplitude)'
      ],
      applicationStrength: 'Moderate',
      suggestedKeywords: ['Product Vision', 'AI Workflows', 'User Retention', 'A/B Testing'],
      suggestedInterviewTopics: ['Prioritization frameworks', 'Designing non-deterministic AI UI']
    }
  },
  {
    id: 'job-5',
    source: 'Indeed',
    sourceUrl: 'https://indeed.com/viewjob?jk=88231',
    title: 'Senior UI/UX Engineer',
    company: 'OpenAI',
    companyLogo: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=120&auto=format&fit=crop&q=80',
    companyId: 'comp-4',
    location: 'Remote / San Francisco',
    remoteType: 'Remote',
    employmentType: 'Full-time',
    experienceLevel: 'Senior',
    salaryMin: 5000000,
    salaryMax: 8000000,
    currency: '₹',
    salaryPeriod: 'year',
    description: 'Join OpenAI to craft world-class web interfaces for ChatGPT, Developer APIs, and multimodal canvas models.',
    responsibilities: [
      'Build responsive web interfaces for ChatGPT web & desktop client.',
      'Invent novel interaction models for AI multimodal prompt engineering.',
      'Ensure extreme responsiveness and zero lag during streaming token responses.'
    ],
    requirements: [
      '5+ years frontend development experience.',
      'Proficiency in React, WebSockets, Web Worker threads, and WebGL.',
      'Passion for pushing web interaction boundaries.'
    ],
    niceToHave: ['Background in generative media UI (audio, video, 3D).'],
    benefits: ['Top Tier Silicon Valley compensation', 'Relocation support', 'Generous equity'],
    skills: ['React', 'TypeScript', 'WebSockets', 'UI Animations', 'Tailwind CSS', 'Next.js'],
    postedAt: '2026-08-15T02:00:00Z',
    industry: 'Artificial Intelligence',
    matchScore: 97,
    matchDetails: {
      skillsMatch: 98,
      experienceMatch: 96,
      locationMatch: 100,
      salaryMatch: 99,
      trajectoryMatch: 97,
      whyGoodFit: [
        'React, TypeScript, Next.js match 100%.',
        'Top tier compensation matching your senior goals.',
        'High fit for modern AI-driven product experience.'
      ],
      potentialGaps: ['Web Worker stream parsing details.'],
      skillsToImprove: ['Streaming token UI handling'],
      applicationStrength: 'Very High',
      suggestedKeywords: ['ChatGPT UI', 'Streaming WebSockets', 'React Fiber', 'Multimodal Interfaces'],
      suggestedInterviewTopics: ['Handling high-frequency streaming UI updates', 'Managing SSE event streams']
    }
  },
  {
    id: 'job-6',
    source: 'Lever',
    sourceUrl: 'https://jobs.lever.co/google/7781',
    title: 'Senior Software Engineer - Web Infrastructure',
    company: 'Google',
    companyLogo: 'https://images.unsplash.com/photo-1573804633927-bfcbcd909acd?w=120&auto=format&fit=crop&q=80',
    companyId: 'comp-6',
    location: 'Bengaluru, India',
    remoteType: 'On-site',
    employmentType: 'Full-time',
    experienceLevel: 'Senior',
    salaryMin: 3800000,
    salaryMax: 5800000,
    currency: '₹',
    salaryPeriod: 'year',
    description: 'Google Web Ecosystem team is hiring a Senior Software Engineer to advance web standards, Chrome performance, and modern framework toolkits.',
    responsibilities: [
      'Develop core rendering and web infrastructure tools used across Google Workspace.',
      'Collaborate with W3C standards committees.',
      'Optimize web bundling and JavaScript runtime performance.'
    ],
    requirements: [
      '5+ years C++ or modern JavaScript/TypeScript engineering.',
      'Deep knowledge of browser internals and rendering engines.',
      'Degree in CS or equivalent field.'
    ],
    niceToHave: ['Contributions to V8 engine or Chromium open source.'],
    benefits: ['Onsite gourmet meals & micro-kitchens', 'Comprehensive health coverage', 'Stock grants (GSUs)'],
    skills: ['TypeScript', 'JavaScript', 'System Architecture', 'Performance', 'C++'],
    postedAt: '2026-08-12T16:00:00Z',
    industry: 'Tech & Cloud',
    matchScore: 89,
    matchDetails: {
      skillsMatch: 86,
      experienceMatch: 90,
      locationMatch: 92,
      salaryMatch: 90,
      trajectoryMatch: 89,
      whyGoodFit: [
        'Bengaluru location fits your base.',
        'Strong JavaScript & TypeScript mastery.'
      ],
      potentialGaps: ['C++ browser engine expertise.'],
      skillsToImprove: ['C++ data structures', 'V8 memory management'],
      applicationStrength: 'High',
      suggestedKeywords: ['Chromium', 'V8 Optimization', 'Web Platform Standards', 'JavaScript Engine'],
      suggestedInterviewTopics: ['Browser event loop internals', 'Garbage collection in V8', 'DOM layout tree lifecycle']
    }
  }
];

export const INITIAL_APPLICATIONS: Application[] = [
  {
    id: 'app-1',
    jobId: 'job-1',
    jobTitle: 'Senior Frontend Engineer',
    company: 'Linear',
    companyLogo: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=120&auto=format&fit=crop&q=80',
    location: 'Bengaluru, India (Remote)',
    appliedDate: '2026-08-14',
    status: 'Interview',
    nextAction: 'Technical System Design Interview with Staff Engineer',
    interviewDate: '2026-08-18T14:00:00Z',
    notes: 'Recruiter call went great. Emphasized React performance and custom state synchronization.',
    contactName: 'Sarah Jenkins',
    contactEmail: 'sarah.j@linear.app',
    source: 'LinkedIn',
    salary: '₹35L - ₹50L/yr',
  },
  {
    id: 'app-2',
    jobId: 'job-3',
    jobTitle: 'Lead Frontend Developer - Design Systems',
    company: 'Vercel',
    companyLogo: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=120&auto=format&fit=crop&q=80',
    location: 'Remote',
    appliedDate: '2026-08-10',
    status: 'Applied',
    nextAction: 'Awaiting Recruiter Screening Response',
    notes: 'Submitted customized resume with Next.js open-source contribution highlights.',
    contactName: 'Michael Chen',
    contactEmail: 'm.chen@vercel.com',
    source: 'Greenhouse',
    salary: '₹40L - ₹62L/yr',
  },
  {
    id: 'app-3',
    jobId: 'job-5',
    jobTitle: 'Senior UI/UX Engineer',
    company: 'OpenAI',
    companyLogo: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=120&auto=format&fit=crop&q=80',
    location: 'Remote',
    appliedDate: '2026-08-15',
    status: 'Offer',
    nextAction: 'Review offer letter & equity vesting terms',
    interviewDate: '2026-08-20T10:00:00Z',
    notes: 'Received offer of ₹65L total package + remote perks! Decision needed by end of week.',
    contactName: 'Elena Rostova',
    contactEmail: 'elena@openai.com',
    source: 'Indeed',
    salary: '₹50L - ₹80L/yr',
  },
  {
    id: 'app-4',
    jobId: 'job-2',
    jobTitle: 'Staff Full Stack Engineer (AI Platform)',
    company: 'Stripe',
    companyLogo: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=120&auto=format&fit=crop&q=80',
    location: 'Bengaluru, India',
    appliedDate: '2026-08-01',
    status: 'Interested',
    nextAction: 'Tailor resume for Staff level requirements',
    notes: 'Saved role to evaluate fit for leadership skills.',
    source: 'LinkedIn',
    salary: '₹45L - ₹70L/yr',
  }
];

export const INITIAL_ALERTS: JobAlert[] = [
  {
    id: 'alert-1',
    keywords: 'Senior Frontend Engineer',
    location: 'Remote or Bengaluru',
    salaryMin: 3000000,
    frequency: 'Daily',
    emailNotifications: true,
    inAppNotifications: true,
    createdAt: '2026-08-01',
  },
  {
    id: 'alert-2',
    keywords: 'React / Next.js Architect',
    location: 'Remote',
    salaryMin: 4000000,
    frequency: 'Instant',
    emailNotifications: true,
    inAppNotifications: true,
    createdAt: '2026-08-05',
  }
];
