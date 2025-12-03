
export interface Project {
  id: number;
  title: string;
  description: string;
  long_description?: string;
  features?: string[];
  technologies: string[];
  imageUrl: string;
  demoUrl?: string;
  repoUrl?: string;
}

export interface Experience {
  id: number;
  role: string;
  company: string;
  period: string;
  description: string[];
}

export interface Education {
  id: number;
  degree: string;
  school: string;
  period: string;
  description: string;
}

export interface SkillItem {
  name: string;
  description: string;
}

export interface Skill {
  category: string;
  items: SkillItem[];
}

export interface Service {
  id: number;
  title: string;
  description: string;
  iconName: 'web' | 'backend' | 'mobile' | 'consulting';
  features: string[];
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  isStreaming?: boolean;
}
