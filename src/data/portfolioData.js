export const PROFILE = {
  firstName: "Snehil",
  lastName: "Shaurya",
  fullName: "Snehil Shaurya",
  role: "Web & Software Developer",
  resumeHeadline: "Software Engineer & Full-Stack Web Developer",
  tagline:
    "Designing and engineering clean, resilient web applications with thoughtful architecture and quiet precision.",
  summary:
    "Web and software developer focused on building clean, resilient applications with modern JavaScript/TypeScript, well-structured CSS architecture, and reliable cloud backends. Enjoys turning ambiguous problems into fast, maintainable interfaces backed by strong computer science fundamentals.",
  email: "compsnehil@gmail.com",
  location: "India · Bangalore",
  github: {
    label: "github.com/Sshaurya-ss",
    url: "https://github.com/Sshaurya-ss",
  },
  linkedin: {
    label: "linkedin.com/in/snehil-shaurya-dev",
    url: "https://www.linkedin.com/in/snehil-shaurya-dev",
  },
  websiteLabel: "snehilshaurya.dev",
};

export const PROJECT_FILTERS = [
  { id: "all", label: "All" },
  { id: "fullstack", label: "Full-Stack" },
  { id: "systems", label: "Systems" },
  { id: "opensource", label: "Open Source" },
];

