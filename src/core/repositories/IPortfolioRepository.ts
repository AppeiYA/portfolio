import type { UserProfile } from '../models/profile';
import type { Project } from '../models/project';
import type { Experience } from '../models/experience';
import type { Skill } from '../models/skill';
import type { ContributionDay, ActivityItem } from '../models/contribution';

export interface IPortfolioRepository {
  getProfile(): Promise<UserProfile>;
  getProjects(): Promise<Project[]>;
  getPinnedProjects(): Promise<Project[]>;
  getProjectBySlug(slug: string): Promise<Project | null>;
  getExperiences(): Promise<Experience[]>;
  getSkills(): Promise<Skill[]>;
  getContributions(year?: string): Promise<{ days: ContributionDay[]; totalThisYear: number }>;
  getActivities(): Promise<ActivityItem[]>;
}
