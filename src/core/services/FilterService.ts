import type { Project } from '../models/project';

export type SortOption = 'stars' | 'updated' | 'name';

export interface ProjectFilterOptions {
  searchTerm: string;
  languageFilter: string;
  sortBy: SortOption;
}

export class FilterService {
  static filterProjects(projects: Project[], options: ProjectFilterOptions): Project[] {
    let result = [...projects];

    if (options.searchTerm.trim() !== '') {
      const term = options.searchTerm.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(term) ||
          p.description.toLowerCase().includes(term) ||
          p.topics.some((t) => t.toLowerCase().includes(term))
      );
    }

    if (options.languageFilter !== 'All' && options.languageFilter !== '') {
      result = result.filter(
        (p) => p.language.toLowerCase() === options.languageFilter.toLowerCase()
      );
    }

    result.sort((a, b) => {
      if (options.sortBy === 'stars') {
        return b.stars - a.stars;
      }
      if (options.sortBy === 'updated') {
        return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();
      }
      if (options.sortBy === 'name') {
        return a.name.localeCompare(b.name);
      }
      return 0;
    });

    return result;
  }

  static getAvailableLanguages(projects: Project[]): string[] {
    const languages = new Set<string>();
    projects.forEach((p) => {
      if (p.language) languages.add(p.language);
    });
    return Array.from(languages);
  }
}
