import React, { useState } from 'react';
import { ChevronDown, Filter, Cpu } from 'lucide-react';
import { usePortfolio } from '../../../context/PortfolioContext';
import { FilterService } from '../../../core/services/FilterService';
import type { SortOption } from '../../../core/services/FilterService';
import { RepositoryCard } from './RepositoryCard';
import type { Project } from '../../../core/models/project';

export const RepositoryList: React.FC = () => {
  const { projects, setSelectedProject } = usePortfolio();

  const [languageFilter, setLanguageFilter] = useState('All');
  const [sortBy, setSortBy] = useState<SortOption>('stars');

  const availableLanguages = ['All', ...FilterService.getAvailableLanguages(projects)];

  const filteredProjects = FilterService.filterProjects(projects, {
    searchTerm: '',
    languageFilter,
    sortBy
  });

  return (
    <div className="space-y-4">
      {/* Header Info Banner */}
      <div className="p-4 bg-[#161b22] border border-[#30363d] rounded-lg flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Cpu size={20} className="text-[#3fb950]" />
          <div>
            <h2 className="text-sm font-bold text-[#f0f6fc]">
              Featured Engineering & Systems Projects
            </h2>
            <p className="text-xs text-[#8b949e]">
              Core software backend architecture, microservices, and platforms from resume & CV
            </p>
          </div>
        </div>
        <span className="gh-badge gh-badge-primary text-xs font-semibold">
          {projects.length} Systems Projects
        </span>
      </div>

      {/* Controls Filter Bar (Language & Sorting) */}
      <div className="flex items-center justify-between gap-3 p-3 bg-[#161b22] border border-[#30363d] rounded-md flex-wrap">
        <div className="flex items-center gap-2">
          <span className="text-xs text-[#8b949e] font-semibold">
            Showing <strong className="text-[#f0f6fc]">{filteredProjects.length}</strong> projects
          </span>
          {languageFilter !== 'All' && (
            <button
              onClick={() => setLanguageFilter('All')}
              className="text-xs text-[#3fb950] hover:underline ml-2"
            >
              Reset filter
            </button>
          )}
        </div>

        <div className="flex items-center gap-2.5">
          <div className="relative">
            <select
              value={languageFilter}
              onChange={(e) => setLanguageFilter(e.target.value)}
              className="gh-input text-xs pr-8 py-1.5 cursor-pointer appearance-none bg-[#21262d]"
            >
              {availableLanguages.map((lang) => (
                <option key={lang} value={lang}>
                  Language: {lang}
                </option>
              ))}
            </select>
            <ChevronDown size={12} className="absolute right-2.5 top-3 text-[#8b949e] pointer-events-none" />
          </div>

          <div className="relative">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="gh-input text-xs pr-8 py-1.5 cursor-pointer appearance-none bg-[#21262d]"
            >
              <option value="stars">Sort by: Stars</option>
              <option value="updated">Sort by: Last updated</option>
              <option value="name">Sort by: Name</option>
            </select>
            <ChevronDown size={12} className="absolute right-2.5 top-3 text-[#8b949e] pointer-events-none" />
          </div>
        </div>
      </div>

      {/* Project Cards List */}
      {filteredProjects.length === 0 ? (
        <div className="text-center py-12 bg-[#161b22] border border-[#30363d] rounded-md text-[#8b949e]">
          <Filter size={32} className="mx-auto mb-2 opacity-50 text-[#3fb950]" />
          <p className="text-sm font-semibold text-[#f0f6fc]">No matching projects found</p>
          <p className="text-xs mt-1">Try resetting your language filter.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-3">
          {filteredProjects.map((project: Project) => (
            <RepositoryCard
              key={project.id}
              project={project}
              onSelect={(p) => setSelectedProject(p)}
            />
          ))}
        </div>
      )}
    </div>
  );
};
