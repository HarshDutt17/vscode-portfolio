// Single source of truth for portfolio content (synced with public/resume.pdf).

export const profile = {
  name: 'Harsh Dutt',
  role: 'Software Engineer II',
  company: 'Arcesium',
  location: 'Gurugram, India',
  tagline:
    'I design and build distributed backend systems — event-driven pipelines, platform tooling and the infrastructure that keeps them reliable at scale.',
  email: 'harshdatt17@gmail.com',
  github: 'HarshDutt17',
  linkedin: 'harshdutt17',
  site: 'https://hx4sh-vs.vercel.app',
  resume: '/resume.pdf',
  available: true,
};

export const highlights = [
  { value: '5M+', label: 'securities ingested daily' },
  { value: '2,200+', label: 'workflows migrated, zero downtime' },
  { value: '-65%', label: 'P99 latency on critical financial reports' },
  { value: '<30m', label: 'MTTR across 150+ P0/P1 incidents' },
];

export const about = [
  "I'm a software engineer at Arcesium (a D.E. Shaw Group spin-off), building scalable, fault-tolerant distributed systems behind financial data platforms — credential management, market-data ingestion and job orchestration used across hundreds of production tenants.",
  'I care about systems that are boring in production: event-driven where it matters, observable by default, and migrated incrementally behind feature flags with a clear path back — never big-bang rewrites. Most of my work is Java and Spring Boot, with Kafka, PostgreSQL and Redis underneath, and Python wherever it is the faster tool.',
  "Some of my favourite work started as self-driven initiatives: AI agents that triage on-call tickets, AI-assisted code review in CI/CD, and internal monitoring tooling. I've reviewed 200+ merge requests, written 20+ technical design docs and mentored interns and junior engineers along the way.",
  'Outside of work I enjoy competitive programming — I hold a LeetCode Knight rating and once placed Global Rank 1 in a CodeChef Long Challenge.',
];

export const skills = [
  { group: 'Languages', items: ['Java', 'Python', 'C++', 'JavaScript', 'SQL'] },
  {
    group: 'Backend & Distributed',
    items: ['Spring Boot', 'Microservices', 'Event-Driven Architecture', 'Kafka', 'REST / gRPC'],
  },
  { group: 'Frontend', items: ['Vue.js', 'React'] },
  { group: 'Data & Caching', items: ['PostgreSQL', 'Redis', 'Hazelcast', 'Apache Iceberg', 'DuckDB', 'Elasticsearch'] },
  {
    group: 'Cloud & Infra',
    items: ['AWS', 'GCP', 'Kubernetes', 'Docker', 'Linux', 'CI/CD', 'Git'],
  },
  { group: 'AI & Automation', items: ['LLM Agents', 'MCP', 'AI Code Review'] },
];

