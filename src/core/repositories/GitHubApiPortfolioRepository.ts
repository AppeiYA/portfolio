import type { IPortfolioRepository } from './IPortfolioRepository';
import type { UserProfile } from '../models/profile';
import type { Project } from '../models/project';
import type { Experience } from '../models/experience';
import type { Skill } from '../models/skill';
import type { ContributionDay, ActivityItem } from '../models/contribution';
import { peterpaulProfile, peterpaulProjects, peterpaulExperiences, peterpaulSkills, peterpaulActivities } from './Data/peterpaulData';

const CACHE_PREFIX = 'gh_portfolio_cache_appeiya_';
const CACHE_TTL = 10 * 60 * 1000; // 10 minutes cache TTL

function getCache<T>(key: string): T | null {
  try {
    const raw = localStorage.getItem(CACHE_PREFIX + key);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (Date.now() - parsed.timestamp > CACHE_TTL) return null;
    return parsed.data;
  } catch {
    return null;
  }
}

function setCache<T>(key: string, data: T): void {
  try {
    localStorage.setItem(
      CACHE_PREFIX + key,
      JSON.stringify({ timestamp: Date.now(), data })
    );
  } catch {
    // Ignore quota errors
  }
}

export class GitHubApiPortfolioRepository implements IPortfolioRepository {
  private username: string;

  constructor(username: string = 'AppeiYA') {
    this.username = username;
  }

  async getProfile(): Promise<UserProfile> {
    const cached = getCache<UserProfile>('profile');
    if (cached) return cached;

    try {
      const res = await fetch(`https://api.github.com/users/${this.username}`, {
        headers: { 'User-Agent': 'AppeiYA-Portfolio-App' }
      });
      if (!res.ok) throw new Error(`GitHub API returned status ${res.status}`);
      const ghUser = await res.json();

      const profile: UserProfile = {
        ...peterpaulProfile,
        name: ghUser.name || peterpaulProfile.name,
        username: ghUser.login || this.username,
        avatarUrl: ghUser.avatar_url || peterpaulProfile.avatarUrl,
        bio: ghUser.bio || peterpaulProfile.bio,
        location: ghUser.location || peterpaulProfile.location,
        stats: {
          repositories: ghUser.public_repos ?? peterpaulProfile.stats.repositories,
          stars: peterpaulProfile.stats.stars,
          followers: ghUser.followers ?? peterpaulProfile.stats.followers,
          following: ghUser.following ?? peterpaulProfile.stats.following,
          contributionsThisYear: peterpaulProfile.stats.contributionsThisYear
        }
      };

      setCache('profile', profile);
      return profile;
    } catch {
      return peterpaulProfile;
    }
  }

  async getProjects(): Promise<Project[]> {
    const cached = getCache<Project[]>('projects');
    if (cached) return cached;

    try {
      const res = await fetch(
        `https://api.github.com/users/${this.username}/repos?sort=updated&per_page=100`,
        { headers: { 'User-Agent': 'AppeiYA-Portfolio-App' } }
      );

      let fetchedProjects: Project[] = [];

      if (res.ok) {
        const ghRepos = await res.json();
        if (Array.isArray(ghRepos)) {
          fetchedProjects = ghRepos.map((repo: any) => {
            const resumeMatch = peterpaulProjects.find(
              (p) => p.slug.toLowerCase() === repo.name.toLowerCase() || p.id === repo.name.toLowerCase()
            );

            if (resumeMatch) {
              return {
                ...resumeMatch,
                stars: repo.stargazers_count ?? resumeMatch.stars,
                forks: repo.forks_count ?? resumeMatch.forks,
                updatedAt: repo.updated_at ? repo.updated_at.split('T')[0] : resumeMatch.updatedAt,
                githubUrl: repo.html_url
              };
            }

            return {
              id: repo.name,
              name: repo.name,
              slug: repo.name,
              description: repo.description || 'Public GitHub repository by AppeiYA',
              fullDescription: repo.description || 'Public GitHub repository by Peterpaul Emmanuel Akintoye (@AppeiYA)',
              readmeMarkdown: `# ${repo.name}\n\n${repo.description || 'No description provided.'}\n\n[View Repository on GitHub](${repo.html_url})`,
              language: repo.language || 'TypeScript',
              languageColor: repo.language === 'Go' ? '#00ADD8' : repo.language === 'TypeScript' ? '#3178C6' : '#e11d48',
              topics: repo.topics && repo.topics.length > 0 ? repo.topics : [repo.language?.toLowerCase() || 'github'],
              stars: repo.stargazers_count || 0,
              forks: repo.forks_count || 0,
              isPinned: false,
              isPrivate: repo.private || false,
              updatedAt: repo.updated_at ? repo.updated_at.split('T')[0] : '2026-03-01',
              createdAt: repo.created_at ? repo.created_at.split('T')[0] : '2025-01-01',
              githubUrl: repo.html_url,
              highlights: [`Live Repository: ${repo.name}`]
            };
          });
        }
      }

      const mergedMap = new Map<string, Project>();
      peterpaulProjects.forEach((p) => mergedMap.set(p.id.toLowerCase(), p));
      fetchedProjects.forEach((p) => mergedMap.set(p.id.toLowerCase(), p));

      const result = Array.from(mergedMap.values());
      setCache('projects', result);
      return result;
    } catch {
      return peterpaulProjects;
    }
  }

