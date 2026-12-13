export interface Project {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  category: 'Personal' | 'Web App' | 'Enterprise' | 'All';
  status: 'Completed' | 'In Progress' | 'Planned';
  liveUrl?: string;
  githubUrl?: string;
  image: string;
  imageNote?: string;
  subtitle: string;
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  period: string;
  location?: string;
  description: string;
  icon: string;
  achievements?: string[];
}
