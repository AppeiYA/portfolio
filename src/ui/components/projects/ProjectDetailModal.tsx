import React from 'react';
import { X, ExternalLink, Star, AlertTriangle, Cpu, CheckCircle } from 'lucide-react';
import { usePortfolio } from '../../../context/PortfolioContext';
import { LanguageDot } from '../common/LanguageDot';

export const ProjectDetailModal: React.FC = () => {
  const { selectedProject, setSelectedProject, starProject, starredProjects } = usePortfolio();

  if (!selectedProject) return null;

  const isStarred = starredProjects.has(selectedProject.id);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-10 bg-black/80 backdrop-blur-md overflow-y-auto animate-fadeIn">
      <div
        className="relative w-full max-w-4xl bg-[#161b22] border border-[#30363d] rounded-2xl shadow-2xl overflow-hidden my-auto max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* TOP OF THE MODAL: Availability Badge Banner */}
        <div className="bg-gradient-to-r from-[#0e2a1f] via-[#163b2c] to-[#0d1117] border-b border-[#3fb950]/30 px-6 sm:px-10 py-3.5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs font-bold text-[#3fb950] tracking-wide">
            <span className="w-2.5 h-2.5 rounded-full bg-[#3fb950] animate-pulse" />
            <span>Available for Full-time & Distributed Engineering Roles</span>
          </div>

          <button
            onClick={() => setSelectedProject(null)}
            className="p-1.5 text-[#8b949e] hover:text-[#f0f6fc] hover:bg-[#21262d] rounded-lg transition-colors"
            title="Close modal"
          >
            <X size={18} />
          </button>
        </div>

        {/* Modal Header Bar with Side Padding */}
        <div className="p-6 sm:p-10 border-b border-[#30363d] space-y-4">
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-3 flex-wrap">
                <h2 className="text-xl sm:text-2xl font-black text-[#f0f6fc]">
                  {selectedProject.name}
                </h2>
                <span className="gh-badge gh-badge-primary">
                  {selectedProject.language}
                </span>
                <span className="gh-badge">Public Project</span>
              </div>
              <p className="text-xs text-[#8b949e] font-mono">
                Repository Slug: {selectedProject.slug} • Last updated: {selectedProject.updatedAt}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => starProject(selectedProject.id)}
                className={`gh-btn px-3 py-1.5 text-xs ${
                  isStarred
                    ? 'bg-[#3fb950]/20 border-[#3fb950] text-[#3fb950]'
                    : 'text-[#8b949e] hover:text-[#c9d1d9]'
                }`}
              >
                <Star size={14} className={isStarred ? 'fill-[#3fb950]' : ''} />
                <span>{isStarred ? 'Starred' : 'Star'}</span>
              </button>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-[#c9d1d9] leading-relaxed">
            {selectedProject.fullDescription || selectedProject.description}
          </p>

          {/* Topics Tag List */}
          <div className="flex flex-wrap gap-2 pt-1">
            {selectedProject.topics.map((t) => (
              <span
                key={t}
                className="px-2.5 py-1 rounded-md text-xs font-mono bg-[#3fb950]/10 text-[#3fb950] border border-[#3fb950]/30"
              >
                #{t}
              </span>
            ))}
          </div>
        </div>

        {/* Modal Scrollable Body Content with Generous Side Padding */}
        <div className="p-6 sm:p-10 space-y-8 overflow-y-auto flex-1 text-xs sm:text-sm text-[#c9d1d9] leading-relaxed">
          {/* PRD Features & Architecture Flow Section */}
          {selectedProject.architecture && (
            <div className="space-y-4 p-5 bg-[#0d1117] border border-[#30363d] rounded-xl">
              <div className="flex items-center gap-2 text-sm font-bold text-[#f0f6fc]">
                <Cpu size={16} className="text-[#3fb950]" />
                <span>System Architecture & Engineering Specs</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                <div className="space-y-2">
                  <h4 className="text-xs font-semibold text-[#8b949e] uppercase tracking-wider">
                    Core Technical Components
                  </h4>
                  <ul className="space-y-1.5 text-xs text-[#c9d1d9]">
                    {selectedProject.architecture.components.map((comp, idx) => (
                      <li key={idx} className="flex items-center gap-2">
                        <CheckCircle size={13} className="text-[#3fb950] flex-shrink-0" />
                        <span>{comp}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-2">
                  <h4 className="text-xs font-semibold text-[#8b949e] uppercase tracking-wider">
                    PRD Key Requirements
                  </h4>
                  <ul className="space-y-1.5 text-xs text-[#c9d1d9]">
                    {selectedProject.highlights.map((h, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#3fb950] mt-1.5 flex-shrink-0" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}

          {/* Gemini AI Alert Case Study for A-logger */}
          {selectedProject.id === 'a-logger-service' && (
            <div className="p-4 bg-[#21170d] border border-[#d29922]/50 rounded-xl space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold text-[#d29922]">
                <AlertTriangle size={15} />
                <span>Gemini AI Intelligent Alert Trigger System</span>
              </div>
              <p className="text-xs text-[#c9d1d9] leading-relaxed">
                When <code>FATAL</code> or <code>CRITICAL</code> logs are dispatched, A-logger uses Gemini AI models to analyze root causes and notify team channels via automated webhooks.
              </p>
            </div>
          )}

          {/* Readme Content Container */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-[#8b949e] uppercase tracking-wider">
              Project Documentation & Readme
            </h4>
            <div className="p-5 bg-[#0d1117] border border-[#30363d] rounded-xl font-mono text-xs text-[#c9d1d9] whitespace-pre-wrap leading-relaxed">
              {selectedProject.readmeMarkdown}
            </div>
          </div>
        </div>

        {/* Modal Footer with Side Padding */}
        <div className="p-6 sm:p-10 border-t border-[#30363d] bg-[#161b22] flex items-center justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-4 text-xs text-[#8b949e]">
            <LanguageDot language={selectedProject.language} color={selectedProject.languageColor} />
            <span>★ {selectedProject.stars} stars</span>
            <span>⑂ {selectedProject.forks} forks</span>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setSelectedProject(null)}
              className="gh-btn px-4 py-2 text-xs font-semibold"
            >
              Close
            </button>

            {selectedProject.githubUrl && (
              <a
                href={selectedProject.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="gh-btn gh-btn-primary px-4 py-2 text-xs font-bold flex items-center gap-1.5"
              >
                <span>View on GitHub</span>
                <ExternalLink size={14} />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
