import React from 'react';
import { Award, CheckCircle2, MessageSquare } from 'lucide-react';

export const AchievementsList: React.FC = () => {
  const achievements = [
    {
      id: "ach-1",
      number: 101,
      title: "2× Dean's Roll of Honour (First Class Honours) — University of Ibadan",
      author: "peterpaul-akintoye",
      status: "Closed as Completed",
      year: "2023 & 2024",
      labels: ["Academic Excellence", "Computer Science", "CGPA 3.83"],
      description: "Recognized for maintaining a First Class CGPA of 3.83 / 4.0 in Computer Science at Nigeria's premier University of Ibadan.",
      commentsCount: 12
    },
    {
      id: "ach-2",
      number: 102,
      title: "Clerk of the SRC & 3× Service Awards — NACOS Representative Council",
      author: "peterpaul-akintoye",
      status: "Closed as Completed",
      year: "2025",
      labels: ["Leadership", "SRC Clerk", "Legislative"],
      description: "Drafted official legislative communications, managed sitting minutes, and earned 2x Deputy Clerk Service Awards & 1x Clerk Service Award.",
      commentsCount: 8
    },
    {
      id: "ach-3",
      number: 103,
      title: "Certificate in Backend Development — TS Academy",
      author: "peterpaul-akintoye",
      status: "Closed as Completed",
      year: "2025 - 2026",
      labels: ["Certification", "Backend", "Golang"],
      description: "Completed comprehensive backend software engineering curriculum focusing on scalable Golang systems & cloud infrastructure.",
      commentsCount: 5
    },
    {
      id: "ach-4",
      number: 104,
      title: "Head Boy & 8 Distinctions — Kingsgate College",
      author: "peterpaul-akintoye",
      status: "Closed as Completed",
      year: "2021",
      labels: ["High School", "Distinctions", "Board Representative"],
      description: "Served as the representative of fellow students to the school board and achieved 8 distinctions in the West African Secondary School Certificate.",
      commentsCount: 6
    }
  ];

  return (
    <div className="space-y-4">
      <div className="p-4 bg-[#161b22] border border-[#30363d] rounded-md flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Award size={20} className="text-[#d29922]" />
          <div>
            <h2 className="text-sm font-bold text-[#f0f6fc]">
              Honors, Leadership & Academic Track Record
            </h2>
            <p className="text-xs text-[#8b949e]">
              Formatted as verified GitHub Issue resolutions
            </p>
          </div>
        </div>
        <span className="gh-badge gh-badge-success text-xs">100% Resolved</span>
      </div>

      <div className="space-y-3">
        {achievements.map((item) => (
          <div
            key={item.id}
            className="p-4 bg-[#161b22] border border-[#30363d] rounded-md hover:border-[#58a6ff] transition-all space-y-3"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-2.5">
                <CheckCircle2 size={18} className="text-[#a371f7] mt-0.5 flex-shrink-0" />
                <div>
                  <h3 className="text-sm font-bold text-[#f0f6fc] hover:text-[#58a6ff] cursor-pointer">
                    {item.title} <span className="text-[#8b949e] font-normal">#{item.number}</span>
                  </h3>
                  <p className="text-xs text-[#8b949e] mt-0.5">
                    Opened by <span className="text-[#c9d1d9]">{item.author}</span> • {item.year}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1 text-xs text-[#8b949e]">
                <MessageSquare size={14} />
                <span>{item.commentsCount}</span>
              </div>
            </div>

            <p className="text-xs text-[#c9d1d9] bg-[#0d1117] p-3 rounded border border-[#30363d] leading-relaxed">
              {item.description}
            </p>

            <div className="flex flex-wrap gap-1.5 pt-1">
              {item.labels.map((lbl) => (
                <span key={lbl} className="gh-badge text-[10px] bg-[#d29922]/15 text-[#d29922] border-[#d29922]/30">
                  {lbl}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
