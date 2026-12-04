// ============================================
// PERSONAL INFORMATION
// ============================================
export const personalInfo = {
  name: "Vinayak Nandikole",
  monogram: "VN",
  title: "Full-Stack Engineer",
  roles: [
    "Full-Stack Engineer",
    "Web Development Manager",
    "AI-Assisted Builder",
    "Automation Engineer",
    "DevOps + MERN",
  ],
  tagline:
    "I lead web development at Teach For India and ship production platforms serving up to 50K applicants/year. Currently leading Project Saturn (which analyzes students' Reading Comprehension and Math assessment results through role-based dashboards) and going deep on AI-assisted development, agentic workflows (Claude Code, MCP), and automation.",
  github: "https://github.com/vinnu9112",
  linkedin: "https://www.linkedin.com/in/vinayak-nandikole",
  email: "vinayaknandikole2158@gmail.com",
  instagram: "https://www.instagram.com/vinayak.nandikole",
  twitter: "https://x.com/vinayak_9112",
};

// Hero quick-stats + impact band
export const stats = [
  { value: "4+", label: "Years shipping" },
  { value: "50K", label: "Applicants / yr served" },
  { value: "2,000+", label: "Commits" },
  { value: "6+", label: "Production platforms" },
];

export const metrics = [
  { value: "50K+", label: "Applicants served / year" },
  { value: "2,000+", label: "Commits as primary contributor" },
  { value: "90%", label: "Faster Salesforce deploys" },
  { value: "36%", label: "Fewer clicks (portal revamp)" },
  { value: "15%", label: "Lower production error rate" },
  { value: "7", label: "MCP servers built" },
];

// ============================================
// ABOUT SECTION
// ============================================
export const aboutData = {
  desktopHeading: "About",
  mobileHeading: "About",
  kicker: "who i am",
  paragraphs: [
    "I'm a Full-Stack Engineer and now Web Development Manager at Teach For India, leading the web team and mentoring interns. Over 4+ years I've been a primary contributor (2,000+ commits) across production portals, including the Fellowship platform that serves up to 50K applicants a year.",
    "My core stack is React, Node.js, Express and MongoDB, with deep work in Salesforce integration, Algolia search, video proctoring (TensorFlow.js), AssemblyAI transcription, and queue-driven pipelines on Bull + Redis.",
    "I'm currently lead developer of Project Saturn, which analyzes students' Reading Comprehension and Math assessment results through role-based dashboards, and I build with AI as a first-class tool: Claude Code agentic workflows (slash commands, subagents, MCP), CI/CD automation, and cloud/DevOps re-platforming. I like turning tangled enterprise workflows into clean, automated, reliable products.",
  ],
  competencies: [
    "AI-Assisted Development",
    "Agentic Workflows",
    "LLM Integration",
    "MCP",
    "Workflow Automation",
    "Full-Stack (MERN)",
    "REST APIs & Microservices",
    "CI/CD & DevEx",
    "System Design",
    "Enterprise Integration",
  ],
  cvFileName: "Vinayak_Nandikole.pdf",
};