// Wrap a metric in **double asterisks** to emphasise it in the UI.
export const experience = [
  {
    company: 'Arcesium',
    note: 'D.E. Shaw Group spin-off',
    location: 'Gurugram, India',
    roles: [
      {
        title: 'Software Engineer II',
        start: 'Jul 2026',
        end: 'Present',
        points: [
          'Designed a centralized vendor credential management platform, replacing ticket-driven secret operations with a versioned, per-pod Credsafe architecture with **KMS-backed envelope encryption**, STS-based access control, lazy caching and version rollback.',
          'Rolled it out to **13 credential groups** across **62 production namespaces** and **100+ vendor accounts** with zero fetch errors — projected to remove **65+ on-call hours** a year.',
          'Architected an event-driven market-data pipeline across **6+ vendor feeds** processing **5M+ daily securities**, timeseries and corporate actions on Kafka, PostgreSQL, S3, Iceberg and DuckDB — **sub-second** API acceptance, batch recovery under **5 min**, **30–50%** faster end-to-end runs and **80%** fewer data tickets.',
          'Mentored **2 junior engineers** and led technical design of cross-team platform initiatives from design to production.',
        ],
        stack: ['Java', 'Spring Boot', 'Kafka', 'Python', 'AWS KMS', 'Iceberg', 'DuckDB'],
      },
      {
        title: 'Software Engineer',
        start: 'Jul 2024',
        end: 'Jul 2026',
        points: [
          'Built a multi-tenant, **server-driven UI** job orchestration platform where clients schedule custom jobs from dynamic backend JSON schemas; migrated **2,200+ production workflows** with zero downtime, cut support tickets by **38%** and sped up migration by **40%** with custom validation tooling.',
          'Built an AI agent for incident triage using TF-IDF retrieval, Git history analysis and **MCP** integrations (GitLab, Confluence, Elasticsearch); adopted by **7 teams**, saving **15+ hours a week** per team and **70%+** of manual effort.',
          'Reduced **P99 latency by 65%** on critical financial reports through PostgreSQL query refactoring and indexing.',
          'Led RCAs for **150+ P0/P1 incidents** with MTTR under **30 minutes**, reducing recurring incidents by **35%** through better access patterns, caching and deploy safeguards.',
          'Migrated legacy feeds to Bloomberg Data License Plus with feature-flagged traffic shifting, instant rollback and **zero downtime**.',
        ],
        stack: ['Java', 'Spring Boot', 'React', 'TypeScript', 'PostgreSQL', 'Kubernetes', 'LLM Agents'],
      },
    ],
  },
  {
    company: 'STGI Technologies',
    location: 'Panchkula, India',
    roles: [
      {
        title: 'Software Engineer Intern',
        start: 'Jul 2023',
        end: 'Apr 2024',
        points: [
          'Engineered a document classification pipeline (YOLO + SVM) for a US SBA loan origination system, serving inference on **AWS SageMaker** and eliminating **1,250+ hours a year** of manual processing.',
        ],
        stack: ['Python', 'YOLO', 'AWS SageMaker'],
      },
    ],
  },
  {
    company: 'Arcesium',
    note: 'D.E. Shaw Group spin-off',
    location: 'Gurugram, India',
    roles: [
      {
        title: 'Software Engineer Intern',
        start: 'May 2023',
        end: 'Jul 2023',
        points: [
          'Built a look-aside caching layer on **Hazelcast** for a high-throughput rules engine, reducing API latency by **64%** (200ms → <90ms) at **160+ TPS**.',
          'Removed N+1 query amplification and added transactional batching in PostgreSQL, lowering peak CPU by **21%** without scaling out.',
        ],
        stack: ['Java', 'Hazelcast', 'PostgreSQL'],
      },
    ],
  },
  {
    company: 'STGI Technologies',
    location: 'Chandigarh, India',
    roles: [
      {
        title: 'Software Engineer Intern',
        start: 'Dec 2022',
        end: 'May 2023',
        points: [
          'Built full-stack applications with **Vue.js**, Vuetify and **FastAPI**, with unit tests across frontend and backend.',
          'Migrated a Node.js service from LoopBack 3 to **LoopBack 4**, adopting current framework practices without regressions.',
          'Developed custom **VS Code extensions** and snippets that streamlined internal developer workflows.',
        ],
        stack: ['Vue.js', 'FastAPI', 'Node.js', 'Amazon ECS'],
      },
    ],
  },
  {
    company: 'Foxmula',
    location: 'Remote',
    roles: [
      {
        title: 'Frontend Developer Intern',
        start: 'Jun 2022',
        end: 'Nov 2022',
        points: [
          'Migrated the Worksickle project from vanilla HTML/JS to **React**, integrating it with the backend and cutting bugs by **25%**.',
          'Built the Inversion project from scratch with Tailwind CSS and MUI.',
          'Fixed API request and payment-flow issues on the Foxmula website serving **1,000+ users**.',
        ],
        stack: ['React', 'Tailwind CSS', 'MUI', 'JavaScript'],
      },
    ],
  },
];

