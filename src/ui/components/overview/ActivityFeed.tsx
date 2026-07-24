import React from 'react';
import { GitCommit, GitPullRequest, Tag, CheckCircle2 } from 'lucide-react';
import { usePortfolio } from '../../../context/PortfolioContext';
import type { ActivityItem } from '../../../core/models/contribution';

export const ActivityFeed: React.FC = () => {
  const { activities } = usePortfolio();

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'commit':
        return <GitCommit size={14} className="text-[#e11d48]" />;
      case 'pull_request':
        return <GitPullRequest size={14} className="text-[#a371f7]" />;
      case 'release':
        return <Tag size={14} className="text-[#3fb950]" />;
      case 'issue':
        return <CheckCircle2 size={14} className="text-[#d29922]" />;
      default:
        return <GitCommit size={14} className="text-[#8b949e]" />;
    }
  };

  return (
    <section className="space-y-3">
      <h3 className="text-xs font-semibold text-[#f0f6fc]">Contribution Activity</h3>

      <div className="relative border-l border-[#30363d] ml-3 pl-4 space-y-4">
        {activities.map((act: ActivityItem) => (
          <div key={act.id} className="relative group">
            <div className="absolute -left-[23px] top-0.5 bg-[#0d1117] p-0.5 rounded-full border border-[#30363d]">
              {getActivityIcon(act.type)}
            </div>

            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-xs text-[#c9d1d9]">
                  <span className="font-medium text-[#f0f6fc]">{act.title}</span>
                </p>
                <p className="text-[11px] text-[#e11d48] font-mono hover:underline cursor-pointer">
                  {act.repo}
                </p>
                {act.details && (
                  <p className="mt-1 text-xs text-[#8b949e] font-mono bg-[#161b22] p-2 rounded border border-[#30363d]">
                    {act.details}
                  </p>
                )}
              </div>
              <span className="text-[10px] text-[#8b949e] whitespace-nowrap">{act.timestamp}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
