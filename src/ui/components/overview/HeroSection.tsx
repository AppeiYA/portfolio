import React from 'react';
import { Mail, GraduationCap, Award, Cpu, Server, ExternalLink, ArrowRight, ChevronDown } from 'lucide-react';
import { usePortfolio } from '../../../context/PortfolioContext';

export const HeroSection: React.FC = () => {
  const { profile, setActiveTab, setIsContactDrawerOpen } = usePortfolio();

  if (!profile) return null;

  return (
    <section className="min-h-[calc(100vh-95px)] flex flex-col justify-between py-4 sm:py-6">
      {/* Full-Screen Hero Container */}
      <div className="relative flex-1 flex flex-col justify-center p-6 sm:p-12 lg:p-16 xl:p-20 bg-gradient-to-br from-[#161b22] via-[#0e2a1f] to-[#0d1117] border border-[#3fb950]/30 rounded-3xl shadow-2xl overflow-hidden transition-all my-auto">
        {/* Ambient Emerald Glow Orbs */}
        <div className="absolute -top-40 -right-40 w-[300px] sm:w-[500px] h-[300px] sm:h-[500px] bg-[#3fb950]/12 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-40 -left-40 w-[300px] sm:w-[500px] h-[300px] sm:h-[500px] bg-[#238636]/18 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 space-y-6 sm:space-y-10 max-w-6xl">
          {/* Availability Status Badge */}
          <div className="inline-flex items-center gap-2.5 px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full bg-[#3fb950]/10 border border-[#3fb950]/30 text-[11px] sm:text-xs font-bold text-[#3fb950] uppercase tracking-wider shadow-sm">
            <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-[#3fb950] animate-pulse flex-shrink-0" />
            <span>Available for Full-time & Distributed Roles</span>
          </div>

          {/* Main Title & Headline */}
          <div className="space-y-2 sm:space-y-4">
            <h1 className="text-3xl sm:text-5xl lg:text-6xl xl:text-7xl font-black text-[#f0f6fc] tracking-tight leading-[1.1]">
              Hi, I'm <span className="text-[#3fb950]">{profile.name}</span>
            </h1>
            <h2 className="text-lg sm:text-2xl lg:text-3xl font-extrabold text-[#c9d1d9] flex items-center gap-2 sm:gap-3 flex-wrap">
              <span>{profile.headline}</span>
              <span className="text-[11px] sm:text-sm font-semibold px-3 py-0.5 sm:py-1 rounded-full bg-[#3fb950]/15 text-[#3fb950] border border-[#3fb950]/30">
                Ibadan, Nigeria
              </span>
            </h2>
          </div>

          {/* Bio Description */}
          <p className="text-xs sm:text-base lg:text-lg text-[#9ca3af] max-w-4xl leading-relaxed font-normal">
            {profile.bio} Specializing in building high-throughput API-Worker architectures, asynchronous Redis worker queues, microservices, and AI log intelligence.
          </p>

          {/* Key Impact Metrics Grid */}
          <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 pt-2 sm:pt-4">
            <div className="p-4 sm:p-6 bg-[#0d1117]/90 border border-[#30363d] hover:border-[#3fb950]/50 rounded-2xl transition-all shadow-lg">
              <p className="text-[11px] sm:text-xs text-[#8b949e] flex items-center gap-1.5 font-bold uppercase tracking-wider">
                <GraduationCap size={15} className="text-[#3fb950]" /> Academic Standout
              </p>
              <p className="text-lg sm:text-2xl font-black text-[#f0f6fc] mt-1.5 sm:mt-2">3.83 / 4.0 CGPA</p>
              <p className="text-[11px] sm:text-xs text-[#3fb950] font-semibold mt-0.5 sm:mt-1">First Class Honours</p>
            </div>

            <div className="p-4 sm:p-6 bg-[#0d1117]/90 border border-[#30363d] hover:border-[#3fb950]/50 rounded-2xl transition-all shadow-lg">
              <p className="text-[11px] sm:text-xs text-[#8b949e] flex items-center gap-1.5 font-bold uppercase tracking-wider">
                <Server size={15} className="text-[#3fb950]" /> Core Stack
              </p>
              <p className="text-lg sm:text-2xl font-black text-[#f0f6fc] mt-1.5 sm:mt-2">Golang & TS</p>
              <p className="text-[11px] sm:text-xs text-[#8b949e] mt-0.5 sm:mt-1">Microservices & APIs</p>
            </div>

            <div className="p-4 sm:p-6 bg-[#0d1117]/90 border border-[#30363d] hover:border-[#3fb950]/50 rounded-2xl transition-all shadow-lg">
              <p className="text-[11px] sm:text-xs text-[#8b949e] flex items-center gap-1.5 font-bold uppercase tracking-wider">
                <Cpu size={15} className="text-[#3fb950]" /> Platform Scale
              </p>
              <p className="text-lg sm:text-2xl font-black text-[#f0f6fc] mt-1.5 sm:mt-2">500+ Users</p>
              <p className="text-[11px] sm:text-xs text-[#8b949e] mt-0.5 sm:mt-1">NGWater Monitoring</p>
            </div>

            <div className="p-4 sm:p-6 bg-[#0d1117]/90 border border-[#30363d] hover:border-[#3fb950]/50 rounded-2xl transition-all shadow-lg">
              <p className="text-[11px] sm:text-xs text-[#8b949e] flex items-center gap-1.5 font-bold uppercase tracking-wider">
                <Award size={15} className="text-[#3fb950]" /> Leadership
              </p>
              <p className="text-lg sm:text-2xl font-black text-[#f0f6fc] mt-1.5 sm:mt-2">SRC Clerk</p>
              <p className="text-[11px] sm:text-xs text-[#8b949e] mt-0.5 sm:mt-1">NACOS Representative Council</p>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-6 pt-2 sm:pt-4">
            <button
              onClick={() => setIsContactDrawerOpen(true)}
              className="gh-btn bg-gradient-to-r from-[#1b4b38] via-[#238636] to-[#2ea44f] text-white border-none px-6 sm:px-7 py-3 sm:py-3.5 text-xs sm:text-sm font-extrabold rounded-2xl shadow-xl hover:shadow-[#3fb950]/30 transition-all flex items-center justify-center gap-2.5 active:scale-95"
            >
              <Mail size={16} />
              <span>Get In Touch / Contact</span>
            </button>

            <button
              onClick={() => setActiveTab('projects')}
              className="gh-btn bg-[#161b22] text-[#f0f6fc] border-[#30363d] hover:border-[#3fb950] px-5 sm:px-6 py-3 sm:py-3.5 text-xs sm:text-sm font-bold rounded-2xl transition-all flex items-center justify-center gap-2"
            >
              <span>Explore Featured Systems Projects</span>
              <ArrowRight size={15} className="text-[#3fb950]" />
            </button>

            <a
              href="https://linkedin.com/in/peterpaul-akintoye-9416b0267"
              target="_blank"
              rel="noreferrer"
              className="gh-btn text-[#8b949e] hover:text-[#3fb950] px-4 sm:px-5 py-3 sm:py-3.5 text-xs sm:text-sm font-semibold transition-colors flex items-center justify-center gap-2"
            >
              <ExternalLink size={15} />
              <span>LinkedIn</span>
            </a>
          </div>
        </div>
      </div>

      {/* Animated Scroll Down Indicator */}
      <div className="pt-3 sm:pt-4 flex flex-col items-center justify-center gap-1.5 text-xs text-[#8b949e] opacity-75 hover:opacity-100 transition-opacity">
        <span className="font-semibold tracking-wider uppercase text-[9px] sm:text-[10px] text-center">Scroll down to explore case studies & activity</span>
        <ChevronDown size={18} className="text-[#3fb950] animate-bounce" />
      </div>
    </section>
  );
};