// ============================================
// EXPERIENCE DATA
// ============================================
export const experienceData = {
  heading: "Experience",
  kicker: "where i've worked",
  subheading: "Shipping production software across web, data and AI tooling",
  experiences: [
    {
      company: "Teach For India",
      role: "Manager, Web Development",
      period: "Aug 2026 - Present",
      location: "Pune, India",
      highlights: [
        "Promoted to Manager, Web Development; lead the web team's roadmap and delivery, and mentor 2 engineering interns (one building an automated testing suite for the web apps, one shipping features across web projects)",
        "Lead developer of Project Saturn (SAT), a role-based student-analytics platform (primary contributor, 390+ commits): built its 9-role RBAC + server-enforced data-scoping and the role-scoped analytics 'employee views' (Fellow/PM/PL/CD/National), and shipped the first-city (Gurugram) pilot with all modules complete and fewer than 10 production issues",
        "Own SAT's BullMQ analytics-snapshot and Salesforce sync workers and the marks-entry/publishing workflow; hardened analytics correctness with pure calculators pinned to a reference TDD test harness",
      ],
    },
    {
      company: "Teach For India",
      role: "Associate, Web Development",
      period: "Aug 2023 - Aug 2026",
      location: "Pune, India",
      highlights: [
        "Primary contributor (2,000+ commits) across three production portals - Fellowship (up to 50K applicants/year), Volunteer and Internship; led the Volunteer matching-2.0 revamp end-to-end",
        "Co-built an in-house test/assessment engine that retired a paid third-party vendor (AMCAT); Bull-queue scoring, automated test-regeneration approvals and idempotent abort/submit recovery",
        "Owned the bidirectional Salesforce-MongoDB integration (jsforce) across 8+ objects with reusable picklist value-mapping, atomic upserts and multi-provider OAuth via Passport.js",
        "Drove AI-assisted developer tooling / DevEx: Claude Code slash commands and subagents, MCP integrations (incl. Sentry MCP), and multiple technical BRDs; hardened reliability with Sentry (error rate down 15%)",
      ],
    },
    {
      company: "Hexaware Technologies",
      role: "Associate Software Engineer",
      period: "June 2022 - Apr 2023",
      location: "Pune, India",
      highlights: [
        "Migrated PL/SQL packages to SQL for the Oracle to Snowflake data warehouse transition, ensuring zero data loss across production schemas",
        "Worked in a cross-functional Git/GitHub workflow with code reviews, issue tracking and release cadences on a multi-engineer data modernization team",
      ],
    },
  ],
};

// ============================================
// SKILLS DATA
// ============================================
export const skillsData = {
  heading: "Toolbox",
  kicker: "what i build with",
  subheading: "Technologies I use day to day",
  skills: [
    { name: "Claude Code", iconKey: "claudecode" },
    { name: "React", iconKey: "react" },
    { name: "Redux", iconKey: "redux" },
    { name: "TypeScript", iconKey: "typescript" },
    { name: "JavaScript", iconKey: "javascript" },
    { name: "Node.js", iconKey: "nodejs" },
    { name: "Express", iconKey: "express" },
    { name: "MongoDB", iconKey: "mongodb" },
    { name: "Redis", iconKey: "redis" },
    { name: "SQL", iconKey: "sql" },
    { name: "Python", iconKey: "python" },
    { name: "Java", iconKey: "java" },
    { name: "C++", iconKey: "cpp" },
    { name: "AWS", iconKey: "aws" },
    { name: "Salesforce", iconKey: "salesforce" },
    { name: "Docker", iconKey: "docker" },
    { name: "Git", iconKey: "git" },
  ],
  focusAreas: [
    "Anthropic Claude API",
    "MCP (Model Context Protocol)",
    "Agentic Workflows / Subagents",
    "Prompt Engineering",
    "Workflow Automation",
    "AssemblyAI (speech-to-text)",
    "RBAC / Data Scoping",
    "REST APIs",
    "Microservices",
    "Bull / BullMQ Queues",
    "Algolia Search",
    "OAuth / SSO",
    "GitHub Actions CI/CD",
    "System Design",
  ],
};

