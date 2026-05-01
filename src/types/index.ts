export interface Project {
  id: number;
  title: string;
  description: string;
  technologies: string[];
  image?: string;
  link?: string;
  isPrivate?: boolean;
}

export interface Skill {
  category: string;
  items: string[];
}

export interface Experience {
  title: string;
  description: string;
  duration?: string;
}
