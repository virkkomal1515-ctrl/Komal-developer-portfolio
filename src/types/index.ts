export type DemoId = 'pulse' | 'ledger' | 'flow';

export interface Project {
  id: DemoId;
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
