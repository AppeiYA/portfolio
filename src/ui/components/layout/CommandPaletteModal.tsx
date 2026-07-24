import React, { useState, useEffect } from 'react';
import { Search, FolderGit2, Briefcase, Code2, ArrowRight } from 'lucide-react';
import { Modal } from '../common/Modal';
import { usePortfolio } from '../../../context/PortfolioContext';
import { SearchService } from '../../../core/services/SearchService';
import type { CommandSearchResult } from '../../../core/services/SearchService';

export const CommandPaletteModal: React.FC = () => {
  const {
    isCommandPaletteOpen,
    setIsCommandPaletteOpen,
    projects,
    experiences,
    skills,
    setActiveTab,
    setSelectedProject
  } = usePortfolio();

  const [query, setQuery] = useState('');
  const [results, setResults] = useState<CommandSearchResult[]>([]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        setIsCommandPaletteOpen(true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [setIsCommandPaletteOpen]);

  useEffect(() => {
    if (query.trim() === '') {
      setResults([]);
      return;
    }

    const res = SearchService.searchAll(
      query,
      projects,
      experiences,
      skills,
      (tab) => setActiveTab(tab),
      (proj) => setSelectedProject(proj)
    );
    setResults(res);
  }, [query, projects, experiences, skills, setActiveTab, setSelectedProject]);

  const handleSelect = (item: CommandSearchResult) => {
    item.action();
    setIsCommandPaletteOpen(false);
    setQuery('');
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Repository':
        return <FolderGit2 size={16} className="text-[#58a6ff]" />;
      case 'Experience':
        return <Briefcase size={16} className="text-[#3fb950]" />;
      case 'Skill':
        return <Code2 size={16} className="text-[#d29922]" />;
      default:
        return <ArrowRight size={16} className="text-[#8b949e]" />;
    }
  };

  return (
    <Modal
      isOpen={isCommandPaletteOpen}
      onClose={() => setIsCommandPaletteOpen(false)}
      title="GitHub Command Palette"
      maxWidth="max-w-xl"
    >
      <div className="flex flex-col gap-4">
        <div className="relative">
          <Search size={18} className="absolute left-3 top-3 text-[#8b949e]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a command or search repos, skills, experience (e.g., Golang, Sheda, Bethel)..."
            className="gh-input pl-10 py-2.5 text-sm"
            autoFocus
          />
        </div>

        <div className="max-h-72 overflow-y-auto flex flex-col gap-1">
          {query.trim() === '' ? (
            <div className="text-center py-8 text-xs text-[#8b949e]">
              <p>Type to search across Peterpaul's projects, experience, and stack.</p>
              <p className="mt-1 text-[11px]">ProTip: Search "Golang" or "A-logger"</p>
            </div>
          ) : results.length === 0 ? (
            <div className="text-center py-6 text-xs text-[#8b949e]">
              No results found for "{query}".
            </div>
          ) : (
            results.map((item) => (
              <button
                key={item.id}
                onClick={() => handleSelect(item)}
                className="flex items-center justify-between p-3 rounded-md hover:bg-[#21262d] transition-colors text-left group"
              >
                <div className="flex items-center gap-3">
                  {getCategoryIcon(item.category)}
                  <div>
                    <h4 className="text-xs font-semibold text-[#f0f6fc] group-hover:text-[#58a6ff]">
                      {item.title}
                    </h4>
                    <p className="text-[11px] text-[#8b949e] line-clamp-1">{item.subtitle}</p>
                  </div>
                </div>
                <span className="text-[10px] px-2 py-0.5 rounded bg-[#0d1117] text-[#8b949e] border border-[#30363d]">
                  {item.category}
                </span>
              </button>
            ))
          )}
        </div>
      </div>
    </Modal>
  );
};