// ============================================
// PROJECTS DATA
// ============================================
export const projectsData = {
  heading: "Selected Work",
  kicker: "things i've built",
  subheading: "Production platforms, AI automation and developer tooling",
  professionalProjects: [
    {
      title: "BAFL Platform: Cloud Re-Hosting & DevOps",
      company: "Freelance · Build Athletes for Life",
      category: "AI & Automation",
      tech: "Python • FastAPI • SQLAlchemy • PostgreSQL (Neon) • React • Netlify • Render • IaC",
      description:
        "DevOps / re-platforming consultant for a youth-sports non-profit. Consolidated two separate React and FastAPI repositories into a single monorepo with full git history preserved, diagnosed a production outage (free-tier Postgres inactivity pauses + serverless cold starts) and re-architected the hosting on Netlify + Render + Neon serverless Postgres with an infrastructure-as-code deploy blueprint, plus a database-aware /health/db readiness endpoint for uptime monitoring and DB keep-alive.",
      highlights: ["Monorepo + full history", "Re-architected hosting", "IaC + health checks"],
      link: "https://github.com/vinnu9112",
    },
    {
      title: "Salesforce Version Control & AI DevEx (CORE)",
      company: "Teach For India",
      category: "AI & Automation",
      tech: "GitHub Actions • Salesforce DX • sfdx-git-delta • Claude Code • MCP",
      description:
        "Git version control and CI/CD from scratch for a production Salesforce org used by a non-Git team: delta-only deploys, JWT auth, configurable Apex tests. Plus 10 Claude Code slash commands, a deploy-impact-reviewer subagent and a Salesforce DX MCP integration so non-Git users ship safely.",
      highlights: ["10 slash commands", "Delta CI/CD", "Deploy-risk subagent"],
      link: "https://github.com/vinnu9112",
    },
    {
      title: "Fellowship Application Portal",
      company: "Teach For India",
      category: "Full-Stack",
      tech: "React 18 • Node.js • MongoDB • Bull/Redis • TensorFlow.js • AssemblyAI • AWS S3",
      description:
        "A 3-app MERN monorepo (Express API, React 18 portal, React admin) serving up to 50K applicants/year. Cohort-scoped MongoDB collections, an in-house assessment engine, browser-based video proctoring with in-browser TensorFlow.js face verification, AssemblyAI transcription (accuracy, language switching, filler-word detection) and dynamic PDF generation.",
      highlights: ["50K applicants/yr", "In-house assessments", "Video proctoring"],
      link: "https://apply.teachforindia.org/",
    },
    {
      title: "Volunteer Management System",
      company: "Teach For India",
      category: "Full-Stack",
      tech: "React • Material UI • Algolia • Salesforce • Bull Queue",
      description:
        "Led the matching-2.0 revamp (3,500+ line rebuild): a React + Context action-first wizard, an Algolia search layer (filter-DSL adapter, query dedup, faceted counts) and a FormAssembly prefill generator. Cut clicks ~36%.",
      highlights: ["36% fewer clicks", "Algolia search", "matching-2.0"],
      link: "https://volunteer.teachforindia.org/",
    },
    {
      title: "Crossroads Integration Layer",
      company: "Teach For India",
      category: "AI & Automation",
      tech: "Node.js • Express • Google Directory API • OAuth2 • Algolia",
      description:
        "A Salesforce-driven Google Workspace Directory API microservice (OAuth2, parallel batching, idempotent conflict handling, RBAC) that auto-provisions fellows into Google Groups, plus a recordType-aware Salesforce-to-Algolia search sync.",
      highlights: ["Google Groups automation", "OAuth2 + RBAC", "recordType sync"],
      link: "https://github.com/vinnu9112",
    },
    {
      title: "Student Achievement Tracker (SAT)",
      company: "Teach For India",
      category: "Full-Stack",
      featured: true,
      tech: "TypeScript • Express • Prisma • PostgreSQL • BullMQ • React • Vite • MUI • Recharts • AWS ECS",
      description:
        "Lead developer (390+ commits) of a platform that analyzes students' Reading Comprehension (RC) and Math assessment marks and surfaces role-based performance dashboards to teaching staff, across 8 cities, 433 schools and 28,000+ students. Built a 9-role RBAC + server-enforced data-scoping layer and the role-scoped analytics 'employee views' (Fellow/PM/PL/CD/National), plus BullMQ snapshot + Salesforce sync workers and a marks-entry/publishing workflow. Shipped the first-city (Gurugram) pilot with all modules complete and fewer than 10 production issues.",
      highlights: ["Lead dev · 390+ commits", "Gurugram pilot shipped", "9-role RBAC + data scoping"],
      link: "https://saturn.teachforindia.org/",
    },
  ],
  personalProjects: [
    {
      title: "Text Utils",
      description:
        "Text analysis tool for word count, character count and cleaning up extra spaces.",
      link: "https://vinnu9112.github.io/text-utils/",
      image: "p1.png",
    },
    {
      title: "To Do List",
      description: "Task management React app for organizing incomplete tasks.",
      link: "https://vinnu9112.github.io/to-do-list/",
      image: "p2.png",
    },
    {
      title: "BMI Calculator",
      description:
        "Body Mass Index calculator relating measurements to health and fitness.",
      link: "https://vinnu9112.github.io/bmi-calculator/",
      image: "p3.png",
    },
  ],
};

