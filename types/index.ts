export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  highlights: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  tech: string[];
  description: string;
  details?: string;
  links: {
    github: string;
    live?: string;
  };
}

export interface SkillCategory {
  category: string;
  skills: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  detail: string;
}

export interface LanguageItem {
  name: string;
  level: string;
}
