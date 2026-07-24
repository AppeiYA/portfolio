import React from 'react';
import { Star, GitFork, Cpu } from 'lucide-react';
import type { Project } from '../../../core/models/project';
import { LanguageDot } from '../common/LanguageDot';
import { usePortfolio } from '../../../context/PortfolioContext';

interface RepositoryCardProps {
  project: Project;
  onSelect: (project: Project) => void;
}

export const RepositoryCard: React.FC<RepositoryCardProps> = ({ project, onSelect }) => {
  const { starProject, starredProjects } = usePortfolio();
  const isStarred = starredProjects.has(project.id);

  return (
    <div
      onClick={() => onSelect(project)}
      className="p-4 bg-[#161b22] border border-[#30363d] rounded-md hover:border-[#3fb950] transition-all cursor-pointer flex flex-col justify-between gap-3 group"
    >
      <div>
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2 flex-wrap">
            <h3 className="text-base font-bold text-[#3fb950] group-hover:underline">
              {project.name}
            </h3>
            <span className="gh-badge text-[10px]">Public</span>
            {project.isPinned && (
              <span className="gh-badge gh-badge-primary text-[10px]">Pinned</span>
            )}
          </div>

          <button
            onClick={(e) => {
              e.stopPropagation();
              starProject(project.id);
            }}
            className={`gh-btn px-2.5 py-1 text-xs ${
              isStarred
                ? 'bg-[#3fb950]/20 border-[#3fb950] text-[#3fb950]'
                : 'text-[#8b949e] hover:text-[#c9d1d9]'
            }`}
          >
            <Star size={14} className={isStarred ? 'fill-[#3fb950]' : ''} />
            <span>{isStarred ? 'Starred' : 'Star'}</span>
          </button>
        </div>

        <p className="mt-2 text-xs text-[#c9d1d9] leading-relaxed">
          {project.description}
        </p>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {project.topics.map((topic) => (
            <span
              key={topic}
              className="px-2 py-0.5 rounded-full text-[11px] font-medium bg-[#3fb950]/10 text-[#3fb950] border border-[#3fb950]/20 hover:bg-[#3fb950]/20 transition-colors"
            >
              {topic}
            </span>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between pt-3 border-t border-[#30363d] text-xs text-[#8b949e]">
        <div className="flex items-center gap-4">
          <LanguageDot language={project.language} color={project.languageColor} />

          <div className="flex items-center gap-1">
            <Star size={13} />
            <span>{project.stars}</span>
          </div>

          <div className="flex items-center gap-1">
            <GitFork size={13} />
            <span>{project.forks}</span>
          </div>

          {project.architecture && (
            <div className="hidden sm:flex items-center gap-1 text-[#3fb950]" title="System Architecture Specs">
              <Cpu size={13} />
              <span className="text-[11px]">Architecture</span>
            </div>
          )}
        </div>

        <span className="text-[11px]">Updated {project.updatedAt}</span>
      </div>
    </div>
  );
};
