import React, { useState } from 'react';
import { Layers, Copy, Check, Code2, Cpu, Server, Database, Cloud, Shield } from 'lucide-react';
import { usePortfolio } from '../../../context/PortfolioContext';
import type { SkillCategory } from '../../../core/models/skill';

export const SkillsPackageView: React.FC = () => {
  const { skills } = usePortfolio();
  const [activeFormat, setActiveFormat] = useState<'go.mod' | 'package.json'>('go.mod');
  const [copied, setCopied] = useState(false);

  const categories: SkillCategory[] = [
    'Languages',
    'Backend & Architecture',
    'Frameworks & Runtimes',
    'Databases & Messaging',
    'Tools & Cloud'
  ];

  const goModContent = `module github.com/peterpaul-akintoye/engineer-stack

go 1.22.0

require (
\tgithub.com/golang/go v1.22.0 // Primary Language
\tgithub.com/gin-gonic/gin v1.9.1 // Low Latency HTTP API Framework
\tgithub.com/gofiber/fiber/v2 v2.52.0 // Express-inspired Go Framework
\tgithub.com/hibiken/asynq v0.24.1 // Distributed Async Worker Queue
\tgithub.com/redis/go-redis/v9 v9.5.0 // Caching & PubSub Locks
\tgithub.com/lib/pq v1.10.9 // PostgreSQL Relational Driver
\tgithub.com/google/generative-ai-go v0.8.0 // Gemini AI Log Anomaly Integration
)
`;

  const packageJsonContent = `{
  "name": "@peterpaul-akintoye/developer-profile",
  "version": "1.0.0",
  "type": "module",
  "dependencies": {
    "golang": "^1.22.0",
    "typescript": "^5.4.2",
    "nodejs": "^20.11.0",
    "@nestjs/core": "^10.3.0",
    "react": "^18.2.0",
    "postgresql": "^16.0.0",
    "redis": "^7.2.0",
    "docker": "^25.0.0",
    "aws-sdk": "^2.1500.0"
  }
}`;

  const handleCopy = () => {
    const textToCopy = activeFormat === 'go.mod' ? goModContent : packageJsonContent;
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const getCategoryIcon = (category: SkillCategory) => {
    switch (category) {
      case 'Languages':
        return <Code2 size={16} className="text-[#00ADD8]" />;
      case 'Backend & Architecture':
        return <Cpu size={16} className="text-[#3fb950]" />;
      case 'Frameworks & Runtimes':
        return <Server size={16} className="text-[#3fb950]" />;
      case 'Databases & Messaging':
        return <Database size={16} className="text-[#d29922]" />;
      case 'Tools & Cloud':
        return <Cloud size={16} className="text-[#a371f7]" />;
      default:
        return <Shield size={16} className="text-[#8b949e]" />;
    }
  };

  return (
    <div className="space-y-6">
      <div className="gh-card space-y-3 p-4 sm:p-6 bg-[#161b22] border border-[#30363d] rounded-xl shadow-md">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-[#30363d] pb-3">
          <div className="flex items-center gap-3">
            <Layers size={18} className="text-[#3fb950]" />
            <div>
              <h3 className="text-sm font-bold text-[#f0f6fc]">
                Dependency Manifest Simulation
              </h3>
              <p className="text-xs text-[#8b949e]">
                View Peterpaul's core technical stack formatted as a manifest configuration
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="bg-[#0d1117] border border-[#30363d] rounded-lg p-0.5 flex text-xs">
              <button
                onClick={() => setActiveFormat('go.mod')}
                className={`px-2.5 py-1 rounded-md font-mono transition-colors ${
                  activeFormat === 'go.mod'
                    ? 'bg-[#238636]/30 text-[#3fb950] font-bold border border-[#3fb950]/40'
                    : 'text-[#8b949e]'
                }`}
              >
                go.mod
              </button>
              <button
                onClick={() => setActiveFormat('package.json')}
                className={`px-2.5 py-1 rounded-md font-mono transition-colors ${
                  activeFormat === 'package.json'
                    ? 'bg-[#238636]/30 text-[#3fb950] font-bold border border-[#3fb950]/40'
                    : 'text-[#8b949e]'
                }`}
              >
                package.json
              </button>
            </div>

            <button onClick={handleCopy} className="gh-btn px-2.5 py-1 text-xs">
              {copied ? <Check size={14} className="text-[#3fb950]" /> : <Copy size={14} />}
              <span>{copied ? 'Copied' : 'Copy'}</span>
            </button>
          </div>
        </div>

        <pre className="code-block text-xs leading-relaxed overflow-x-auto p-4 bg-[#0d1117] border border-[#30363d] rounded-lg font-mono">
          {activeFormat === 'go.mod' ? goModContent : packageJsonContent}
        </pre>
      </div>

      <div className="space-y-6">
        {categories.map((cat) => {
          const categorySkills = skills.filter((s) => s.category === cat);
          if (categorySkills.length === 0) return null;

          return (
            <div key={cat} className="space-y-3">
              <h3 className="text-xs font-bold text-[#f0f6fc] flex items-center gap-2 uppercase tracking-wider">
                {getCategoryIcon(cat)} {cat}
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {categorySkills.map((skill) => (
                  <div
                    key={skill.name}
                    className="p-3.5 bg-[#161b22] border border-[#30363d] rounded-xl hover:border-[#3fb950] transition-all flex items-start justify-between gap-3 shadow-sm"
                  >
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <h4 className="text-xs font-bold text-[#f0f6fc]">{skill.name}</h4>
                        {skill.version && (
                          <span className="font-mono text-[10px] text-[#3fb950] bg-[#3fb950]/10 px-1.5 py-0.2 rounded border border-[#3fb950]/20">
                            {skill.version}
                          </span>
                        )}
                      </div>
                      {skill.description && (
                        <p className="mt-1 text-xs text-[#8b949e] leading-snug">
                          {skill.description}
                        </p>
                      )}
                    </div>

                    <span
                      className={`gh-badge text-[10px] flex-shrink-0 ${
                        skill.level === 'Expert'
                          ? 'gh-badge-primary'
                          : skill.level === 'Advanced'
                          ? 'gh-badge-primary'
                          : ''
                      }`}
                    >
                      {skill.level}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
