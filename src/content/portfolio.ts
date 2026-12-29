export interface Technology {
  name: string;
  /** Logo file under /public/logos, taken from Devicon. */
  logo?: string;
  /** Short text for a technology with no official logo. */
  badge?: string;
}

export interface TechGroup {
  label: string;
  items: Technology[];
}

export type ProjectSize = 'feature' | 'medium' | 'compact';

export interface ProjectItem {
  name: string;
  type: string;
  summary: string;
  /** Card size on the journey line. Feature cards are the largest. */
  size: ProjectSize;
  /** Supplied screenshot under /public. Cards without one show a text card. */
  image?: string;
  /** Short description of the picture for screen readers. */
  imageAlt?: string;
  liveUrl?: string;
  liveLabel?: string;
  repoUrl?: string;
}

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  note?: string;
  link?: { url: string; label: string };
}

export interface AvaRow {
  from: string;
  to: string;
}

export interface AvaCase {
  intro: string;
  problem: string;
  fix: string;
  before: AvaRow[];
  after: AvaRow[];
}

const base = import.meta.env.BASE_URL || '/';

/** Build a path to a file in /public that also works under a sub-path. */
export function asset(path: string) {
  return `${base}${path.replace(/^\/+/, '')}`;
}

export const contact = {
  email: 'akintoyepeterpemmanuel@gmail.com',
  github: 'https://github.com/AppeiYA',
  linkedin: 'https://linkedin.com/in/peterpaul-akintoye-9416b0267',
  mailto:
    'mailto:akintoyepeterpemmanuel@gmail.com?subject=Request%20from%20your%20portfolio',
};

export const hero = {
  name: 'Peterpaul Emmanuel Akintoye',
  role: 'Software Engineer',
  line: 'I build reliable backends and the full-stack products around them.',
  badge: 'Open to backend and full-stack roles',
};

export const about = {
  summary:
    "I'm a software engineer and Computer Science student at the University of Ibadan. I work mostly on backends in Go, and also build full-stack features with TypeScript and React.",
};

export const techGroups: TechGroup[] = [
  {
    label: 'Languages',
    items: [
      { name: 'Go', logo: 'go.svg' },
      { name: 'TypeScript', logo: 'typescript.svg' },
      { name: 'JavaScript', logo: 'javascript.svg' },
      { name: 'Python', logo: 'python.svg' },
      { name: 'Java', logo: 'java.svg' },
    ],
  },
  {
    label: 'Frontend',
    items: [
      { name: 'React', logo: 'react.svg' },
      { name: 'Next.js', logo: 'nextjs.svg' },
      { name: 'Tailwind CSS', logo: 'tailwindcss.svg' },
      { name: 'HTML5', logo: 'html5.svg' },
      { name: 'CSS3', logo: 'css3.svg' },
    ],
  },
  {
    label: 'Backend',
    items: [
      { name: 'Node.js', logo: 'nodejs.svg' },
      { name: 'NestJS', logo: 'nestjs.svg' },
      { name: 'Express', logo: 'express.svg' },
      { name: 'Gin', badge: 'Gin' },
      { name: 'Fiber', logo: 'fiber.svg' },
      { name: 'Spring Boot', logo: 'spring.svg' },
    ],
  },
  {
    label: 'Data and messaging',
    items: [
      { name: 'PostgreSQL', logo: 'postgresql.svg' },
      { name: 'MySQL', logo: 'mysql.svg' },
      { name: 'MongoDB', logo: 'mongodb.svg' },
      { name: 'Redis', logo: 'redis.svg' },
      { name: 'Asynq', badge: 'Asynq' },
    ],
  },
  {
    label: 'Cloud and tools',
    items: [
      { name: 'AWS', logo: 'aws.svg' },
      { name: 'Docker', logo: 'docker.svg' },
      { name: 'Nginx', logo: 'nginx.svg' },
      { name: 'Git', logo: 'git.svg' },
      { name: 'GitHub', logo: 'github.svg' },
      { name: 'GitHub Actions', logo: 'github-actions.svg' },
      { name: 'OpenTelemetry', logo: 'opentelemetry.svg' },
    ],
  },
];

