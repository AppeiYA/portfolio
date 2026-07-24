import type { Project } from '../models/project';
import type { Experience } from '../models/experience';
import type { Skill } from '../models/skill';

export interface CommandSearchResult {
  id: string;
  title: string;
  subtitle: string;
  category: 'Repository' | 'Experience' | 'Skill' | 'Navigation';
  icon: string;
  action: () => void;
}

export class SearchService {
  static searchAll(
    query: string,
    projects: Project[],
    experiences: Experience[],
    skills: Skill[],
    onNavigateTab: (tab: string) => void,
    onSelectProject: (project: Project) => void
  ): CommandSearchResult[] {
    const term = query.trim().toLowerCase();
    if (!term) return [];

    const results: CommandSearchResult[] = [];

    projects.forEach((p) => {
      if (
        p.name.toLowerCase().includes(term) ||
        p.description.toLowerCase().includes(term) ||
        p.topics.some((t) => t.toLowerCase().includes(term))
      ) {
        results.push({
          id: `proj-${p.id}`,
          title: p.name,
          subtitle: p.description,
          category: 'Repository',
          icon: 'FolderGit2',
          action: () => {
            onNavigateTab('projects');
            onSelectProject(p);
          }
        });
      }
    });

    experiences.forEach((e) => {
      if (
        e.role.toLowerCase().includes(term) ||
        e.company.toLowerCase().includes(term) ||
        e.technologies.some((t) => t.toLowerCase().includes(term))
      ) {
        results.push({
          id: `exp-${e.id}`,
          title: `${e.role} at ${e.company}`,
          subtitle: `${e.period} • ${e.summary}`,
          category: 'Experience',
          icon: 'Briefcase',
          action: () => onNavigateTab('experience')
        });
      }
    });

    skills.forEach((s) => {
      if (
        s.name.toLowerCase().includes(term) ||
        s.category.toLowerCase().includes(term) ||
        (s.description && s.description.toLowerCase().includes(term))
      ) {
        results.push({
          id: `skill-${s.name}`,
          title: s.name,
          subtitle: `${s.category} • ${s.level}`,
          category: 'Skill',
          icon: 'Code2',
          action: () => onNavigateTab('skills')
        });
      }
    });

    return results;
  }
}
