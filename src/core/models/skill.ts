export type SkillCategory = 
  | 'Languages' 
  | 'Backend & Architecture' 
  | 'Frameworks & Runtimes' 
  | 'Databases & Messaging' 
  | 'Tools & Cloud'
  | 'Methodologies';

export interface Skill {
  name: string;
  category: SkillCategory;
  level: 'Expert' | 'Advanced' | 'Proficient';
  icon: string;
  version?: string; // For package.json / go.mod style display e.g. "^1.22.0"
  description?: string;
}
