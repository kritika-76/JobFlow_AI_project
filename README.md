# 🚀 JobFlow AI

> **An AI-powered job discovery and career management platform built for modern job seekers.**

JobFlow AI is a premium, modern job discovery platform designed to make the entire job-search journey smarter, faster, and more organized.

Instead of simply searching for jobs, JobFlow AI helps users **discover relevant opportunities, understand their compatibility, manage applications, analyze resumes, and make better career decisions** — all from one place.

---

## ✨ Features

### 🔎 Smart Job Discovery

* Search jobs by title, skills, company, and location
* Advanced filters for:

  * Location
  * Experience
  * Salary
  * Job type
  * Work mode
  * Skills
* AI-powered job match scores
* Personalized job recommendations

### 🤖 AI Career Copilot

A floating AI assistant designed to help users throughout their job search.

It can provide:

* Job-fit explanations
* Skill-gap insights
* Career suggestions
* Resume improvement suggestions
* Interview preparation
* Job application guidance

### 📄 AI Resume Analysis

Upload your resume and build your career profile.

Planned capabilities:

* Resume parsing
* Skills extraction
* Experience analysis
* Profile generation
* Job matching
* Skill-gap identification

### 📊 Application Tracker

Manage the complete application journey using a Kanban-style board:

**Saved → Applied → Interview → Offer**

Users can:

* Drag and drop applications
* Track application status
* Add notes
* Monitor next actions
* Manage interview stages

### 💼 Job Details & AI Insights

Every job has a dedicated details page containing:

* Job description
* Company information
* Salary information
* Required skills
* Experience requirements
* Match percentage
* Strengths
* Potential skill gaps
* AI-generated insights

### ⚖️ Compare Jobs

Compare multiple job opportunities side-by-side based on:

* Salary
* Location
* Experience
* Skills
* Match score
* Job type
* Company information

### 🏢 Company Explorer

Explore companies and understand opportunities before applying.

### 🔔 Job Alerts

Configure personalized alerts based on:

* Job role
* Skills
* Location
* Salary
* Experience
* Frequency

---

## 🎨 Design Philosophy

JobFlow AI combines the productivity-focused experience of modern tools with the professional feel of leading career platforms.

The UI is inspired by products such as:

* LinkedIn
* Linear
* Notion
* Modern AI assistants

### Design goals

* Premium and minimal interface
* Responsive design
* Dark & light modes
* Smooth micro-interactions
* Clear information hierarchy
* Accessible components
* Fast user experience
* Mobile-friendly layouts

---

## 🛠️ Tech Stack

### Frontend

* **Next.js**
* **React**
* **TypeScript**
* **Tailwind CSS**
* **shadcn/ui**
* **Radix UI**
* **Lucide React**

### Animations

* **Framer Motion**

### Database

* **Prisma ORM**
* **SQLite** for local development
* PostgreSQL-ready architecture

### Application Features

* **@dnd-kit/core** — Kanban drag & drop
* **next-themes** — Dark/light mode

---

## 🏗️ Architecture

```text
JobFlow AI
│
├── Landing Page
│
├── Authentication
│
├── Dashboard
│
├── Job Discovery
│   ├── Search
│   ├── Filters
│   ├── Recommendations
│   └── Job Details
│
├── AI Career Assistant
│
├── Resume & Profile
│
├── Application Tracker
│   ├── Saved
│   ├── Applied
│   ├── Interview
│   └── Offer
│
├── Job Comparison
│
├── Company Explorer
│
└── Job Alerts
```

---

## 📂 Project Structure

```text
JobFlow_AI/
│
├── app/
│   ├── dashboard/
│   ├── jobs/
│   ├── companies/
│   ├── applications/
│   ├── profile/
│   ├── resume/
│   └── api/
│
├── components/
│   ├── ui/
│   ├── jobs/
│   ├── dashboard/
│   ├── applications/
│   ├── ai/
│   └── shared/
│
├── lib/
│   ├── prisma.ts
│   ├── utils.ts
│   └── mock-data.ts
│
├── prisma/
│   ├── schema.prisma
│   └── seed.ts
│
├── public/
│
├── styles/
│
├── .env.example
├── package.json
└── README.md
```

---

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/YOUR-USERNAME/JobFlow_AI.git
```

### 2. Navigate to the project

```bash
cd JobFlow_AI
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file:

```env
DATABASE_URL="file:./dev.db"
```

### 5. Initialize Prisma

```bash
npx prisma generate
```

```bash
npx prisma migrate dev
```

### 6. Seed the database

```bash
npx prisma db seed
```

### 7. Start the development server

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

---

## 🧪 Verification

Before submitting changes, run:

```bash
npm run build
```

The application should build successfully without TypeScript or ESLint errors.

Also verify:

* ✅ Responsive layouts
* ✅ Dark/light mode
* ✅ Job search
* ✅ Filters
* ✅ Job details
* ✅ Kanban drag & drop
* ✅ Resume upload UI
* ✅ AI Copilot
* ✅ Application tracking
* ✅ Navigation
* ✅ Mobile layouts

---

## 🗺️ Roadmap

### Phase 1 — Foundation

* [x] Next.js setup
* [x] TypeScript
* [x] Tailwind CSS
* [x] shadcn/ui
* [x] Prisma
* [x] Database schema
* [ ] Authentication

### Phase 2 — Job Discovery

* [ ] Job search
* [ ] Advanced filters
* [ ] Job recommendations
* [ ] Job details
* [ ] AI match scoring

### Phase 3 — Application Management

* [ ] Application tracker
* [ ] Kanban board
* [ ] Saved jobs
* [ ] Job comparison
* [ ] Application reminders

### Phase 4 — AI Career Assistant

* [ ] Resume parsing
* [ ] AI job matching
* [ ] Skill-gap analysis
* [ ] AI Copilot
* [ ] Interview preparation

### Phase 5 — Real Job Data

* [ ] Job APIs
* [ ] Company data
* [ ] Real-time job discovery
* [ ] Personalized job alerts

### Phase 6 — Production

* [ ] PostgreSQL
* [ ] Authentication
* [ ] Security improvements
* [ ] Performance optimization
* [ ] Automated testing
* [ ] Production deployment

---

## 🔮 Future Vision

JobFlow AI is designed to evolve from a job-search application into a complete **AI career operating system**.

Future versions could help users:

> **Discover → Analyze → Apply → Prepare → Interview → Get Hired**

Potential future features include:

* AI-generated tailored resumes
* AI cover letters
* Interview simulator
* Salary insights
* Career path recommendations
* Skill learning recommendations
* Automated application assistance
* Personalized career dashboard
* Job market analytics

---

## 🎯 Project Goal

The ultimate goal of JobFlow AI is simple:

> **Make finding the right job easier, smarter, and more personalized.**

Instead of forcing users to manually search hundreds of job listings, JobFlow AI aims to understand the user's **skills, experience, preferences, and career goals** and help surface opportunities that actually fit.

---

## 🤝 Contributing

Contributions are welcome!

1. Fork the repository
2. Create a feature branch

```bash
git checkout -b feature/your-feature
```

3. Commit your changes

```bash
git commit -m "feat: add your feature"
```

4. Push your branch

```bash
git push origin feature/your-feature
```

5. Open a Pull Request

---

## 📜 License

This project is currently developed for educational, experimental, and portfolio purposes.

---

## ⭐ Support

If you find JobFlow AI interesting, consider giving the repository a ⭐ on GitHub.

---

### Built with ❤️ using Next.js, TypeScript, Tailwind CSS, Prisma, and AI.
