export interface Project {
  _id?: string;
  title: string;
  description: string;
  longDescription?: string;
  stack: string[];
  liveUrl?: string;
  githubUrl?: string;
  status: 'live' | 'in-development' | 'roadmap';
  featured?: boolean;
  order?: number;
  imageUrl?: string;
}

export interface ExperienceItem {
  title: string;
  subtitle: string;
  location: string;
  period: string;
  bullets: string[];
}

export interface SkillCategory {
  name: string;
  skills: string[];
}
