import React from 'react';
import { Star, GitFork, Cpu, ArrowUpRight } from 'lucide-react';
import { usePortfolio } from '../../../context/PortfolioContext';
import { LanguageDot } from '../common/LanguageDot';
import type { Project } from '../../../core/models/project';

export const PinnedRepos: React.FC = () => {
  const { pinnedProjects, setSelectedProject, starProject, starredProjects } = usePortfolio();

  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm font-bold text-[#f0f6fc] flex items-center gap-2">
            <Cpu size={16} className="text-[#3fb950]" /> Featured Engineering Case Studies
          </h3>
          <p className="text-xs text-[#8b949e]">
            Core backend systems, microservices, and AI integrations built by Peterpaul
          </p>
        </div>
        <span className="gh-badge gh-badge-primary text-xs font-semibold">
          {pinnedProjects.length} Case Studies
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {pinnedProjects.map((project: Project) => {
          const isStarred = starredProjects.has(project.id);
          return (
            <div
              key={project.id}
              className="gh-card flex flex-col justify-between hover:border-[#3fb950] transition-all cursor-pointer group p-5 bg-[#161b22] border border-[#30363d] rounded-xl shadow-md"
              onClick={() => setSelectedProject(project)}
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h4 className="text-base font-extrabold text-[#f0f6fc] group-hover:text-[#3fb950] transition-colors">
                      {project.name}
                    </h4>
                    <span className="gh-badge text-[10px]">Public</span>
                  </div>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      starProject(project.id);
                    }}
                    className={`gh-btn px-2.5 py-0.5 text-[11px] ${
                      isStarred
                        ? 'bg-[#3fb950]/20 border-[#3fb950] text-[#3fb950]'
                        : 'text-[#8b949e] hover:text-[#c9d1d9]'
                    }`}
                  >
                    <Star size={12} className={isStarred ? 'fill-[#3fb950]' : ''} />
                    <span>{isStarred ? 'Starred' : 'Star'}</span>
                  </button>
                </div>

                <p className="text-xs text-[#c9d1d9] leading-relaxed line-clamp-2">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {project.topics.map((t) => (
                    <span
                      key={t}
                      className="px-2 py-0.5 rounded-md text-[10px] font-mono bg-[#3fb950]/10 text-[#3fb950] border border-[#3fb950]/20"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-5 pt-3 border-t border-[#30363d] flex items-center justify-between text-xs text-[#8b949e]">
                <div className="flex items-center gap-4">
                  <LanguageDot language={project.language} color={project.languageColor} />

                  <div className="flex items-center gap-1">
                    <Star size={12} />
                    <span>{project.stars}</span>
                  </div>

                  <div className="flex items-center gap-1">
                    <GitFork size={12} />
                    <span>{project.forks}</span>
                  </div>
                </div>

                <span className="text-xs font-semibold text-[#3fb950] group-hover:translate-x-0.5 transition-transform flex items-center gap-1">
                  View Specs <ArrowUpRight size={12} />
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
