import type { Certification, Experience, Project, Service, SkillGroup } from '../types';

const REPO_URL = 'https://github.com/virkkomal1515-ctrl/Komal-developer-portfolio';

export const PERSONAL_INFO = {
  name: 'Komal Preet Kaur',
  firstName: 'Komal',
  title: 'Software Engineer — React & Frontend',
  experienceYears: '3 years',
  location: 'Karnal, India',
  timezone: 'IST (UTC+5:30)',
  email: 'virk.komal1515@gmail.com',
  phone: '+91-9518124400',
  githubUrl: 'https://github.com/virkkomal1515-ctrl',
  // Paste the full profile URL, e.g. 'https://www.linkedin.com/in/your-name/'.
  // LinkedIn links stay hidden until this is a real profile URL, so visitors never land on a dead link.
  linkedinUrl: '',
  whatsappUrl:
    'https://wa.me/919518124400?text=Hi%20Komal%2C%20I%27d%20like%20to%20talk%20about%20a%20project.',
  resumeUrl: '/Komalpreet-Kaur-Resume.pdf',
  repoUrl: REPO_URL,
  summary:
    'Software engineer with 3 years at Emerson, shipping enterprise Progressive Web App modules in React and TypeScript for 20K+ users — with 60% faster load times and unit test coverage raised to 80%.',
  availability: 'Open to full-time roles & freelance projects',
};

