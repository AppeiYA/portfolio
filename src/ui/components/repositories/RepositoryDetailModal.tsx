import React, { useState } from 'react';
import {
  FolderGit2,
  FileCode,
  Folder,
  FileText,
  Copy,
  Check,
  Star,
  ExternalLink,
  Cpu,
  Terminal,
  BookOpen
} from 'lucide-react';
import { Modal } from '../common/Modal';
import { usePortfolio } from '../../../context/PortfolioContext';
import type { ProjectFile } from '../../../core/models/project';

export const RepositoryDetailModal: React.FC = () => {
  const { selectedProject, setSelectedProject, starProject, starredProjects } = usePortfolio();
  const [activeTab, setActiveTab] = useState<'readme' | 'files' | 'architecture'>('readme');
  const [copied, setCopied] = useState(false);
  const [selectedFile, setSelectedFile] = useState<ProjectFile | null>(null);

  if (!selectedProject) return null;

  const isStarred = starredProjects.has(selectedProject.id);
  const cloneCommand = `git clone https://github.com/peterpaul-akintoye/${selectedProject.slug}.git`;

  const handleCopy = () => {
    navigator.clipboard.writeText(cloneCommand);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Modal
      isOpen={!!selectedProject}
      onClose={() => {
        setSelectedProject(null);
        setSelectedFile(null);
        setActiveTab('readme');
      }}
      title={`${selectedProject.name}`}
      maxWidth="max-w-4xl"
    >
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 p-4 bg-[#0d1117] border border-[#30363d] rounded-md">
          <div>
            <div className="flex items-center gap-2">
              <FolderGit2 size={20} className="text-[#e11d48]" />
              <h2 className="text-lg font-bold text-[#f0f6fc]">{selectedProject.name}</h2>
              <span className="gh-badge text-xs">Public</span>
            </div>
            <p className="mt-1 text-xs text-[#c9d1d9]">{selectedProject.description}</p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => starProject(selectedProject.id)}
              className={`gh-btn ${
                isStarred
                  ? 'bg-[#e11d48]/20 border-[#e11d48] text-[#e11d48]'
                  : 'text-[#8b949e]'
              }`}
            >
              <Star size={14} className={isStarred ? 'fill-[#e11d48]' : ''} />
              <span>{isStarred ? 'Starred' : 'Star'} ({selectedProject.stars})</span>
            </button>

            {selectedProject.githubUrl && (
              <a
                href={selectedProject.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="gh-btn text-[#e11d48] hover:border-[#e11d48]"
              >
                <ExternalLink size={14} /> GitHub
              </a>
            )}
          </div>
        </div>

        <div className="flex items-center justify-between p-2.5 bg-[#010409] border border-[#30363d] rounded-md font-mono text-xs text-[#3fb950]">
          <div className="flex items-center gap-2 overflow-hidden">
            <Terminal size={14} className="text-[#8b949e] flex-shrink-0" />
            <span className="truncate text-[#c9d1d9]">{cloneCommand}</span>
          </div>
          <button
            onClick={handleCopy}
            className="gh-btn py-0.5 px-2 text-[11px] flex-shrink-0 ml-2"
          >
            {copied ? (
              <>
                <Check size={12} className="text-[#3fb950]" /> Copied
              </>
            ) : (
              <>
                <Copy size={12} /> Copy
              </>
            )}
          </button>
        </div>

        <div className="flex items-center gap-2 border-b border-[#30363d] pb-2 text-xs">
          <button
            onClick={() => setActiveTab('readme')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md font-semibold transition-colors ${
              activeTab === 'readme'
                ? 'bg-[#9b1b30]/30 text-[#f0f6fc] border border-[#e11d48]/50'
                : 'text-[#8b949e] hover:text-[#c9d1d9]'
            }`}
          >
            <BookOpen size={14} /> README.md
          </button>

          {selectedProject.fileTree && (
            <button
              onClick={() => setActiveTab('files')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md font-semibold transition-colors ${
                activeTab === 'files'
                  ? 'bg-[#9b1b30]/30 text-[#f0f6fc] border border-[#e11d48]/50'
                  : 'text-[#8b949e] hover:text-[#c9d1d9]'
              }`}
            >
              <FileCode size={14} /> Code Explorer
            </button>
          )}

          {selectedProject.architecture && (
            <button
              onClick={() => setActiveTab('architecture')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md font-semibold transition-colors ${
                activeTab === 'architecture'
                  ? 'bg-[#9b1b30]/30 text-[#f0f6fc] border border-[#e11d48]/50'
                  : 'text-[#8b949e] hover:text-[#c9d1d9]'
              }`}
            >
              <Cpu size={14} /> System Architecture
            </button>
          )}
        </div>

        {activeTab === 'readme' && (
          <div className="gh-card bg-[#0d1117] font-sans prose prose-invert max-w-none text-xs leading-relaxed space-y-3">
            <pre className="whitespace-pre-wrap font-mono text-[#c9d1d9] bg-transparent p-0 border-none">
              {selectedProject.readmeMarkdown}
            </pre>

            <div className="pt-4 border-t border-[#30363d] space-y-2">
              <h4 className="font-bold text-[#f0f6fc]">Key Highlights:</h4>
              <ul className="list-disc list-inside space-y-1 text-[#8b949e]">
                {selectedProject.highlights.map((h, i) => (
                  <li key={i}>{h}</li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {activeTab === 'files' && selectedProject.fileTree && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="p-3 bg-[#0d1117] border border-[#30363d] rounded-md font-mono text-xs space-y-1">
              <h4 className="text-[11px] font-bold text-[#8b949e] uppercase mb-2">Files</h4>
              {selectedProject.fileTree.map((item) => (
                <div key={item.path}>
                  <div
                    onClick={() => setSelectedFile(item)}
                    className={`flex items-center gap-2 p-1.5 rounded cursor-pointer hover:bg-[#21262d] ${
                      selectedFile?.path === item.path ? 'bg-[#21262d] text-[#e11d48]' : 'text-[#c9d1d9]'
                    }`}
                  >
                    {item.type === 'directory' ? (
                      <Folder size={14} className="text-[#e11d48]" />
                    ) : (
                      <FileText size={14} className="text-[#8b949e]" />
                    )}
                    <span className="truncate">{item.path}</span>
                  </div>
                  {item.children && (
                    <div className="ml-4 pl-2 border-l border-[#30363d] space-y-1 mt-1">
                      {item.children.map((child) => (
                        <div
                          key={child.path}
                          onClick={() => setSelectedFile(child)}
                          className={`flex items-center gap-2 p-1 rounded cursor-pointer hover:bg-[#21262d] ${
                            selectedFile?.path === child.path ? 'bg-[#21262d] text-[#e11d48]' : 'text-[#8b949e]'
                          }`}
                        >
                          <FileText size={12} />
                          <span className="truncate text-[11px]">{child.path}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="md:col-span-2 p-3 bg-[#010409] border border-[#30363d] rounded-md font-mono text-xs">
              <div className="flex items-center justify-between pb-2 mb-2 border-b border-[#30363d] text-[#8b949e]">
                <span>{selectedFile ? selectedFile.path : 'Select a file to inspect'}</span>
                <span className="text-[10px]">UTF-8</span>
              </div>
              <pre className="text-[#e6edf3] overflow-x-auto whitespace-pre-wrap">
                {selectedFile?.content || '// Click on a file in the tree to preview code structure.'}
              </pre>
            </div>
          </div>
        )}

        {activeTab === 'architecture' && selectedProject.architecture && (
          <div className="p-4 bg-[#0d1117] border border-[#30363d] rounded-md space-y-4 text-xs">
            <div>
              <h4 className="font-bold text-[#f0f6fc] text-sm mb-1 flex items-center gap-2">
                <Cpu size={16} className="text-[#3fb950]" /> Data & Request Pipeline
              </h4>
              <p className="text-[#c9d1d9] bg-[#161b22] p-3 rounded border border-[#30363d] font-mono">
                {selectedProject.architecture.flowDescription}
              </p>
            </div>

            <div>
              <h4 className="font-bold text-[#f0f6fc] text-xs mb-2">Key Components:</h4>
              <div className="grid grid-cols-2 gap-2">
                {selectedProject.architecture.components.map((c, i) => (
                  <div key={i} className="p-2 bg-[#161b22] border border-[#30363d] rounded text-[#e11d48] font-mono">
                    • {c}
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-bold text-[#f0f6fc] text-xs mb-2">Architectural Patterns Enforced:</h4>
              <div className="flex flex-wrap gap-2">
                {selectedProject.architecture.keyPatterns.map((p, i) => (
                  <span key={i} className="gh-badge gh-badge-success">
                    {p}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </Modal>
  );
};
