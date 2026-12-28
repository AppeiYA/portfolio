export interface SkillGroup {
  label: string;
  items: string[];
}

export interface ProjectItem {
  name: string;
  type: string;
  summary: string;
  /** Path under /public, for example "/projects/sage.svg". */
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

export interface QueueCase {
  title: string;
  rows: { problem: string; fix: string }[];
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

export const client = {
  text: 'Computer Science student at the University of Ibadan. I build the backend first, then the screens that use it.',
};

export const skillGroups: SkillGroup[] = [
  {
    label: 'Backend',
    items: ['Go', 'Node.js', 'REST & GraphQL'],
  },
  {
    label: 'Frontend',
    items: ['React', 'TypeScript', 'Next.js', 'Tailwind CSS', 'Redux', 'HTML5 & CSS3'],
  },
  {
    label: 'Data and tools',
    items: ['PostgreSQL', 'Redis', 'Docker', 'Git'],
  },
];

export const projects: ProjectItem[] = [
  {
    name: '24HR Truck Services',
    type: 'Full-stack · AI · Live',
    summary:
      'Team project. I worked on AVA AI response engineering. I fixed bugs in AI calls with clients and in the callback feature. I also worked on AVA chatbot rendering.',
    image: '/projects/24hr-truck.png',
    imageAlt: 'Illustration of a chat assistant, a truck and a callback icon for a 24-hour truck repair service',
    liveUrl: 'https://www.24hrtruckfix.com/',
    liveLabel: '24hrtruckfix.com',
  },
  {
    name: 'Rayonner Travels',
    type: 'Backend · Live',
    summary:
      'I worked as a junior backend engineer at BethelLabs. I fixed wallet creation bugs and helped fix a bug in search by code and location. I also worked with escrows.',
    image: '/projects/rayonner.png',
    imageAlt: 'Illustration of a travel route, a wallet with coins, a payment shield and a suitcase',
    liveUrl: 'https://rayonnertravels.com/',
    liveLabel: 'rayonnertravels.com',
  },
  {
    name: 'SAGE',
    type: 'Backend · Go · Security (SIEM)',
    summary: 'An event-driven SIEM security platform built in Go, under NDA.',
    image: '/projects/sage.png',
    imageAlt: 'Illustration of a security radar shield, alert pulses and connected network nodes',
  },
  {
    name: 'Attendance system',
    type: 'Backend · System design · In progress',
    summary: 'Go, PostgreSQL and tenant isolation. A system design case study.',
    image: '/projects/attendance.png',
    imageAlt: 'Illustration of a calendar with check marks, person icons, separate groups and a database',
    repoUrl: 'https://github.com/AppeiYA/attendance-system',
  },
  {
    name: 'premark',
    type: 'Financial tool · TypeScript · React',
    summary:
      'Automated token tracking tool that executes actions when trading below market price, featuring responsive charts.',
    image: '/projects/premark.png',
    imageAlt: 'Illustration of a falling price chart, a target line and an automatic alert',
    repoUrl: 'https://github.com/AppeiYA/premark',
  },
  {
    name: 'x-parity',
    type: 'Developer tool · Go · CLI',
    summary:
      'Command-line utility designed for diagnosing and troubleshooting development and deployment environments.',
    image: '/projects/x-parity.png',
    imageAlt: 'Illustration of a terminal window beside two server stacks shown side by side',
    repoUrl: 'https://github.com/AppeiYA/x-parity',
  },
];

export const queueCase: QueueCase = {
  title: 'AVA: a job instead of a held request',
  rows: [
    {
      problem: 'A query the AI was not allowed to handle returned a template reply users could not understand.',
      fix: 'Errors are clearly defined.',
    },
    {
      problem: 'Requests timed out waiting for the AI response.',
      fix: 'A job is created instead of holding the request open.',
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
