import React from 'react';
import { MapPin, Mail, Globe, CheckCircle, ShieldCheck } from 'lucide-react';
import { usePortfolio } from '../../../context/PortfolioContext';

export const Sidebar: React.FC = () => {
  const { profile, setIsContactDrawerOpen } = usePortfolio();

  if (!profile) return null;

  return (
    <aside className="w-full space-y-6">
      {/* Profile Header Card (Responsive Layout for Mobile, Tablet & Desktop) */}
      <div className="flex flex-col sm:flex-row lg:flex-col items-center sm:items-start lg:items-start gap-5 sm:gap-6 bg-[#161b22] lg:bg-transparent p-5 sm:p-6 lg:p-0 border border-[#30363d] lg:border-none rounded-2xl">
        <div className="relative group flex-shrink-0">
          <img
            src={profile.avatarUrl}
            alt={profile.name}
            className="w-32 h-32 sm:w-40 sm:h-40 lg:w-60 lg:h-60 rounded-full border-2 border-[#30363d] group-hover:border-[#3fb950] transition-all object-cover shadow-xl"
          />
          <div className="absolute bottom-1 right-1 sm:bottom-2 sm:right-2 bg-[#161b22] p-1.5 rounded-full border border-[#30363d] text-[#3fb950]">
            <CheckCircle size={16} className="sm:w-5 sm:h-5" />
          </div>
        </div>

        <div className="space-y-3 flex-1 w-full text-center sm:text-left lg:text-left">
          <div className="space-y-1">
            <h1 className="text-lg sm:text-xl lg:text-2xl font-black text-[#f0f6fc] tracking-tight flex items-center justify-center sm:justify-start lg:justify-start gap-1.5 flex-wrap">
              <span>{profile.name}</span>
              <ShieldCheck size={18} className="text-[#3fb950] flex-shrink-0" />
            </h1>
            <p className="text-xs sm:text-sm text-[#8b949e] font-mono">@{profile.username}</p>
          </div>

          <p className="text-xs sm:text-sm text-[#c9d1d9] leading-relaxed">
            {profile.bio}
          </p>

          {/* Contact CTA */}
          <button
            onClick={() => setIsContactDrawerOpen(true)}
            className="w-full gh-btn gh-btn-primary py-2.5 text-xs font-bold justify-center rounded-xl shadow-sm"
          >
            <Mail size={14} />
            <span>Contact Me</span>
          </button>

          {/* Contact Info List */}
          <div className="w-full space-y-2 pt-3 border-t border-[#30363d] text-xs text-[#8b949e]">
            <div className="flex items-center justify-center sm:justify-start gap-2">
              <MapPin size={14} className="text-[#8b949e] flex-shrink-0" />
              <span>{profile.location}</span>
            </div>

            <div className="flex items-center justify-center sm:justify-start gap-2">
              <Mail size={14} className="text-[#8b949e] flex-shrink-0" />
              <a href={`mailto:${profile.email}`} className="hover:text-[#3fb950] truncate">
                {profile.email}
              </a>
            </div>

            {profile.socials &&
              profile.socials.map((soc) => (
                <div key={soc.label} className="flex items-center justify-center sm:justify-start gap-2">
                  <Globe size={14} className="text-[#8b949e] flex-shrink-0" />
                  <a
                    href={soc.url}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-[#3fb950] truncate"
                  >
                    {soc.label}: {soc.url.replace('https://', '')}
                  </a>
                </div>
              ))}
          </div>

          {/* Core Achievements Badges */}
          <div className="w-full pt-3 border-t border-[#30363d] space-y-2">
            <h4 className="text-xs font-bold text-[#f0f6fc] uppercase tracking-wider">
              Achievements & Honours
            </h4>
            <div className="flex flex-wrap justify-center sm:justify-start gap-1.5">
              <span className="gh-badge gh-badge-primary">CGPA 3.83/4.0</span>
              <span className="gh-badge">First Class</span>
              <span className="gh-badge">2x Dean's List</span>
              <span className="gh-badge">SRC Clerk</span>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
};
