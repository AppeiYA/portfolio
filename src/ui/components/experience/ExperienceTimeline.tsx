import React from 'react';
import { Tag, Calendar, MapPin, CheckCircle2 } from 'lucide-react';
import { usePortfolio } from '../../../context/PortfolioContext';

export const ExperienceTimeline: React.FC = () => {
  const { experiences } = usePortfolio();

  return (
    <div className="space-y-6">
      <div className="p-4 bg-[#161b22] border border-[#30363d] rounded-lg flex items-center justify-between gap-3 flex-wrap">
        <div className="flex items-center gap-3">
          <Tag size={20} className="text-[#3fb950]" />
          <div>
            <h2 className="text-sm font-bold text-[#f0f6fc]">Career Releases & Milestones</h2>
            <p className="text-xs text-[#8b949e]">
              Professional Backend & Engineering history formatted as release tags
            </p>
          </div>
        </div>
        <span className="gh-badge gh-badge-primary text-xs font-semibold">
          {experiences.length} Career Releases
        </span>
      </div>

      <div className="relative border-l-2 border-[#30363d] ml-3 sm:ml-8 pl-4 sm:pl-6 space-y-8">
        {experiences.map((exp) => (
          <div key={exp.id} className="relative group">
            <div className="absolute -left-[25px] sm:-left-[37px] top-1 bg-[#0d1117] p-1 sm:p-1.5 rounded-full border-2 border-[#3fb950]">
              <Tag size={13} className="text-[#3fb950]" />
            </div>

            <div className="gh-card space-y-3 p-4 sm:p-6 bg-[#161b22] border border-[#30363d] rounded-xl shadow-md">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#30363d] pb-3">
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-mono text-xs font-bold text-[#3fb950] px-2 py-0.5 bg-[#3fb950]/15 border border-[#3fb950]/30 rounded">
                      {exp.releaseTag}
                    </span>
                    <h3 className="text-base sm:text-lg font-bold text-[#f0f6fc]">{exp.role}</h3>
                    <span className="text-sm font-semibold text-[#3fb950]">@ {exp.company}</span>
                  </div>
                  <div className="flex items-center gap-3 sm:gap-4 text-xs text-[#8b949e] mt-1.5 flex-wrap">
                    <span className="flex items-center gap-1">
                      <Calendar size={13} /> {exp.period}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin size={13} /> {exp.location}
                    </span>
                    <span className="gh-badge text-[10px]">{exp.type}</span>
                  </div>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-[#c9d1d9] leading-relaxed italic">{exp.summary}</p>

              <div className="space-y-2 pt-2">
                <h4 className="text-xs font-semibold text-[#f0f6fc] flex items-center gap-1.5">
                  <CheckCircle2 size={14} className="text-[#3fb950]" /> Core Contributions & Metrics
                </h4>
                <ul className="space-y-2 text-xs sm:text-sm text-[#c9d1d9]">
                  {exp.responsibilities.map((resp, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 bg-[#0d1117] p-2.5 sm:p-3 rounded-lg border border-[#30363d] leading-relaxed">
                      <span className="text-[#3fb950] font-mono mt-0.5 flex-shrink-0">•</span>
                      <span>{resp}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-3 border-t border-[#30363d] flex flex-wrap gap-1.5">
                <span className="text-[11px] text-[#8b949e] mr-1 self-center">Stack:</span>
                {exp.technologies.map((tech) => (
                  <span key={tech} className="gh-badge text-[11px] bg-[#0d1117] text-[#3fb950] border-[#3fb950]/30">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
