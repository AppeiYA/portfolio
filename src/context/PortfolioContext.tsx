import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import type { IPortfolioRepository } from '../core/repositories/IPortfolioRepository';
import { GitHubApiPortfolioRepository } from '../core/repositories/GitHubApiPortfolioRepository';
import type { UserProfile } from '../core/models/profile';
import type { Project } from '../core/models/project';
import type { Experience } from '../core/models/experience';
import type { Skill } from '../core/models/skill';
import type { ContributionDay, ActivityItem } from '../core/models/contribution';

import {
  peterpaulProfile,
  peterpaulProjects,
  peterpaulExperiences,
  peterpaulSkills,
  peterpaulActivities,
  generate2026Contributions
} from '../core/repositories/Data/peterpaulData';

interface PortfolioContextState {
  profile: UserProfile;
  projects: Project[];
  pinnedProjects: Project[];
  experiences: Experience[];
  skills: Skill[];
  contributions: ContributionDay[];
  totalContributions: number;
  selectedYear: string;
  setSelectedYear: (year: string) => void;
  activities: ActivityItem[];
  loading: boolean;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  selectedProject: Project | null;
  setSelectedProject: (project: Project | null) => void;
  isContactDrawerOpen: boolean;
  setIsContactDrawerOpen: (open: boolean) => void;
  isCommandPaletteOpen: boolean;
  setIsCommandPaletteOpen: (open: boolean) => void;
  starProject: (projectId: string) => void;
  starredProjects: Set<string>;
  refreshData: () => Promise<void>;
}

const PortfolioContext = createContext<PortfolioContextState | undefined>(undefined);

interface PortfolioProviderProps {
  children: React.ReactNode;
  repository?: IPortfolioRepository;
}

export const PortfolioProvider: React.FC<PortfolioProviderProps> = ({
  children,
  repository = new GitHubApiPortfolioRepository('AppeiYA')
}) => {
  // ZERO-WAITING INSTANT HYDRATION STATE
  const [profile, setProfile] = useState<UserProfile>(peterpaulProfile);
  const [projects, setProjects] = useState<Project[]>(peterpaulProjects);
  const [pinnedProjects, setPinnedProjects] = useState<Project[]>(
    peterpaulProjects.filter((p) => p.isPinned)
  );
  const [experiences, setExperiences] = useState<Experience[]>(peterpaulExperiences);
  const [skills, setSkills] = useState<Skill[]>(peterpaulSkills);
  const [contributions, setContributions] = useState<ContributionDay[]>(generate2026Contributions());
  const [totalContributions, setTotalContributions] = useState<number>(374);
  const [selectedYear, setSelectedYear] = useState<string>('2026'); // Default: 2026
  const [activities, setActivities] = useState<ActivityItem[]>(peterpaulActivities);
  const [loading] = useState<boolean>(false);

  const [activeTab, setActiveTab] = useState<string>('overview');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isContactDrawerOpen, setIsContactDrawerOpen] = useState<boolean>(false);
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState<boolean>(false);
  const [starredProjects, setStarredProjects] = useState<Set<string>>(
    new Set(['a-logger-service', 'ngwater-platform'])
  );

  // Silent Background Sync (Runs non-blockingly so app never waits on network)
  const syncBackgroundData = useCallback(async () => {
    try {
      const [profData, projData, pinnedData, expData, skillData, contribData, actData] =
        await Promise.all([
          repository.getProfile(),
          repository.getProjects(),
          repository.getPinnedProjects(),
          repository.getExperiences(),
          repository.getSkills(),
          repository.getContributions(selectedYear),
          repository.getActivities()
        ]);

      setProfile(profData);
      setProjects(projData);
      setPinnedProjects(pinnedData);
      setExperiences(expData);
      setSkills(skillData);
      setContributions(contribData.days);
      setTotalContributions(contribData.totalThisYear);
      setActivities(actData);
    } catch (err) {
      console.warn("Background API sync:", err);
    }
  }, [repository, selectedYear]);

  useEffect(() => {
    // Non-blocking background sync after mount
    const timer = setTimeout(() => {
      syncBackgroundData();
    }, 50);
    return () => clearTimeout(timer);
  }, [syncBackgroundData]);

  const starProject = (projectId: string) => {
    setStarredProjects((prev) => {
      const next = new Set(prev);
      if (next.has(projectId)) {
        next.delete(projectId);
      } else {
        next.add(projectId);
      }
      return next;
    });

    setProjects((prevProjects) =>
      prevProjects.map((p) => {
        if (p.id === projectId) {
          const isStarred = starredProjects.has(projectId);
          return {
            ...p,
            stars: isStarred ? p.stars - 1 : p.stars + 1
          };
        }
        return p;
      })
    );
  };

  return (
    <PortfolioContext.Provider
      value={{
        profile,
        projects,
        pinnedProjects,
        experiences,
        skills,
        contributions,
        totalContributions,
        selectedYear,
        setSelectedYear,
        activities,
        loading,
        activeTab,
        setActiveTab,
        selectedProject,
        setSelectedProject,
        isContactDrawerOpen,
        setIsContactDrawerOpen,
        isCommandPaletteOpen,
        setIsCommandPaletteOpen,
        starProject,
        starredProjects,
        refreshData: syncBackgroundData
      }}
    >
      {children}
    </PortfolioContext.Provider>
  );
};

export const usePortfolio = (): PortfolioContextState => {
  const context = useContext(PortfolioContext);
  if (!context) {
    throw new Error('usePortfolio must be used within a PortfolioProvider');
  }
  return context;
};
