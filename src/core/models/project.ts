export interface ProjectFile {
  path: string;
  type: 'file' | 'directory';
  content?: string;
  children?: ProjectFile[];
}

export interface SystemArchitecture {
  components: string[];
  flowDescription: string;
  keyPatterns: string[];
}

export interface Project {
  id: string;
  name: string;
  slug: string;
  description: string;
  fullDescription: string;
  readmeMarkdown: string;
  language: string;
  languageColor: string;
  topics: string[];
  stars: number;
  forks: number;
  isPinned: boolean;
  isPrivate: boolean;
  updatedAt: string;
  createdAt: string;
  demoUrl?: string;
  githubUrl?: string;
  architecture?: SystemArchitecture;
  fileTree?: ProjectFile[];
  highlights: string[];
}
