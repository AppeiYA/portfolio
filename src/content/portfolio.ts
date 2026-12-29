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
  /** Panel size in the horizontal projects rail. Feature panels are the largest. */
  size: ProjectSize;
  /** Supplied screenshot under /public. Panels without one show text only. */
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
  /** Start month, used only to sort the commit-history timeline. */
  start: string;
  note?: string;
  link?: { url: string; label: string };
}

export interface EducationItem {
  institution: string;
  programme: string;
  period: string;
}

export interface HistoryEntry {
  period: string;
  role: string;
  org: string;
  kind: 'work' | 'education';
  note?: string;
}

export interface ChapterLink {
  id: string;
  number: string;
  label: string;
}

const base = import.meta.env.BASE_URL || '/';

/** Build a path to a file in /public that also works under a sub-path. */
export function asset(path: string) {
  return `${base}${path.replace(/^\/+/, '')}`;
}

export const chapters: ChapterLink[] = [
  { id: 'hero', number: '01', label: 'Start' },
  { id: 'about', number: '02', label: 'About me' },
  { id: 'start', number: '03', label: 'How I started' },
  { id: 'skills', number: '04', label: 'Skills' },
  { id: 'projects', number: '05', label: 'Projects' },
  { id: 'premark', number: '06', label: 'Behind the scenes' },
  { id: 'system', number: '07', label: 'System design' },
  { id: 'how', number: '08', label: 'How I work' },
  { id: 'experience', number: '09', label: 'Experience' },
  { id: 'contact', number: '10', label: 'Contact' },
];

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
      'An AI-powered truck repair and roadside help service. I contributed to both the backend and frontend.',
    liveUrl: 'https://www.24hrtruckfix.com/',
    liveLabel: '24hrtruckfix.com',
  },
  {
    name: 'Rayonner Travels',
    type: 'Backend · Live',
    size: 'feature',
    summary:
      'A travel booking platform. I worked on its backend as a junior engineer at BethelLabs.',
    liveUrl: 'https://rayonnertravels.com/',
    liveLabel: 'rayonnertravels.com',
  },
  {
    name: 'SAGE',
    type: 'Backend · Go · Security (SIEM)',
    size: 'medium',
    summary: 'A security monitoring (SIEM) platform. I worked on its Go backend.',
  },
  {
    name: 'Requisition API',
    type: 'Backend · Go',
    size: 'medium',
    summary:
      "An API for requests that need approval at several stages before they're completed.",
  },
  {
    name: 'Attendance system',
    type: 'Backend · System design · In progress',
    size: 'medium',
    summary: 'Go, PostgreSQL and tenant isolation. A system design case study.',
    repoUrl: 'https://github.com/AppeiYA/attendance-system',
  },
  {
    name: 'Consultation platform',
    type: 'Backend · Personal project',
    size: 'medium',
    summary:
      'A real-time consultation platform API using Clean Architecture, Redis and background workers.',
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

export const premarkStory = {
  rule: "Tell me when ANTHROPIC trades 2% or more below its mark price, with a $50 buy.",
  before: 'The rule is saved. premark checks it on every scan.',
  after:
    'A token is far enough below its mark price and every safety check passed. Here is a swap link; you sign the transaction yourself.',
  steps: [
    {
      title: "It watches a token's price",
      text: 'On every scan (default 60 seconds), premark pulls the PreStocks tokens and compares each price with its mark price.',
    },
    {
      title: 'It checks if the price is far enough below the mark price',
      text: 'First it checks the reported discount against your rule. Then it pulls a live executable quote from Jupiter and checks the price you would really pay.',
    },
    {
      title: 'It runs safety checks',
      text: 'Stale data, a gap between the reported price and the live quote, price impact that is too high, or an executable price that is worse than it looked.',
    },
    {
      title: 'It signals a buy opportunity',
      text: 'When every check passes, it notifies you and gives you a swap link. You sign the transaction yourself. premark never holds keys or funds.',
    },
  ],
};

export interface BlueprintNode {
  id: string;
  title: string;
  detail: string;
  prevents: string;
}

export const blueprint = {
  status: 'In progress',
  nodes: [
    {
      id: 'request',
      title: 'Request',
      detail:
        'A branch or department request carries a tenant-user bearer token. The client does not send a tenant ID.',
      prevents: 'A client picking another tenant by changing the request.',
    },
    {
      id: 'membership',
      title: 'Membership check',
      detail:
        'The token is checked for an active tenant and an active membership. The session must still be active in Redis.',
      prevents: 'Access for an inactive membership, an inactive tenant or an ended session.',
    },
    {
      id: 'rls',
      title: 'Row-level security',
      detail:
        'PostgreSQL row-level security matches each row to the tenant set by the request. The runtime role does not own tables and cannot bypass RLS.',
      prevents: "Reading or writing another tenant's rows through the runtime database role.",
    },
    {
      id: 'shared',
      title: 'Shared tables',
      detail:
        'Tenants share the same tables. Branches and departments carry a tenant_id and the same RLS policy. Users and memberships are global tables and have no tenant policy.',
      prevents: "One tenant's rows showing up in another tenant's queries on the same table.",
    },
  ] satisfies BlueprintNode[],
};

export const howIWork =
  "A task can be done alone, but it's done best as a team. Building a system is largely about understanding, and clearing up misunderstanding.";

export const experience: ExperienceItem[] = [
  {
    company: 'Camie',
    role: 'Fullstack Engineer',
    period: 'June 2026 to present',
    start: '2026-06',
    note: 'Remote',
  },
  {
    company: 'Traceworka',
    role: 'Software Engineering Intern',
    period: 'July 2026 to present',
    start: '2026-07',
  },
  {
    company: 'BethelLabs',
    role: 'Junior Backend Developer / Backend Intern',
    period: 'July 2025 to July 2026',
    start: '2025-07',
    note: 'Remote',
  },
  {
    company: 'TS Academy',
    role: 'Certificate of Backend Engineering',
    period: 'Dec 2025 to Mar 2026',
    start: '2025-12',
  },
  {
    company: 'Sheda House',
    role: 'Backend Engineering Intern',
    period: 'Jan 2026 to Mar 2026',
    start: '2026-01',
  },
  {
    company: 'Yemi Pidan & Co',
    role: 'Full Stack Development Intern',
    period: 'April 2025 to June 2025',
    start: '2025-04',
    link: {
      url: 'https://relatale-real-estate.netlify.app/',
      label: 'relatale-real-estate.netlify.app',
    },
  },
];

export const education: EducationItem[] = [
  {
    institution: 'University of Ibadan',
    programme: 'Computer Science',
    period: 'Current',
  },
];

// Commit-history timeline: work and education entries from oldest to newest.
export const history: HistoryEntry[] = [
  ...[...experience]
    .sort((a, b) => a.start.localeCompare(b.start))
    .map((item) => ({
      period: item.period,
      role: item.role,
      org: item.company,
      kind: 'work' as const,
      note: item.note,
    })),
  ...education.map((item) => ({
    period: item.period,
    role: item.programme,
    org: item.institution,
    kind: 'education' as const,
  })),
];
