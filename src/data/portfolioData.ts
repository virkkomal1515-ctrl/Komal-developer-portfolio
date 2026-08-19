import type { Experience, Project, SkillGroup } from '../types';

export const PERSONAL_INFO = {
  name: 'Komal Preet Kaur',
  title: 'Frontend Developer',
  experienceYears: '3+ Years',
  location: 'Karnal, India',
  email: 'virk.komal1515@gmail.com',
  phone: '+91-9518124400',
  githubUrl: 'https://github.com/virk-komal1515',
  // Replace this with the personal LinkedIn profile URL when it is available.
  linkedinUrl: 'https://www.linkedin.com',
  whatsappUrl: 'https://wa.me/919518124400?text=Hello%20Komal%2C%20I%27d%20like%20to%20discuss%20a%20frontend%20opportunity.',
  summary:
    'Frontend engineer with 3+ years of experience designing scalable enterprise interfaces, shipping responsive PWAs, and improving product performance with a strong focus on architecture, accessibility, and maintainability.',
};

export const EXPERIENCES: Experience[] = [
  {
    role: 'Software Engineer L1',
    company: 'Emerson',
    period: 'Feb 2023 - Dec 2025',
    location: 'Enterprise Systems',
    description: [
      'Built and shipped responsive React UI modules for enterprise Progressive Web Applications serving 20K+ users across business-critical workflows.',
      'Optimized frontend performance and user experience, reducing average page load times by 60% while preserving a reliable, accessible experience across devices.',
      'Led Test-Driven Development with Jest and React Testing Library to increase reliability and maintain confidence in UI changes across release cycles.',
      'Resolved more than 30 UI defects and partner-reported issues, improving production stability and reducing friction in customer-facing journeys.',
      'Collaborated with product and backend teams to integrate REST API flows inside a microservices-backed ecosystem and maintain consistent UX patterns.',
    ],
    achievements: [
      { label: 'Users served', value: '20K+ users' },
      { label: 'Performance', value: '60% load performance boost' },
      { label: 'Quality', value: '80% test coverage' },
    ],
    technologies: ['React.js', 'TypeScript', 'Material UI', 'REST APIs', 'Jest', 'RTL', 'PWA', 'Azure'],
  },
];

export const PROJECTS: Project[] = [
  {
    id: '1',
    title: 'AI-Powered Enterprise Dashboard',
    description:
      'An intelligent operations dashboard that turns complex operational data into usable, contextual insights for teams managing live business workflows.',
    problem:
      'Operational teams were spending too much time comparing scattered metrics and manually summarizing large data sets before actioning decisions.',
    challenge:
      'The experience needed to balance live analytics, AI summarization, and a fast, enterprise-safe workflow without overwhelming users or compromising accessibility.',
    impact:
      'Reduced analysis time for critical workflows and improved visibility into metrics that previously required manual interpretation.',
    metrics: ['AI summarization', 'Live metrics', 'Enterprise UX', 'Data-first workflow'],
    techStack: ['React.js', 'TypeScript', 'Material UI', 'Node.js', 'Azure OpenAI', 'Redux'],
    githubUrl: 'https://github.com/virk-komal1515',
    highlight: 'Integrated Azure AI to automate report synthesis and reduce manual triage.',
    liveUrl: '#',
  },
  {
    id: '2',
    title: 'Enterprise Field PWA',
    description:
      'A performance-first mobile web app for field users that supports offline task completion, synchronization, and rapid data capture in constrained environments.',
    problem:
      'Field teams needed dependable access to critical workflows even when connectivity was slow, intermittent, or unavailable.',
    challenge:
      'The app had to stay fast under variable network conditions while maintaining a strong offline experience and a consistent interface across multiple devices.',
    impact:
      'Improved field productivity and resilience by enabling reliable task execution with offline-ready workflows and optimized load behavior.',
    metrics: ['Offline-ready', 'Fast sync', 'PWA experience', 'High availability'],
    techStack: ['React.js', 'TypeScript', 'Service Workers', 'Workbox', 'Material UI'],
    githubUrl: 'https://github.com/virk-komal1515',
    highlight: 'Improved performance and enabled dependable offline execution for field operations.',
    liveUrl: '#',
  },
  {
    id: '3',
    title: 'Reusable Component Library & CI/CD',
    description:
      'A modular UI system designed for faster product delivery, consistent design implementation, and measurable quality through automated checks.',
    problem:
      'Product teams were repeatedly building inconsistent UI patterns, creating rework and slower release cycles across multiple features.',
    challenge:
      'The library had to hold to strict accessibility and testing standards without slowing down feature delivery across a growing engineering team.',
    impact:
      'Improved velocity, consistency, and release quality through reusable patterns backed by automated validation.',
    metrics: ['80%+ coverage', 'Accessible UI', 'Reusable patterns', 'CI quality gates'],
    techStack: ['React', 'TypeScript', 'Storybook', 'Jest', 'RTL', 'GitHub Actions'],
    githubUrl: 'https://github.com/virk-komal1515',
    highlight: 'Established a reusable design foundation with strong test automation and QA guardrails.',
    liveUrl: '#',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Frontend',
    description: 'Customer-facing product experiences built for clarity, performance, and scalability.',
    skills: ['React.js', 'TypeScript', 'JavaScript', 'Material UI', 'Responsive UX', 'Accessibility', 'State Management'],
  },
  {
    category: 'Performance',
    description: 'Optimization strategies that improve responsiveness, perceived speed, and product stability.',
    skills: ['Code Splitting', 'PWA', 'Rendering Strategy', 'Core Web Vitals', 'Caching', 'Performance Auditing', 'Bundle Optimization'],
  },
  {
    category: 'Testing / TDD',
    description: 'QA-first engineering habits that keep product releases reliable and low-risk.',
    skills: ['Jest', 'React Testing Library', 'TDD', 'Regression Coverage', 'UI Automation', 'Accessibility Testing', 'Quality Gates'],
  },
  {
    category: 'AI Integration',
    description: 'AI features designed to enhance workflows without sacrificing trust or usability.',
    skills: ['Azure OpenAI', 'Prompt Design', 'Product Copilots', 'Workflow Automation', 'Contextual UX', 'Human-in-the-loop Design'],
  },
];
