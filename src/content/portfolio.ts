export interface Technology {
  name: string;
  /** Logo file under /public/logos, taken from Devicon. */
  logo?: string;
  /** True for dark logos that need a light tile behind them on navy. */
  lightTile?: boolean;
  /** Short text for a technology with no official logo. */
  badge?: string;
}

export interface TechGroup {
  label: string;
  items: Technology[];
}

export interface ProjectItem {
  name: string;
  type: string;
  summary: string;
  /** Supplied screenshot under /public. Cards without one show a compact text card. */
  image?: string;
  /** Short description of the picture for screen readers. */
  imageAlt?: string;
  liveUrl?: string;
  liveLabel?: string;
  repoUrl?: string;
}

export interface ExperienceItem {
  company: string;
  initials: string;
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
  title: string;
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
  stack:
    'On the backend I work with Go and Node.js, and on the front with React, Next.js and TypeScript. I also use PostgreSQL, Redis, MongoDB, Docker and AWS.',
};

export const techGroups: TechGroup[] = [
  {
    label: 'Languages',
    items: [
      { name: 'Go', logo: 'go.svg', lightTile: true },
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
      { name: 'Next.js', logo: 'nextjs.svg', lightTile: true },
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
      { name: 'Express', logo: 'express.svg', lightTile: true },
      { name: 'Gin', badge: 'Gin' },
      { name: 'Fiber', logo: 'fiber.svg', lightTile: true },
      { name: 'Spring Boot', logo: 'spring.svg', lightTile: true },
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
      { name: 'AWS', logo: 'aws.svg', lightTile: true },
      { name: 'Docker', logo: 'docker.svg', lightTile: true },
      { name: 'Nginx', logo: 'nginx.svg' },
      { name: 'Git', logo: 'git.svg' },
      { name: 'GitHub', logo: 'github.svg', lightTile: true },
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
    summary:
      'Team project. I worked on AVA AI response engineering. I fixed bugs in AI calls with clients and in the callback feature. I also worked on AVA chatbot rendering.',
    liveUrl: 'https://www.24hrtruckfix.com/',
    liveLabel: '24hrtruckfix.com',
  },
  {
    name: 'Rayonner Travels',
    type: 'Backend · Live',
    summary:
      'I worked as a junior backend engineer at BethelLabs. I fixed wallet creation bugs and helped fix a bug in search by code and location. I also worked with escrows.',
    liveUrl: 'https://rayonnertravels.com/',
    liveLabel: 'rayonnertravels.com',
  },
  {
    name: 'SAGE',
    type: 'Backend · Go · Security (SIEM)',
    summary: 'An event-driven SIEM security platform built in Go, under NDA.',
  },
  {
    name: 'Attendance system',
    type: 'Backend · System design · In progress',
    summary: 'Go, PostgreSQL and tenant isolation. A system design case study.',
    repoUrl: 'https://github.com/AppeiYA/attendance-system',
  },
  {
    name: 'premark',
    type: 'Backend · Go · Hackathon',
    summary:
      'A rule-based smart buyer for PreStocks tokens. It signals when a token trades far enough below its mark price and passes safety checks.',
    repoUrl: 'https://github.com/AppeiYA/premark',
  },
  {
    name: 'x-parity',
    type: 'Developer tool · Go · CLI',
    summary:
      'A Go command-line tool that captures environment details and compares them to find differences between machines.',
    repoUrl: 'https://github.com/AppeiYA/x-parity',
  },
];

export const avaCase: AvaCase = {
  title: 'AVA: a job instead of a held request',
  before: [
    {
      from: 'Query the AI was not allowed to handle',
      to: 'Template reply users could not understand',
    },
    {
      from: 'Request waits for the AI response',
      to: 'Timeout',
    },
  ],
  after: [
    {
      from: 'Query the AI was not allowed to handle',
      to: 'Errors are clearly defined',
    },
    {
      from: 'Request',
      to: 'A job is created instead of holding the request open',
    },
  ],
};

export const experience: ExperienceItem[] = [
  {
    company: 'Camie',
    initials: 'C',
    role: 'Fullstack Engineer',
    period: 'June 2026 to present',
    note: 'Remote',
  },
  {
    company: 'Traceworka',
    initials: 'T',
    role: 'Software Engineering Intern',
    period: 'July 2026 to present',
  },
  {
    company: 'BethelLabs',
    initials: 'B',
    role: 'Junior Backend Developer / Backend Intern',
    period: 'July 2025 to July 2026',
    note: 'Remote',
  },
  {
    company: 'Sheda House',
    initials: 'S',
    role: 'Backend Engineering Intern',
    period: 'Jan 2026 to Mar 2026',
  },
  {
    company: 'Yemi Pidan & Co',
    initials: 'Y',
    role: 'Full Stack Development Intern',
    period: 'April 2025 to June 2025',
    link: {
      url: 'https://relatale-real-estate.netlify.app/',
      label: 'relatale-real-estate.netlify.app',
    },
  },
];
