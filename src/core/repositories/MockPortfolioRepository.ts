import type { IPortfolioRepository } from './IPortfolioRepository';
import type { UserProfile } from '../models/profile';
import type { Project } from '../models/project';
import type { Experience } from '../models/experience';
import type { Skill } from '../models/skill';
import type { ContributionDay, ActivityItem } from '../models/contribution';

import {
  peterpaulProfile,
  peterpaulProjects,
  peterpaulExperiences,
  peterpaulSkills,
  peterpaulActivities
} from './Data/peterpaulData';

export class MockPortfolioRepository implements IPortfolioRepository {
  async getProfile(): Promise<UserProfile> {
    return peterpaulProfile;
  }

  async getProjects(): Promise<Project[]> {
    return peterpaulProjects;
  }

  async getPinnedProjects(): Promise<Project[]> {
    return peterpaulProjects.filter((p) => p.isPinned);
  }

  async getProjectBySlug(slug: string): Promise<Project | null> {
    return peterpaulProjects.find((p) => p.slug === slug || p.id === slug) || null;
  }

  async getExperiences(): Promise<Experience[]> {
    return peterpaulExperiences;
  }

  async getSkills(): Promise<Skill[]> {
    return peterpaulSkills;
  }

  async getContributions(): Promise<{ days: ContributionDay[]; totalThisYear: number }> {
    const days: ContributionDay[] = [];
    const today = new Date();
    
    for (let i = 365; i >= 0; i--) {
      const d = new Date(today);
      d.setDate(d.getDate() - i);
      const dateStr = d.toISOString().split('T')[0];

      const dayOfWeek = d.getDay();
      let count = 0;
      const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;
      
      const rand = Math.random();
      if (!isWeekend && rand > 0.3) {
        count = Math.floor(Math.random() * 12) + 1;
      } else if (isWeekend && rand > 0.6) {
        count = Math.floor(Math.random() * 5);
      }

      let level: 0 | 1 | 2 | 3 | 4 = 0;
      if (count > 0 && count <= 3) level = 1;
      else if (count > 3 && count <= 6) level = 2;
      else if (count > 6 && count <= 9) level = 3;
      else if (count > 9) level = 4;

      days.push({ date: dateStr, count, level });
    }

    const totalThisYear = days.reduce((sum, day) => sum + day.count, 0);

    return { days, totalThisYear };
  }

  async getActivities(): Promise<ActivityItem[]> {
    return peterpaulActivities;
  }
}