// { name, issuer, date, url } — the section renders only when non-empty.
const credly = (id) => `https://www.credly.com/badges/${id}`;
export const certifications = [
  { name: 'Build Infrastructure with Terraform on Google Cloud', issuer: 'Google Cloud', date: 'May 2025', url: credly('d698315c-6bc4-4044-9b19-48d5cd8a1c37') },
  { name: 'Deploy Kubernetes Applications on Google Cloud', issuer: 'Google Cloud', date: 'May 2025', url: credly('9f674479-5303-4538-99ab-0f4e5abb8b9e') },
  { name: 'Get Started with Pub/Sub', issuer: 'Google Cloud', date: 'May 2025', url: credly('160ee32d-15f6-421a-a857-ef8955773d32') },
  { name: 'Monitoring in Google Cloud', issuer: 'Google Cloud', date: 'May 2025', url: credly('a0794a9d-546f-40fd-97c9-8ee1d02db26d') },
  { name: 'Use APIs to Work with Cloud Storage', issuer: 'Google Cloud', date: 'May 2025', url: credly('b8a902d5-5262-4abb-9464-5832b2c423bc') },
  { name: 'Build LookML Objects in Looker', issuer: 'Google Cloud', date: 'May 2025', url: credly('3782dd8d-deb4-4e9b-bcf5-08a80bc4f973') },
  { name: 'Analyze Sentiment with Natural Language API', issuer: 'Google Cloud', date: 'May 2025', url: credly('fa53cd66-6510-484c-b99f-8c97805d6772') },
  { name: 'Cloud Speech API: 3 Ways', issuer: 'Google Cloud', date: 'May 2025', url: credly('6e87d8cd-41cf-4e78-be52-9de9085ac03e') },
  { name: 'Using the Google Cloud Speech API', issuer: 'Google Cloud', date: 'May 2025', url: credly('e3eeff27-d0ee-4403-9509-58c662f78ad5') },
  { name: 'Get Started with Google Workspace Tools', issuer: 'Google Cloud', date: 'May 2025', url: credly('2883d8de-5fbc-4952-ac3b-0c55eddd0d9e') },
];

export const achievements = [
  { title: 'LeetCode Knight', detail: 'Peak rating 1969' },
  { title: 'Global Rank 1', detail: 'CodeChef May Long Challenge, 20,000+ participants' },
  { title: '1st Place', detail: 'J.P. Morgan Chase Code for Good 2023' },
  { title: 'Winner', detail: 'Codeblooded 4.0 — 24-hour hackathon' },
  { title: 'Finalist', detail: 'Smart India Hackathon' },
];

export const education = {
  school: 'Punjab Engineering College',
  degree: 'B.Tech in Computer Science & Engineering',
  location: 'Chandigarh, India',
  grade: 'CGPA 8.79 / 10',
  end: 'May 2024',
};

export const socials = [
  { key: 'email', label: profile.email, href: `mailto:${profile.email}` },
  { key: 'github', label: profile.github, href: `https://github.com/${profile.github}` },
  { key: 'linkedin', label: profile.linkedin, href: `https://www.linkedin.com/in/${profile.linkedin}/` },
  { key: 'resume', label: 'resume.pdf', href: profile.resume },
];

// Navigation used by explorer, tabs, command palette and activity bar.
export const files = [
  { name: 'home.jsx', path: '/', icon: '/react_icon.svg', title: 'Home' },
  { name: 'about.md', path: '/about', icon: '/markdown_icon.svg', title: 'About' },
  { name: 'experience.js', path: '/experience', icon: '/js_icon.svg', title: 'Experience' },
  { name: 'github.json', path: '/github', icon: '/json_icon.svg', title: 'GitHub' },
  { name: 'contact.css', path: '/contact', icon: '/css_icon.svg', title: 'Contact' },
];

export const themes = [
  { id: 'ayu-dark', name: 'Ayu Dark', publisher: 'teabyii', swatch: ['#0b0e14', '#131721', '#e6b450', '#bfbdb6'] },
  { id: 'github-dark', name: 'GitHub Dark', publisher: 'GitHub', swatch: ['#0d1117', '#161b22', '#f78166', '#e6edf3'] },
  { id: 'dracula', name: 'Dracula', publisher: 'Dracula Theme', swatch: ['#21222c', '#282a36', '#bd93f9', '#f8f8f2'] },
  { id: 'nord', name: 'Nord', publisher: 'arcticicestudio', swatch: ['#2e3440', '#3b4252', '#88c0d0', '#eceff4'] },
  { id: 'night-owl', name: 'Night Owl', publisher: 'sarah.drasner', swatch: ['#011627', '#0b2942', '#7fdbca', '#d6deeb'] },
  { id: 'github-light', name: 'GitHub Light', publisher: 'GitHub', swatch: ['#ffffff', '#f6f8fa', '#0969da', '#1f2328'], light: true },
];

export const DEFAULT_THEME = 'ayu-dark';
