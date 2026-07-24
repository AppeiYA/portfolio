import React, { useState, useEffect } from 'react';
import { ChevronDown, Filter, Cpu, ChevronLeft, ChevronRight } from 'lucide-react';
import { usePortfolio } from '../../../context/PortfolioContext';
import { FilterService } from '../../../core/services/FilterService';
import type { SortOption } from '../../../core/services/FilterService';
import { RepositoryCard } from './RepositoryCard';
import type { Project } from '../../../core/models/project';

const ITEMS_PER_PAGE = 4; // Display 4 projects per page for a compact layout

export const RepositoryList: React.FC = () => {
  const { projects, setSelectedProject } = usePortfolio();

  const [languageFilter, setLanguageFilter] = useState('All');
  const [sortBy, setSortBy] = useState<SortOption>('stars');
  const [currentPage, setCurrentPage] = useState(1);

  const availableLanguages = ['All', ...FilterService.getAvailableLanguages(projects)];

  const filteredProjects = FilterService.filterProjects(projects, {
    searchTerm: '',
    languageFilter,
    sortBy
  });

  const totalPages = Math.max(1, Math.ceil(filteredProjects.length / ITEMS_PER_PAGE));

  // Reset page when filter or sorting changes
  useEffect(() => {
    setCurrentPage(1);
  }, [languageFilter, sortBy]);

  const handlePageChange = (newPage: number) => {
    setCurrentPage(newPage);
    // Smooth scroll back to top of main content container on page change
    setTimeout(() => {
      const mainEl = document.getElementById('main-content');
      if (mainEl) {
        const yOffset = -80; // Offset for sticky header bar
        const y = mainEl.getBoundingClientRect().top + window.pageYOffset + yOffset;
        window.scrollTo({ top: y, behavior: 'smooth' });
      }
    }, 50);
  };

  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const paginatedProjects = filteredProjects.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  return (
    <div className="space-y-4">
      {/* Header Info Banner (Responsive Count Badge: "31 Projects" on mobile, "31 Systems Projects" on sm+) */}
      <div className="p-4 bg-[#161b22] border border-[#30363d] rounded-lg flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Cpu size={20} className="text-[#3fb950] flex-shrink-0" />
          <div>
            <h2 className="text-sm font-bold text-[#f0f6fc]">
              Featured Engineering & Systems Projects
            </h2>
            <p className="text-xs text-[#8b949e]">
              Core software backend architecture, microservices, and platforms from resume & CV
            </p>
          </div>
        </div>
        <span className="gh-badge gh-badge-primary text-xs font-semibold whitespace-nowrap flex-shrink-0">
          <span className="inline sm:hidden">{projects.length} Projects</span>
          <span className="hidden sm:inline">{projects.length} Systems Projects</span>
        </span>
      </div>

      {/* Controls Filter Bar (Language & Sorting) */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 p-3 bg-[#161b22] border border-[#30363d] rounded-md">
        <div className="flex items-center gap-2">
          <span className="text-xs text-[#8b949e] font-semibold">
            Showing <strong className="text-[#f0f6fc]">{paginatedProjects.length}</strong> of{' '}
            <strong className="text-[#f0f6fc]">{filteredProjects.length}</strong> projects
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

        <div className="flex items-center gap-2.5 flex-wrap sm:flex-nowrap">
          <div className="relative flex-1 sm:flex-none">
            <select
              value={languageFilter}
              onChange={(e) => setLanguageFilter(e.target.value)}
              className="gh-input text-xs pr-8 py-1.5 cursor-pointer appearance-none bg-[#21262d] w-full"
            >
              {availableLanguages.map((lang) => (
                <option key={lang} value={lang}>
                  Language: {lang}
                </option>
              ))}
            </select>
            <ChevronDown size={12} className="absolute right-2.5 top-3 text-[#8b949e] pointer-events-none" />
          </div>

          <div className="relative flex-1 sm:flex-none">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="gh-input text-xs pr-8 py-1.5 cursor-pointer appearance-none bg-[#21262d] w-full"
            >
              <option value="stars">Sort by: Stars</option>
              <option value="updated">Sort by: Last updated</option>
              <option value="name">Sort by: Name</option>
            </select>
            <ChevronDown size={12} className="absolute right-2.5 top-3 text-[#8b949e] pointer-events-none" />
          </div>
        </div>
      </div>

      {/* Paginated Project Cards List */}
      {filteredProjects.length === 0 ? (
        <div className="text-center py-12 bg-[#161b22] border border-[#30363d] rounded-md text-[#8b949e]">
          <Filter size={32} className="mx-auto mb-2 opacity-50 text-[#3fb950]" />
          <p className="text-sm font-semibold text-[#f0f6fc]">No matching projects found</p>
          <p className="text-xs mt-1">Try resetting your language filter.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-3">
          {paginatedProjects.map((project: Project) => (
            <RepositoryCard
              key={project.id}
              project={project}
              onSelect={(p) => setSelectedProject(p)}
            />
          ))}
        </div>
      )}

      {/* Clean Single Next/Prev Responsive Pagination Bar */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between gap-3 p-3 bg-[#161b22] border border-[#30363d] rounded-lg text-xs text-[#8b949e]">
          {/* Previous Button */}
          <button
            onClick={() => handlePageChange(Math.max(currentPage - 1, 1))}
            disabled={currentPage === 1}
            className={`gh-btn px-3 py-1.5 text-xs font-semibold flex items-center gap-1 ${
              currentPage === 1 ? 'opacity-40 cursor-not-allowed' : 'hover:border-[#3fb950] text-[#f0f6fc]'
            }`}
          >
            <ChevronLeft size={14} />
            <span>Previous</span>
          </button>

          {/* Mobile Page Indicator Text (small screens < sm) */}
          <span className="inline sm:hidden font-mono text-xs text-[#f0f6fc] font-bold">
            Page {currentPage} of {totalPages}
          </span>

          {/* Desktop/Tablet Numbered Buttons (sm+ screens) */}
          <div className="hidden sm:flex items-center gap-1.5 font-mono text-xs">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
              <button
                key={pageNum}
                onClick={() => handlePageChange(pageNum)}
                className={`w-7 h-7 rounded-md font-bold transition-all text-xs ${
                  currentPage === pageNum
                    ? 'bg-[#238636] text-white shadow-sm'
                    : 'bg-[#21262d] text-[#8b949e] hover:text-[#f0f6fc] hover:bg-[#30363d]'
                }`}
              >
                {pageNum}
              </button>
            ))}
          </div>

          {/* Next Button */}
          <button
            onClick={() => handlePageChange(Math.min(currentPage + 1, totalPages))}
            disabled={currentPage === totalPages}
            className={`gh-btn px-3 py-1.5 text-xs font-semibold flex items-center gap-1 ${
              currentPage === totalPages ? 'opacity-40 cursor-not-allowed' : 'hover:border-[#3fb950] text-[#f0f6fc]'
            }`}
          >
            <span>Next</span>
            <ChevronRight size={14} />
          </button>
        </div>
      )}
    </div>
  );
};