/** True once `linkedinUrl` points at an actual profile (linkedin.com/in/...). */
export const HAS_LINKEDIN = /^https:\/\/(www\.)?linkedin\.com\/in\/[^/?#]+/.test(PERSONAL_INFO.linkedinUrl);

export const STATS = [
  { value: 3, suffix: '', label: 'Years building enterprise UI' },
  { value: 20, suffix: 'K+', label: 'Users on apps I shipped' },
  { value: 60, suffix: '%', label: 'Faster load performance' },
  { value: 80, suffix: '%', label: 'Unit test coverage reached' },
];

export const EXPERIENCES: Experience[] = [
  {
    role: 'Freelance React Developer',
    company: 'Confidential client',
    period: 'Nov 2026 — Present',
    type: 'Freelance · Remote',
    summary: 'React.js interface for a role-based web application. Product details are confidential.',
    bullets: ['Building the React.js interface of a web application with user registration and role-based login for multiple user roles.'],
    technologies: ['React.js'],
  },
  {
    role: 'Software Engineer L1',
    company: 'Emerson',
    period: 'Feb 2023 — Dec 2025',
    type: 'Full-time',
    summary:
      'Frontend engineer on enterprise Progressive Web Applications in a SAFe Agile, microservices-based product organisation.',
    bullets: [
      'Built and shipped responsive React.js + Material UI modules for enterprise PWAs used by 20K+ users.',
      'Improved load performance by 60% by optimising frontend modules, rendering and asset delivery.',
      'Raised unit test coverage to 80% by introducing Test-Driven Development with Jest and React Testing Library.',
      'Resolved 30+ critical UI defects, improving application stability and user experience.',
      'Integrated REST APIs across a microservices architecture, keeping data flows and UI states consistent.',
      'Took part in SAFe ceremonies — PI and sprint planning, stand-ups and peer code reviews; kept code quality high with SonarQube.',
    ],
    technologies: ['React.js', 'JavaScript', 'TypeScript', 'Material UI', 'Redux', 'PWA', 'REST APIs', 'Jest', 'RTL', 'SonarQube'],
  },
  {
    role: 'Associate Engineer (Intern)',
    company: 'Emerson',
    period: '120 days',
    type: 'Internship',
    summary: 'Joined the frontend team ahead of a full-time offer.',
    bullets: [
      'Developed reusable React components and improved UI responsiveness across multiple modules.',
      'Implemented features and frontend performance improvements alongside senior engineers.',
      'Worked within enterprise workflows: CI/CD pipelines, code review and microservices.',
    ],
    technologies: ['React.js', 'JavaScript', 'CSS3', 'Git', 'CI/CD'],
  },
];

export const EDUCATION = {
  degree: 'B.Tech, Computer Science & Engineering',
  school: 'Panipat Institute of Engineering and Technology, Panipat',
  year: '2023',
};

export const CERTIFICATIONS: Certification[] = [
  { title: 'AI for Developers with GitHub Copilot, Cursor AI & ChatGPT', issuer: 'Online certification' },
  { title: 'React, Node.js, Express & MongoDB — The MERN Fullstack Guide', issuer: 'Online certification' },
  { title: 'Python Developer', issuer: 'Certification' },
];

export const PROJECTS: Project[] = [
  {
    id: 'flowforge',
    demoId: 'flowforge',
    index: '01',
    title: 'FlowForge',
    tagline: 'Visual workflow automation builder',
    description:
      'A full-stack Next.js app for designing automations on a drag-and-drop canvas: wire triggers, actions, conditions and notifications together, validate the graph, publish a version and simulate a run step by step. The live demo runs the app’s real validation and execution code in your browser.',
    problem:
      'Business teams want to automate approvals and hand-offs without writing code — but a broken workflow must be caught before it ever runs.',
    built: [
      'Node canvas on React Flow with typed node configuration forms (React Hook Form + Zod)',
      'Graph validation flags missing triggers, unreachable nodes, cycles and broken condition branches on the canvas',
      'Supabase / PostgreSQL persistence behind Route Handlers, with autosave, undo / redo and 409 revision-conflict handling',
      'Publish + execution preview that walks the graph, evaluates conditions and writes a step-by-step run log',
      'Vitest unit tests and Playwright end-to-end + accessibility tests in CI',
    ],
    techStack: ['Next.js 16', 'React 19', 'TypeScript', 'React Flow', 'TanStack Query', 'Zod', 'Supabase', 'Tailwind CSS', 'Playwright'],
    features: ['Full-stack', 'Graph validation', 'Live demo'],
    identity: 'Clean SaaS builder · slate canvas · colour-coded node types',
    swatches: ['#0f172a', '#4f46e5', '#10b981'],
    domain: 'flowforge.app',
    githubUrl: 'https://github.com/virkkomal1515-ctrl/Flowforge',
  },
  {
    id: 'pulse',
    demoId: 'pulse',
    index: '02',
    title: 'Pulse',
    tagline: 'Real-time operations dashboard',
    description:
      'A live monitoring dashboard for a fleet of industrial sites: streaming KPIs, a throughput chart with a hover crosshair, site health and a filterable, sortable alerts table.',
    problem:
      'Operations teams need to spot a failing site in seconds — not dig through five screens of raw numbers.',
    built: [
      'Simulated live data stream with pause / resume and a 1-second tick',
      'Hand-built SVG area chart with crosshair tooltip and a data-table view',
      'Status always paired with an icon and label, never colour alone',
      'Alerts table with search, severity filter and column sorting',
    ],
    techStack: ['React 19', 'TypeScript', 'Material UI', 'SVG charts', 'Framer Motion'],
    features: ['Live data', 'Filters', 'Accessible charts'],
    identity: 'Dark control-room console · monospace type · signal-lime accents',
    swatches: ['#0a0e0c', '#c6f36b', '#ffb547'],
    domain: 'pulse.demo',
    githubUrl: 'https://github.com/virkkomal1515-ctrl/pulse-ops-dashboard',
  },
  {
    id: 'ledger',
    demoId: 'ledger',
    index: '03',
    title: 'Ledger',
    tagline: 'Spend & budget analytics',
    description:
      'A personal finance dashboard: add transactions, watch category budgets fill up, and see where the money goes in a donut and monthly bar chart.',
    problem:
      'Most budget apps show totals. People want to know “am I about to overspend on food this month?”.',
    built: [
      'Controlled form with validation that updates every chart instantly',
      'Budget meters that warn at 80% and flag overspend',
      'Donut + bar charts built from scratch in SVG, with keyboard-focusable marks',
      'Data persisted to localStorage so it survives a refresh',
    ],
    techStack: ['React 19', 'TypeScript', 'Material UI', 'useReducer', 'localStorage'],
    features: ['CRUD', 'Validation', 'Persistence'],
    identity: 'Calm consumer fintech · deep emerald & cream · serif money figures',
    swatches: ['#0f2a20', '#b8f0c9', '#f5f1e8'],
    domain: 'ledger.demo',
    githubUrl: 'https://github.com/virkkomal1515-ctrl/ledger-budget-dashboard',
  },
  {
    id: 'flow',
    demoId: 'flow',
    index: '04',
    title: 'Flow',
    tagline: 'Sprint board for Agile teams',
    description:
      'A drag-and-drop Kanban board modelled on the SAFe sprint workflow I used daily: story points, WIP limits, assignees and a live burndown.',
    problem:
      'Sprint boards get noisy. Teams need WIP limits and progress they can read at a glance.',
    built: [
      'Drag & drop between columns plus keyboard “move” buttons for accessibility',
      'WIP limits that visibly warn when a column is overloaded',
      'Live sprint progress and story-point burndown',
      'Offline-first: state is saved locally, like a PWA',
    ],
    techStack: ['React 19', 'TypeScript', 'HTML5 Drag & Drop', 'Framer Motion', 'localStorage'],
    features: ['Drag & drop', 'Keyboard a11y', 'Offline-first'],
    identity: 'Bold neo-brutalist workspace · thick outlines · sticky-note colours',
    swatches: ['#ffd23f', '#ff5c8a', '#111111'],
    domain: 'flow.demo',
    githubUrl: 'https://github.com/virkkomal1515-ctrl/flow-sprint-board',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'frontend',
    category: 'Frontend',
    description: 'Interfaces that are responsive, accessible and easy to maintain.',
    skills: ['React.js', 'TypeScript', 'JavaScript (ES6+)', 'Redux', 'Material UI', 'HTML5', 'CSS3', 'Responsive design'],
  },
  {
    id: 'quality',
    category: 'Testing & quality',
    description: 'Shipping with confidence, not hope.',
    skills: ['Jest', 'React Testing Library', 'TDD', 'SonarQube', 'Code reviews', 'Accessibility'],
  },
  {
    id: 'platform',
    category: 'Performance & PWA',
    description: 'Fast first loads and apps that work on bad networks.',
    skills: ['Progressive Web Apps', 'Service Workers', 'Code splitting', 'Performance tuning', 'REST APIs', 'Microservices'],
  },
  {
    id: 'fullstack',
    category: 'Full stack & AI',
    description: 'Comfortable across the stack, and productive with AI tooling.',
    skills: ['Node.js', 'Express', 'MongoDB', 'Python', 'GitHub Copilot', 'Cursor AI'],
  },
  {
    id: 'tools',
    category: 'Tools & process',
    description: 'How the work gets done in a team.',
    skills: ['Git & GitHub', 'Postman', 'CI/CD', 'Agile (SAFe)', 'Vite'],
  },
];

export const MARQUEE = [
  'React.js', 'TypeScript', 'Material UI', 'Redux', 'Node.js', 'MongoDB', 'Jest', 'React Testing Library',
  'PWA', 'REST APIs', 'Python', 'SonarQube', 'Postman', 'GitHub Copilot',
];

export const SERVICES: Service[] = [
  {
    title: 'Dashboards & admin panels',
    description: 'Data-heavy screens that stay fast: charts, tables, filters, roles.',
    deliverables: ['React + TypeScript', 'Charts & tables', 'API integration'],
  },
  {
    title: 'Web apps & PWAs',
    description: 'Installable, offline-ready apps from a design or an idea.',
    deliverables: ['Responsive UI', 'Offline support', 'Auth & forms'],
  },
  {
    title: 'Performance & testing rescue',
    description: 'Slow or fragile React app? I profile it, speed it up and add tests.',
    deliverables: ['Audit report', 'Load-time fixes', 'Jest + RTL suite'],
  },
];

export const NAV_ITEMS = [
  { id: 'work', label: 'Work' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'services', label: 'Services' },
  { id: 'contact', label: 'Contact' },
];