export const PROJECTS = [
  {
    id: "ledger",
    index: "01",
    year: "2026",
    category: "fullstack",
    categoryLabel: "Full-Stack",
    title: "Ledger — Expense Tracker",
    resumeTitle: "Ledger — Personal Monthly Expense Tracker",
    resumeStack: "HTML · CSS · JavaScript · Firebase",
    summary:
      "Zero-dependency personal finance tracker with monthly analytics, customizable categories, interactive filtering, offline-first storage, and real-time Firebase Cloud Firestore sync.",
    description:
      "A clean, zero-dependency monthly expense tracker engineered with vanilla HTML, CSS, and JavaScript. Designed to work seamlessly offline using localStorage while supporting optional real-time multi-device sync via Firebase Auth and Cloud Firestore.",
    highlights: [
      "Built instant month switching with grand totals, daily averages, top category breakdown, month-over-month deltas, and an interactive donut chart.",
      "Engineered customizable expense categories with safe rename, recolor, and reassignment flows when deleting categories in use.",
      "Implemented Google & Email/Password authentication backed by strict per-user Cloud Firestore security rules for real-time sync.",
      "Added CSV monthly export, full JSON backup/restore, multi-currency switching (INR, USD, EUR, GBP, JPY, CAD, AUD), inline editing, and Undo.",
    ],
    resumeBullets: [
      "Built a zero-dependency expense tracker with monthly breakdowns, interactive donut charts, inline editing, Undo, CSV export, and JSON backup/restore.",
      "Added optional Google & Email/Password authentication with real-time Cloud Firestore sync and hardened per-user security rules.",
    ],
    cardTags: ["JavaScript", "Firebase", "Firestore Rules"],
    tags: ["JavaScript", "HTML5 & CSS3", "Firebase Auth", "Cloud Firestore", "Security Rules"],
    liveUrl: "#",
    liveLabel: "Live Demo (Local App)",
    repoUrl: "https://github.com/Sshaurya-ss",
  },
  {
    id: "pulseboard",
    index: "02",
    year: "2026",
    category: "systems",
    categoryLabel: "Systems",
    title: "PulseBoard Telemetry",
    resumeTitle: "PulseBoard Telemetry Dashboard",
    resumeStack: "TypeScript · Node.js · WebSockets",
    summary:
      "Lightweight API latency and uptime monitor streaming real-time health waveforms over WebSockets with automated threshold alerts and minimal runtime overhead.",
    description:
      "A lightweight endpoint health and latency monitor inspired by analog oscilloscope instrumentation. Streams live response-time waveforms over WebSockets without heavy client-side charting dependencies.",
    highlights: [
      "Rendered crisp HiDPI canvas timelines updating smoothly at 60fps with minimal memory footprint.",
      "Designed configurable threshold alerting with structured JSON webhook notifications for outage incidents.",
      "Implemented sliding-window percentile aggregation (p50, p95, p99) for fast diagnostic visibility.",
    ],
    resumeBullets: [
      "Engineered a lightweight uptime and latency visualizer streaming real-time health graphs with threshold alerts and minimal overhead.",
    ],
    cardTags: ["TypeScript", "Node.js", "WebSockets"],
    tags: ["TypeScript", "Node.js", "WebSockets", "Canvas API"],
    liveUrl: "#",
    liveLabel: "Live Demo (Soon)",
    repoUrl: "https://github.com/Sshaurya-ss",
  },
  {
    id: "noteshelf",
    index: "03",
    year: "2025",
    category: "fullstack",
    categoryLabel: "Full-Stack",
    title: "NoteShelf Workspace",
    resumeTitle: "NoteShelf Markdown Workspace",
    resumeStack: "React · PostgreSQL · REST API",
    summary:
      "Keyboard-first markdown documentation workspace featuring instant fuzzy search, bi-directional backlinks, clean PDF exports, and versioned snapshots.",
    description:
      "A keyboard-first markdown knowledge base and technical notebook built for engineers who prefer distraction-free writing, instant search, and clean archival exports.",
    highlights: [
      "Built sub-20ms fuzzy search across titles, tags, and full markdown body content.",
      "Added bi-directional backlinks and versioned snapshot diffs for effortless documentation editing.",
      "Styled print-optimized @media print templates for clean PDF exports straight from the browser.",
    ],
    resumeBullets: [
      "Created a keyboard-first markdown knowledge base with instant fuzzy search, backlinks, and clean print/PDF export layouts.",
    ],
    cardTags: ["React", "PostgreSQL", "REST API"],
    tags: ["React", "PostgreSQL", "REST API", "Markdown"],
    liveUrl: "#",
    liveLabel: "Live Demo (Soon)",
    repoUrl: "https://github.com/Sshaurya-ss",
  },
  {
    id: "gridkit",
    index: "04",
    year: "2025",
    category: "opensource",
    categoryLabel: "Open Source",
    title: "GridKit Static Toolkit",
    resumeTitle: "GridKit Static Toolkit",
    resumeStack: "CSS Grid · Node CLI · MIT",
    summary:
      "Minimal developer CLI and CSS layout primitives for scaffolding accessible, high-Lighthouse editorial websites without heavy bundler configuration.",
    description:
      "A minimal CLI scaffold and collection of responsive CSS Grid primitives for shipping clean, editorial developer sites and documentation without bloated bundler pipelines.",
    highlights: [
      "Zero runtime dependencies and accessible semantic HTML templates out of the box.",
      "Opinionated typography scale, print stylesheet defaults, and WCAG-verified neutral contrast tokens.",
      "Published under the MIT license with concise documentation and copy-paste layout patterns.",
    ],
    resumeBullets: [
      "Published lightweight CSS Grid primitives and an accessible static site CLI with zero runtime dependencies.",
    ],
    cardTags: ["CSS Grid", "CLI", "MIT License"],
    tags: ["CSS Grid", "Node CLI", "Accessibility", "MIT License"],
    liveUrl: "#",
    liveLabel: "Documentation (Soon)",
    repoUrl: "https://github.com/Sshaurya-ss",
  },
];

