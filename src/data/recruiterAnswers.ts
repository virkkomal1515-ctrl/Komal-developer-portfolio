import { CERTIFICATIONS, EXPERIENCES, PERSONAL_INFO, PROJECTS } from './portfolioData';

export const QUICK_PROMPTS = ['What’s her strongest skill?', 'Tell me about performance work', 'Is she open to freelance?', 'How do I contact her?'];

/** Answers common recruiter questions from the résumé data — runs fully in the browser, no API key needed. */
export const getRecruiterAnswer = (question: string) => {
  const input = question.toLowerCase();
  const job = EXPERIENCES.find((e) => e.company === 'Emerson')!;
  const current = EXPERIENCES[0];
  if (/(contact|touch|email|phone|reach|call)/.test(input))
    return `Email ${PERSONAL_INFO.email} or call / WhatsApp ${PERSONAL_INFO.phone}. She usually replies within a day.`;
  if (/(freelance|contract|project|client|rate|budget)/.test(input))
    return 'Yes — she takes freelance work: dashboards and admin panels, web apps and PWAs, and React performance / testing clean-ups. See the Services section for how projects run.';
  if (/(performance|fast|load|speed|optimi)/.test(input))
    return 'At Emerson she optimised frontend modules for PWAs serving 20K+ users and improved load performance by 60%.';
  if (/(test|tdd|jest|quality|coverage|bug|defect)/.test(input))
    return 'She introduced Test-Driven Development with Jest and React Testing Library, raising unit test coverage to 80%, and resolved 30+ critical UI defects. She also uses SonarQube for code quality.';
  if (/(ai|azure|copilot|cursor|gpt|llm)/.test(input))
    return `She completed “${CERTIFICATIONS[0].title}” and uses GitHub Copilot and Cursor daily.`;
  if (/(project|portfolio|dashboard|demo|built)/.test(input))
    return `Komal has ${PROJECTS.length} featured projects: ${PROJECTS.map((p) => `${p.title} (${p.tagline.toLowerCase()})`).join(', ')}. ${PROJECTS.filter((p) => p.demoId).length} of them run live in your browser from the Work section, and every project links to its source on GitHub.`;
  if (/(skill|stack|technolog|tech|strong|react|typescript)/.test(input))
    return 'Her core is React.js + TypeScript with Material UI and Redux, plus Jest / React Testing Library, PWAs and REST APIs. She also knows Node.js, Express, MongoDB and Python.';
  if (/(experience|role|emerson|work|years|background)/.test(input))
    return `${PERSONAL_INFO.experienceYears} at ${job.company}: an internship as Associate Engineer, then ${job.role} (${job.period}) building enterprise PWA modules. She is now a ${current.role} (${current.period}).`;
  if (/(available|availability|hire|notice|join|start|remote|relocat)/.test(input))
    return `She’s ${PERSONAL_INFO.availability.toLowerCase()}, based in ${PERSONAL_INFO.location}. Email her to discuss the role and start dates.`;
  if (/(education|degree|college|study)/.test(input)) return 'B.Tech in Computer Science from Panipat Institute of Engineering and Technology (2023).';
  return 'I can answer questions about Komal’s experience, skills, testing and performance work, projects, freelance availability or contact details. Try one of the suggestions below.';
};