  async getPinnedProjects(): Promise<Project[]> {
    const projects = await this.getProjects();
    return projects.filter((p) => p.isPinned);
  }

  async getProjectBySlug(slug: string): Promise<Project | null> {
    const projects = await this.getProjects();
    return projects.find((p) => p.slug === slug || p.id === slug) || null;
  }

  async getExperiences(): Promise<Experience[]> {
    return peterpaulExperiences;
  }

  async getSkills(): Promise<Skill[]> {
    return peterpaulSkills;
  }

  /**
   * Fetches contribution map for a specific year (Default: 2026, Max 2 years back: 2026, 2025, 2024)
   */
  async getContributions(year: string = '2026'): Promise<{ days: ContributionDay[]; totalThisYear: number }> {
    const cacheKey = `contributions_${year}`;
    const cached = getCache<{ days: ContributionDay[]; totalThisYear: number }>(cacheKey);
    if (cached) return cached;

    try {
      const res = await fetch(`https://github-contributions-api.jogruber.de/v4/${this.username}?y=${year}`);
      if (!res.ok) throw new Error('Contribution API unavailable');
      const data = await res.json();
      const contributionsData = data.contributions || [];

      const days: ContributionDay[] = contributionsData.map((d: any) => ({
        date: d.date,
        count: d.count,
        level: d.level as 0 | 1 | 2 | 3 | 4
      }));

      const totalThisYear = data.total?.[year] ?? days.reduce((sum, d) => sum + d.count, 0);
      const result = { days, totalThisYear };
      setCache(cacheKey, result);
      return result;
    } catch {
      // Fallback matrix for specified year
      const days: ContributionDay[] = [];
      const startDate = new Date(`${year}-01-01T00:00:00Z`);
      const endDate = new Date(`${year}-12-31T00:00:00Z`);
      const cur = new Date(startDate);

      while (cur <= endDate) {
        const dStr = cur.toISOString().split('T')[0];
        days.push({ date: dStr, count: Math.floor(Math.random() * 6), level: Math.floor(Math.random() * 4) as any });
        cur.setUTCDate(cur.getUTCDate() + 1);
      }

      return { days, totalThisYear: year === '2026' ? 374 : year === '2025' ? 450 : 2 };
    }
  }

  async getActivities(): Promise<ActivityItem[]> {
    const cached = getCache<ActivityItem[]>('activities');
    if (cached) return cached;

    try {
      const res = await fetch(`https://api.github.com/users/${this.username}/events/public?per_page=10`, {
        headers: { 'User-Agent': 'AppeiYA-Portfolio-App' }
      });
      if (!res.ok) throw new Error('Public events API unavailable');
      const events = await res.json();

      if (!Array.isArray(events) || events.length === 0) throw new Error('No public events');

      const acts: ActivityItem[] = events.slice(0, 6).map((evt: any, idx: number) => {
        let type: 'commit' | 'pull_request' | 'release' | 'star' | 'issue' = 'commit';
        let title = `Activity on ${evt.repo?.name || 'GitHub'}`;

        if (evt.type === 'PushEvent') {
          type = 'commit';
          title = `pushed ${evt.payload?.commits?.length || 1} commit(s) to ${evt.repo?.name}`;
        } else if (evt.type === 'PullRequestEvent') {
          type = 'pull_request';
          title = `${evt.payload?.action} PR in ${evt.repo?.name}`;
        }

        return {
          id: evt.id || `act-${idx}`,
          type,
          title,
          repo: evt.repo?.name || 'AppeiYA/repo',
          timestamp: new Date(evt.created_at).toLocaleDateString(),
          details: evt.payload?.commits?.[0]?.message || `Action: ${evt.type}`
        };
      });

      setCache('activities', acts);
      return acts;
    } catch {
      return peterpaulActivities;
    }
  }
}