// ============================================
// ACHIEVEMENTS DATA
// ============================================
export const achievementsData = {
  heading: "Achievements & Certifications",
  kicker: "proof of work",
  subheading: "Recognition and credentials",
  achievementsCategory: "Coding",
  certificationsCategory: "Certifications",
  achievements: [
    {
      iconKey: "hackerrank",
      title: "4 Star Coder",
      subtitle: "HackerRank C++",
      description: "4-star rating in C++ problem solving",
      link: "https://www.hackerrank.com/profile/vinayaknandikol1",
    },
    {
      iconKey: "gfg",
      title: "Rank 15",
      subtitle: "GeeksForGeeks",
      description: "Institutional rank with 130+ problems solved",
      link: "https://www.geeksforgeeks.org/profile/vinayaknandikole2158",
    },
    {
      iconKey: "leetcode",
      title: "150+ Solved",
      subtitle: "LeetCode",
      description: "Data structures, algorithms and system design",
      link: "https://leetcode.com/vinnnu/",
    },
  ],
  certifications: [
    {
      iconKey: "anthropic",
      name: "Claude 101",
      issuer: "Anthropic",
      link: "https://verify.skilljar.com/c/yg6mzekfwv5q",
    },
    {
      iconKey: "anthropic",
      name: "Claude Code 101",
      issuer: "Anthropic",
      link: "https://verify.skilljar.com/c/5o4gnsvq43d7",
    },
    {
      iconKey: "anthropic",
      name: "Claude Platform 101",
      issuer: "Anthropic",
      link: "https://verify.skilljar.com/c/z4wtdwk3an4a",
    },
    {
      iconKey: "awsCert",
      name: "AWS Academy Cloud Foundations",
      issuer: "Amazon Web Services",
      link: "https://www.credly.com/badges/d4fdaec9-c26c-4381-8706-92132d15a086/linked_in_profile",
    },
    {
      iconKey: "azure",
      name: "AZ-900: Azure Fundamentals",
      issuer: "Microsoft",
      link: "https://www.credly.com/badges/55674b14-9c97-4eb2-bee4-331f3869ba0f/linked_in_profile",
    },
  ],
};

// ============================================
// NAVBAR DATA
// ============================================
export const navItems = [
  { to: "main", label: "Home" },
  { to: "features", label: "About" },
  { to: "skills", label: "Toolbox" },
  { to: "experience", label: "Experience" },
  { to: "services", label: "Work" },
  { to: "achievements", label: "Awards" },
  { to: "subscribe", label: "Contact" },
];

// ============================================
// CONTACT DATA
// ============================================
export const contactData = {
  heading: "Let's build something",
  kicker: "get in touch",
  blurb:
    "Open to roles where AI, automation and software engineering meet. If that's you, let's talk.",
  socialLinks: [
    { name: "email", url: "mailto:vinayaknandikole2158@gmail.com", iconKey: "gmail" },
    { name: "instagram", url: "https://www.instagram.com/vinayak.nandikole", iconKey: "instagram" },
    { name: "twitter", url: "https://x.com/vinayak_9112", iconKey: "twitter" },
    { name: "phone", url: "tel:+918830231912", iconKey: "phone" },
  ],
};
