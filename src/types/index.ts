export interface Project {
  id: string;
  title: string;
  description: string;
  problem: string;
  challenge: string;
  impact: string;
  metrics: string[];
  techStack: string[];
  liveUrl?: string;
  githubUrl: string;
  highlight: string;
}

export interface Experience {
  role: string;
  company: string;
  period: string;
  location?: string;
  description: string[];
  achievements: Array<{
    label: string;
    value: string;
  }>;
  technologies: string[];
}

export interface SkillGroup {
  category: string;
  description: string;
  skills: string[];
}