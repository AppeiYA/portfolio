export interface SocialLink {
  platform: 'github' | 'linkedin' | 'email' | 'location' | 'phone';
  url: string;
  label: string;
  iconName: string;
}

export interface AchievementBadge {
  id: string;
  title: string;
  description: string;
  icon: string;
  issuer: string;
  year: string;
}

export interface UserProfile {
  name: string;
  username: string;
  avatarUrl: string;
  headline: string;
  bio: string;
  location: string;
  email: string;
  phone: string;
  university: string;
  degree: string;
  cgpa: string;
  statusMessage: string;
  statusEmoji: string;
  socials: SocialLink[];
  stats: {
    repositories: number;
    stars: number;
    followers: number;
    following: number;
    contributionsThisYear: number;
  };
  highlights: string[];
  badges: AchievementBadge[];
}