// The main logos come first in the About me row. The rest follow in group order.
const MAIN_TECH = ['Go', 'TypeScript', 'React', 'Node.js', 'PostgreSQL', 'AWS'];

const allTech = techGroups.flatMap((group) => group.items);
const techByName = new Map(allTech.map((item) => [item.name, item] as const));

export const aboutTech: Technology[] = [
  ...MAIN_TECH.map((name) => techByName.get(name)).filter(
    (item): item is Technology => item !== undefined,
  ),
  ...allTech.filter((item) => !MAIN_TECH.includes(item.name)),
];

export const projects: ProjectItem[] = [
  {
    name: '24HR Truck Services',
    type: 'Full-stack · AI · Live',
    size: 'feature',
    summary:
      "Team project. I worked on AVA, the company's AI assistant, and its response engineering. I fixed bugs in AI calls with clients and in the callback feature. I also worked on AVA chatbot rendering.",
    liveUrl: 'https://www.24hrtruckfix.com/',
    liveLabel: '24hrtruckfix.com',
  },
  {
    name: 'Rayonner Travels',
    type: 'Backend · Live',
    size: 'feature',
    summary:
      'I worked as a junior backend engineer at BethelLabs. I fixed wallet creation bugs and helped fix a bug in search by code and location. I also worked with escrows.',
    liveUrl: 'https://rayonnertravels.com/',
    liveLabel: 'rayonnertravels.com',
  },
  {
    name: 'SAGE',
    type: 'Backend · Go · Security (SIEM)',
    size: 'medium',
    summary: 'An event-driven SIEM security platform built in Go, under NDA.',
  },
  {
    name: 'Attendance system',
    type: 'Backend · System design · In progress',
    size: 'medium',
    summary: 'Go, PostgreSQL and tenant isolation. A system design case study.',
    repoUrl: 'https://github.com/AppeiYA/attendance-system',
  },
  {
    name: 'premark',
    type: 'Backend · Go · Hackathon',
    size: 'compact',
    summary:
      'A rule-based smart buyer for PreStocks tokens. It signals when a token trades far enough below its mark price and passes safety checks.',
    repoUrl: 'https://github.com/AppeiYA/premark',
  },
  {
    name: 'x-parity',
    type: 'Developer tool · Go · CLI',
    size: 'compact',
    summary:
      'A Go command-line tool that captures environment details and compares them to find differences between machines.',
    repoUrl: 'https://github.com/AppeiYA/x-parity',
  },
];

export const avaCase: AvaCase = {
  intro:
    'AVA is the AI assistant of 24HR Truck Services, a truck repair and roadside help business. People can chat with it, and it also handles calls with clients.',
  problem:
    "Sometimes AVA took too long, and the request timed out. Other times, a question it wasn't allowed to handle got a confusing standard reply.",
  fix:
    "Slow work now becomes a background task, so the request doesn't sit waiting. Errors are now clearly defined.",
  before: [
    {
      from: 'A question AVA is not allowed to handle',
      to: 'A confusing standard reply',
    },
    {
      from: 'A request that takes too long',
      to: 'The request times out',
    },
  ],
  after: [
    {
      from: 'A question AVA is not allowed to handle',
      to: 'A clear error message',
    },
    {
      from: 'Slow work',
      to: 'Becomes a background task, so the request is not kept waiting',
    },
  ],
};

export const experience: ExperienceItem[] = [
  {
    company: 'Camie',
    role: 'Fullstack Engineer',
    period: 'June 2026 to present',
    note: 'Remote',
  },
  {
    company: 'Traceworka',
    role: 'Software Engineering Intern',
    period: 'July 2026 to present',
  },
  {
    company: 'BethelLabs',
    role: 'Junior Backend Developer / Backend Intern',
    period: 'July 2025 to July 2026',
    note: 'Remote',
  },
  {
    company: 'Sheda House',
    role: 'Backend Engineering Intern',
    period: 'Jan 2026 to Mar 2026',
  },
  {
    company: 'Yemi Pidan & Co',
    role: 'Full Stack Development Intern',
    period: 'April 2025 to June 2025',
    link: {
      url: 'https://relatale-real-estate.netlify.app/',
      label: 'relatale-real-estate.netlify.app',
    },
  },
];
