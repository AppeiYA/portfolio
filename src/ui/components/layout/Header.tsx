import React, { useState } from 'react';
import {
  BookOpen,
  FolderGit2,
  Briefcase,
  Layers,
  Award,
  Mail,
  ArrowUpRight,
  Menu,
  X
} from 'lucide-react';
import { usePortfolio } from '../../../context/PortfolioContext';

export const Header: React.FC = () => {
  const {
    projects,
    experiences,
    skills,
    activeTab,
    setActiveTab,
    setIsContactDrawerOpen
  } = usePortfolio();

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);

  const navTabs = [
    { id: 'overview', label: 'Overview', icon: BookOpen, count: null },
    { id: 'projects', label: 'Projects', icon: FolderGit2, count: projects.length },
    { id: 'experience', label: 'Experience', icon: Briefcase, count: experiences.length },
    { id: 'skills', label: 'Skills & Stack', icon: Layers, count: skills.length },
    { id: 'achievements', label: 'Achievements', icon: Award, count: 5 }
  ];

  const handleTabChange = (tabId: string) => {
    setActiveTab(tabId);
    setIsMobileMenuOpen(false);

    // Overview regards the top of the whole page (profile photo & contact card) as top; other tabs scroll to main-content
    setTimeout(() => {
      if (tabId === 'overview') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        const mainEl = document.getElementById('main-content');
        if (mainEl) {
          const yOffset = -80; // Offset for sticky header bar
          const y = mainEl.getBoundingClientRect().top + window.pageYOffset + yOffset;
          window.scrollTo({ top: y, behavior: 'smooth' });
        }
      }
    }, 50);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#161b22]/95 backdrop-blur-md border-b border-[#30363d] w-full px-4 sm:px-8 lg:px-16 xl:px-24 py-3.5 sm:py-4 shadow-lg transition-all">
      <div className="flex items-center justify-between gap-4 w-full max-w-[1700px] mx-auto relative">
        {/* Logo */}
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            handleTabChange('overview');
          }}
          className="font-black text-xl sm:text-2xl tracking-tight text-[#3fb950] hover:text-[#2ea44f] transition-all flex-shrink-0 flex items-center gap-1.5"
          title="Appei YA Portfolio"
        >
          <span>Appei YA</span>
          <span className="w-1.5 h-1.5 rounded-full bg-[#3fb950]" />
        </a>

        {/* DESKTOP NAV TABS (md and larger screens) */}
        <nav className="hidden md:flex items-center gap-2 py-1 min-w-0">
          {navTabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => handleTabChange(tab.id)}
                title={tab.label}
                className={`flex items-center gap-2 px-3.5 py-2 text-xs font-semibold rounded-lg transition-all whitespace-nowrap ${
                  isActive
                    ? 'bg-[#238636]/20 text-[#f0f6fc] border border-[#3fb950]/50 shadow-sm'
                    : 'text-[#8b949e] hover:text-[#c9d1d9] hover:bg-[#21262d]'
                }`}
              >
                <Icon size={15} className={isActive ? 'text-[#3fb950]' : 'text-[#8b949e]'} />
                <span>{tab.label}</span>
                {tab.count !== null && (
                  <span
                    className={`px-1.5 py-0.2 rounded-full text-[10px] font-medium ${
                      isActive ? 'bg-[#238636] text-white' : 'bg-[#21262d] text-[#8b949e]'
                    }`}
                  >
                    {tab.count}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* DESKTOP CONTACT BUTTON (md and larger screens) */}
        <div className="hidden md:flex items-center gap-3 flex-shrink-0">
          <button
            onClick={() => setIsContactDrawerOpen(true)}
            className="group relative inline-flex items-center gap-2 px-4 py-2 text-xs font-bold text-white bg-gradient-to-r from-[#1b4b38] via-[#238636] to-[#2ea44f] rounded-lg shadow-md hover:shadow-[#3fb950]/25 border border-[#3fb950]/40 hover:border-[#3fb950] transition-all duration-200 active:scale-95 whitespace-nowrap"
            title="Contact Peterpaul"
          >
            <Mail size={14} className="text-white group-hover:rotate-12 transition-transform" />
            <span>Contact Me</span>
            <ArrowUpRight size={13} className="text-white/80 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>

        {/* MOBILE HAMBURGER BUTTON (Just for small screens: < md) */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="flex md:hidden items-center justify-center p-2 text-[#8b949e] hover:text-[#f0f6fc] hover:bg-[#21262d] rounded-lg border border-[#30363d] transition-colors"
          title="Toggle Mobile Menu"
          aria-label="Toggle Navigation Menu"
        >
          {isMobileMenuOpen ? <X size={20} className="text-[#3fb950]" /> : <Menu size={20} />}
        </button>
      </div>

      {/* MOBILE HAMBURGER DROPDOWN MENU (< md screens) */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-[#161b22] border-b border-[#30363d] p-4 space-y-2 shadow-2xl animate-fadeIn z-50">
          <div className="flex flex-col gap-1.5">
            {navTabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => handleTabChange(tab.id)}
                  className={`flex items-center justify-between px-4 py-3 text-xs font-bold rounded-xl transition-all ${
                    isActive
                      ? 'bg-[#238636]/20 text-[#f0f6fc] border border-[#3fb950]/50 shadow-sm'
                      : 'text-[#8b949e] hover:text-[#c9d1d9] hover:bg-[#21262d]'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Icon size={16} className={isActive ? 'text-[#3fb950]' : 'text-[#8b949e]'} />
                    <span>{tab.label}</span>
                  </div>

                  {tab.count !== null && (
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                        isActive ? 'bg-[#238636] text-white' : 'bg-[#21262d] text-[#8b949e]'
                      }`}
                    >
                      {tab.count}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Contact Me Button inside Mobile Menu */}
          <div className="pt-2 border-t border-[#30363d]">
            <button
              onClick={() => {
                setIsContactDrawerOpen(true);
                setIsMobileMenuOpen(false);
              }}
              className="w-full flex items-center justify-center gap-2 py-3 px-4 text-xs font-extrabold text-white bg-gradient-to-r from-[#1b4b38] via-[#238636] to-[#2ea44f] rounded-xl shadow-md border border-[#3fb950]/40 active:scale-95 transition-all"
            >
              <Mail size={15} />
              <span>Contact Me</span>
              <ArrowUpRight size={14} />
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
