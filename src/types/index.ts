/** Projects that ship an in-browser demo inside the portfolio. */
export type DemoId = 'pulse' | 'ledger' | 'flow';
export type ProjectId = DemoId | 'flowforge';

export interface Project {
  id: ProjectId;
  /** Set when the project has a live demo that opens in the portfolio. */
  demoId?: DemoId;
  index: string;
  title: string;
  tagline: string;
  description: string;
  problem: string;
  built: string[];
  techStack: string[];
  features: string[];
  identity: string;
  swatches: string[];
  domain: string;
  githubUrl: string;
}

export interface Experience {
  role: string;
  company: string;
  period: string;
  type: string;
  summary: string;
  bullets: string[];
  technologies: string[];
}

export interface SkillGroup {
  id: string;
  category: string;
  description: string;
  skills: string[];
}

export interface Certification {
  title: string;
  issuer: string;
}

export interface Service {
  title: string;
  description: string;
  deliverables: string[];
}