export const EXPERIENCE = [
  {
    period: "2025 — Present",
    location: "Remote / India",
    role: "Software Developer (Full-Stack)",
    company: "Independent & Product Builds",
    bullets: [
      "Architected and shipped offline-capable web applications with real-time cloud synchronization and strict per-user Firestore security rules.",
      "Focused on accessible HTML semantics, zero-bloat CSS architectures, and sub-second page loads across desktop and mobile viewports.",
      "Maintained end-to-end ownership across UI design systems, API integration, automated verification, and deployment pipelines.",
    ],
    tags: ["JavaScript / TS", "React", "Firebase", "Git"],
  },
  {
    period: "2024 — 2025",
    location: "Bengaluru, India",
    role: "Software Engineering Intern",
    company: "Your Organization Name",
    bullets: [
      "Collaborated with senior engineers to build responsive frontend modules and reusable UI components for customer dashboards.",
      "Optimized client-side rendering and API payload handling, reducing average screen interaction latency by ~30%.",
      "Contributed clean pull requests, peer code reviews, and technical documentation for core feature releases.",
    ],
    tags: ["React", "Node.js", "REST APIs", "SQL"],
  },
  {
    period: "2023 — 2024",
    location: "Campus / Open Source",
    role: "Web Developer & Technical Lead",
    company: "Developer Society",
    bullets: [
      "Led web engineering for event portals and student utilities serving 500+ active campus users during annual technical fests.",
      "Mentored junior developers on clean Git workflows, responsive layout fundamentals, and debugging practices.",
    ],
    tags: ["Frontend", "Mentorship", "UI Engineering"],
  },
];

export const ACHIEVEMENTS = [
  {
    kind: "AWARD · 01",
    year: "2026",
    title: "Hackathon Finalist — Web Track",
    detail:
      "Built and demoed a working real-time financial ledger and analytics prototype within 36 hours, placing among the top finalists.",
    issuer: "National Student Hackathon (Placeholder)",
    resumeLine: "Hackathon Finalist — Web Track (2026, placeholder).",
  },
  {
    kind: "PROBLEM SOLVING · 02",
    year: "2025",
    title: "400+ Algorithmic Problems Solved",
    detail:
      "Consistent practice across data structures, dynamic programming, graphs, and time-space optimization challenges.",
    issuer: "LeetCode / Competitive Coding",
    resumeLine:
      "Solved 400+ algorithmic problems across data structures, graphs, and dynamic programming.",
  },
  {
    kind: "CERTIFICATION · 03",
    year: "2025",
    title: "Full-Stack Web Engineering",
    detail:
      "Completed intensive coursework covering modern JavaScript, responsive accessibility, relational databases, and cloud deployment.",
    issuer: "Verified Program (Placeholder)",
    resumeLine: null,
  },
  {
    kind: "OPEN SOURCE · 04",
    year: "2025",
    title: "Open-Source Contributor",
    detail:
      "Authored bug fixes, documentation improvements, and reusable UI utilities merged across community-maintained repositories.",
    issuer: "GitHub Community",
    resumeLine: "Open-source contributor across web tooling and UI utilities.",
  },
  {
    kind: "ACADEMIC · 05",
    year: "2024",
    title: "Dean’s Honor Roll Recognition",
    detail:
      "Awarded for sustained academic excellence in core computer science coursework including OS, DBMS, and Algorithms.",
    issuer: "University Department (Placeholder)",
    resumeLine: null,
  },
  {
    kind: "COMMUNITY · 06",
    year: "2024",
    title: "Technical Workshop Speaker",
    detail:
      "Delivered a hands-on session introducing clean CSS architecture, semantic HTML, and Git collaboration to 80+ peers.",
    issuer: "Campus Developer Club",
    resumeLine: "Delivered campus workshop on clean CSS architecture & Git (80+ attendees).",
  },
];

export const SKILLS = [
  {
    category: "Languages",
    items: "JavaScript (ES6+), TypeScript, Python, SQL, HTML5, CSS3, C++",
  },
  {
    category: "Frontend",
    items: "React, React Router, Responsive Layouts, CSS Grid/Flexbox, Canvas API, Accessibility (WCAG)",
  },
  {
    category: "Backend & Data",
    items: "Node.js, REST APIs, Firebase Auth, Cloud Firestore, Firestore Security Rules, PostgreSQL",
  },
  {
    category: "Developer Tools",
    items: "Git, GitHub, Vite, Linux CLI, Chrome DevTools, Performance Profiling",
  },
];

export const EDUCATION = [
  {
    degree: "B.Tech in Computer Science",
    period: "2022 — 2026",
    school: "Your University Name · India",
    coursework:
      "Core coursework: Data Structures & Algorithms, Operating Systems, DBMS, Computer Networks, Software Engineering.",
  },
];
