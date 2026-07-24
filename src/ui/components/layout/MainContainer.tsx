import React from 'react';
import { usePortfolio } from '../../../context/PortfolioContext';
import { HeroSection } from '../overview/HeroSection';
import { PinnedRepos } from '../overview/PinnedRepos';
import { ContributionGraph } from '../overview/ContributionGraph';
import { ActivityFeed } from '../overview/ActivityFeed';
import { RepositoryList } from '../repositories/RepositoryList';
import { ExperienceTimeline } from '../experience/ExperienceTimeline';
import { SkillsPackageView } from '../skills/SkillsPackageView';
import { AchievementsList } from '../achievements/AchievementsList';

export const MainContainer: React.FC = () => {
  const { activeTab } = usePortfolio();

  return (
    <main id="main-content" className="flex-1 min-w-0 scroll-mt-24">
      {/* 1. Overview Tab View (Preserved in DOM for instant 0ms switching) */}
      <div className={activeTab === 'overview' ? 'block space-y-8' : 'hidden'}>
        <HeroSection />
        <PinnedRepos />
        <ActivityFeed />
        <div className="pt-4 border-t border-[#30363d]">
          <ContributionGraph />
        </div>
      </div>

      {/* 2. Projects Tab View */}
      <div className={activeTab === 'projects' ? 'block' : 'hidden'}>
        <RepositoryList />
      </div>

      {/* 3. Experience Tab View */}
      <div className={activeTab === 'experience' ? 'block' : 'hidden'}>
        <ExperienceTimeline />
      </div>

      {/* 4. Skills Tab View */}
      <div className={activeTab === 'skills' ? 'block' : 'hidden'}>
        <SkillsPackageView />
      </div>

      {/* 5. Achievements Tab View */}
      <div className={activeTab === 'achievements' ? 'block' : 'hidden'}>
        <AchievementsList />
      </div>
    </main>
  );
};
