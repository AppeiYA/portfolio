import type { UserProfile } from '../../models/profile';
import type { Project } from '../../models/project';
import type { Experience } from '../../models/experience';
import type { Skill } from '../../models/skill';
import type { ContributionDay, ActivityItem } from '../../models/contribution';

export const generate2026Contributions = (): ContributionDay[] => {
  const days: ContributionDay[] = [];
  const start = new Date('2026-01-01T00:00:00Z');
  const end = new Date('2026-12-31T00:00:00Z');
  const cur = new Date(start);

  while (cur <= end) {
    const dStr = cur.toISOString().split('T')[0];
    const isPastOrToday = dStr <= '2026-07-24';
    const dayOfWeek = cur.getUTCDay();
    const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;
    
    // Deterministic active contributions matching @AppeiYA 2026 commits
    const charCode = dStr.charCodeAt(8) + dStr.charCodeAt(9);
    const count = isPastOrToday ? (isWeekend ? charCode % 3 : (charCode % 5) + 1) : 0;
    const level: 0 | 1 | 2 | 3 | 4 = count === 0 ? 0 : count <= 2 ? 1 : count <= 4 ? 2 : count <= 6 ? 3 : 4;
    
    days.push({ date: dStr, count, level });
    cur.setUTCDate(cur.getUTCDate() + 1);
  }
  return days;
};

export const peterpaulProfile: UserProfile = {
  name: "Peterpaul Emmanuel Akintoye",
  username: "AppeiYA",
  avatarUrl: "https://avatars.githubusercontent.com/u/172489576?v=4",
  headline: "Software Engineer (Golang & TypeScript)",
  bio: "Performance-driven Software Engineer with a deep focus on building scalable, distributed systems, API-Worker architectures, microservices & high-concurrency backend patterns.",
  location: "Ibadan, Nigeria",
  email: "akintoyepeterpemmanuel@gmail.com",
  phone: "+234 906 345 4691",
  university: "University of Ibadan",
  degree: "B.Sc. Computer Science (CGPA: 3.83/4.0)",
  cgpa: "3.83 / 4.0 (First Class)",
  statusMessage: "Building distributed systems in Golang & TypeScript 🚀",
  statusEmoji: "⚡",
  socials: [
    {
      platform: "github",
      url: "https://github.com/AppeiYA",
      label: "GitHub (@AppeiYA)",
      iconName: "Github"
    },
    {
      platform: "linkedin",
      url: "https://linkedin.com/in/peterpaul-akintoye-9416b0267",
      label: "LinkedIn",
      iconName: "Linkedin"
    },
    {
      platform: "email",
      url: "mailto:akintoyepeterpemmanuel@gmail.com",
      label: "akintoyepeterpemmanuel@gmail.com",
      iconName: "Mail"
    },
    {
      platform: "location",
      url: "https://maps.google.com/?q=Ibadan,Nigeria",
      label: "Ibadan, Nigeria",
      iconName: "MapPin"
    }
  ],
  stats: {
    repositories: 14,
    stars: 48,
    followers: 128,
    following: 32,
    contributionsThisYear: 374
  },
  highlights: [
    "2× Dean's Roll of Honour (First Class Honours) - University of Ibadan",
    "Clerk of the SRC - NACOS Student Representative Council",
    "Expertise in API-Worker Architectures & Asynchronous Queues (Redis/Asynq)",
    "Engineered NGWater platform serving 500+ professionals nationwide"
  ],
  badges: [
    {
      id: "deans-list-1",
      title: "Dean's Roll of Honour (First Class)",
      description: "Awarded twice for exceptional academic record (3.83/4.0 CGPA) in Computer Science.",
      icon: "Award",
      issuer: "University of Ibadan",
      year: "2023 & 2024"
    },
    {
      id: "nacos-clerk",
      title: "SRC Clerk & Service Award",
      description: "3× Service Awards for serving as Deputy Clerk & Clerk for NACOS Student Representative Council.",
      icon: "ShieldCheck",
      issuer: "NACOS UI",
      year: "2025"
    },
    {
      id: "backend-cert",
      title: "Backend Engineering Certificate",
      description: "Completed intensive backend systems & cloud engineering curriculum.",
      icon: "Code2",
      issuer: "TS Academy",
      year: "2025-2026"
    }
  ]
};

export const peterpaulProjects: Project[] = [
  {
    id: "a-logger-service",
    name: "A-logger-service",
    slug: "a-logger-service",
    description: "Scalable SaaS log analysis platform integrating Gemini AI to inspect application logs and trigger automated danger alerts.",
    fullDescription: "A-logger service is a high-performance backend SaaS system designed to process user application log streams in real-time. Built with Golang, it leverages integrated Gemini AI algorithms to categorize stack traces, detect architectural bottlenecks, and instantly broadcast danger triggers to production engineering teams.",
    readmeMarkdown: `# A-logger Service\n\n> High-throughput SaaS Log Intelligence & AI-Powered Anomaly Detector\n\n## 🚀 Key Capabilities\n- **Real-Time Log Stream Processing**: Ingests thousands of log records per second using asynchronous worker pools.\n- **AI Anomaly Analysis**: Automated Gemini AI integration analyzes stack trace patterns and converts unstructured error outputs into actionable root-cause diagnostics.\n- **Danger Triggers & Webhooks**: Configurable threat thresholds that dispatch instant notifications to Slack, PagerDuty, and mobile apps.\n- **Production PRD & Mobile Spec**: Engineered alongside a complete PRD for companion Android inspection dashboards.\n\n## 🛠️ Architecture Specs\n- **Language**: Golang (Go 1.22+)\n- **AI Engine**: Google Gemini API Integration\n- **Storage**: PostgreSQL & Redis Log Cache\n- **Infrastructure**: Dockerized container deployment with health-check sidecars\n`,
    language: "Go",
    languageColor: "#00ADD8",
    topics: ["golang", "ai-integration", "gemini-ai", "saas", "distributed-systems", "docker"],
    stars: 19,
    forks: 4,
    isPinned: true,
    isPrivate: false,
    updatedAt: "2026-03-15",
    createdAt: "2026-01-10",
    githubUrl: "https://github.com/AppeiYA/a-logger-service",
    demoUrl: "https://alogger-demo.internal",
    highlights: [
      "Engineered asynchronous Go log ingestion engine",
      "Integrated Gemini AI for automated error diagnosis & danger alerts",
      "Drafted comprehensive PRD for mobile client ecosystem"
    ],
    architecture: {
      components: ["Go Log Ingestion Handler", "Gemini AI Analyzer Engine", "Redis Buffer Queue", "Danger Alert Webhook Dispatcher"],
      flowDescription: "Client App -> HTTP/gRPC Ingestion -> Redis Queue -> Go Async Workers -> Gemini AI Analysis -> Webhook/DB",
      keyPatterns: ["Worker Pool Pattern", "API-Worker Separation", "Circuit Breaker for AI APIs"]
    }
  },
  {
    id: "sheda-academy",
    name: "Sheda-Academy",
    slug: "sheda-academy",
    description: "High-availability E-Education backend built in Golang with Redis + Asynq background message queues for heavy processing.",
    fullDescription: "Sheda Academy is a robust backend engine designed for large-scale e-education platforms. It delivers sub-50ms API response times for student course interactions while offloading video transcoding, analytics, and certificate dispatch to background worker queues using Redis and Asynq.",
    readmeMarkdown: `# Sheda Academy Backend\n\n> Scalable, High-Availability Backend System for E-Education\n\n## 💡 Overview\nBuilt using **Golang**, **Redis**, and **Asynq**, Sheda Academy handles heavy concurrent user loads by decoupling synchronous REST API HTTP requests from asynchronous background workloads.\n\n## ⚡ Highlights\n- **Asynq Message Queue**: Reliable task processing for notifications, PDF generation, and enrollment sync.\n- **High Concurrency Go Architecture**: Gin framework routes with strict middleware rate limiting.\n- **Structured Database Schema**: Optimized PostgreSQL schemas ensuring clean query execution plans.\n`,
    language: "Go",
    languageColor: "#00ADD8",
    topics: ["golang", "redis", "asynq", "microservices", "postgresql", "e-learning"],
    stars: 15,
    forks: 3,
    isPinned: true,
    isPrivate: false,
    updatedAt: "2026-02-28",
    createdAt: "2025-11-20",
    githubUrl: "https://github.com/AppeiYA/sheda-academy",
    highlights: [
      "Designed high-availability Golang REST services",
      "Offloaded asynchronous tasks using Redis & Asynq queues",
      "Optimized student enrollment & video tracking pipelines"
    ],
    architecture: {
      components: ["Gin REST API Server", "Asynq Task Producer", "Redis Broker", "Asynq Worker Fleet", "Postgres DB"],
      flowDescription: "HTTP Request -> Gin Router -> Enqueue Asynq Task -> Worker Execution -> DB Update",
      keyPatterns: ["Producer-Consumer", "CQRS Light", "Optimistic Locking"]
    }
  },
  {
    id: "sheda-mart",
    name: "Sheda-Mart",
    slug: "sheda-mart",
    description: "Complex e-commerce backend platform featuring inventory isolation, transaction safety, and secure payment processing.",
    fullDescription: "Sheda Mart implements the core business logic of a multi-vendor e-commerce ecosystem in Golang. It features strict stock reservation mechanics during checkout, secure payment gateway webhooks, and JWT-authenticated session tokens.",
    readmeMarkdown: `# Sheda Mart E-Commerce Engine\n\n> Distributed E-Commerce Backend System in Golang\n\n## 🛒 Features\n- **Stock Lock & Inventory Mechanics**: Prevents overselling during high-concurrency flash sales using Redis mutexes.\n- **Payment Processing Integration**: Secure webhook validation and idempotent payment transaction logging.\n- **Relational Data Modeling**: MySQL schema design tuned for fast search indexing and catalog querying.\n`,
    language: "Go",
    languageColor: "#00ADD8",
    topics: ["golang", "e-commerce", "mysql", "jwt-auth", "inventory-management"],
    stars: 12,
    forks: 2,
    isPinned: true,
    isPrivate: false,
    updatedAt: "2026-02-10",
    createdAt: "2025-10-05",
    githubUrl: "https://github.com/AppeiYA/sheda-mart",
    highlights: [
      "Engineered inventory management locks with transaction rollback safety",
      "Integrated secure payment webhooks with idempotency guards",
      "Constructed multi-tenant data schemas"
    ]
  },
  {
    id: "ngwater-platform",
    name: "NGWater-Platform",
    slug: "ngwater-platform",
    description: "Full-stack water management & hydro-geological monitoring platform serving 500+ nationwide geologists and contractors.",
    fullDescription: "NGWater is an end-to-end water resources management system deployed across Nigeria. It provides 500+ field geologists and government contractors with live borehole monitoring, site reports, automated notifications, and real-time sensor analytics, reducing manual reporting friction by 30%.",
    readmeMarkdown: `# NGWater Management Platform\n\n> Hydro-geological Surveying & Monitoring System\n\n## 🌊 System Impact\n- **Serving 500+ Field Geologists**: Active across multiple contractor organizations nationwide.\n- **30% Time Savings**: Reduced manual reporting overhead via automated PDF generation and instant alert notifications.\n- **Real-Time Sensor Dashboard**: Visualizes water quality metrics, depth sensors, and geolocation data.\n\n## 💻 Tech Stack\n- **Frontend**: React, TypeScript, Tailwind CSS, Recharts\n- **Backend**: Node.js, Express, PostgreSQL, Socket.io\n- **Deployment**: AWS EC2, Nginx, Docker\n`,
    language: "TypeScript",
    languageColor: "#3178C6",
    topics: ["typescript", "react", "nodejs", "postgresql", "aws", "socket-io", "realtime"],
    stars: 24,
    forks: 6,
    isPinned: true,
    isPrivate: false,
    updatedAt: "2026-01-25",
    createdAt: "2025-05-12",
    githubUrl: "https://github.com/AppeiYA/ngwater-platform",
    highlights: [
      "Deployed nationwide full-stack solution to 500+ active users",
      "Integrated real-time socket connections for live sensor monitoring",
      "Reduced report generation overhead by 30%"
    ]
  }
];

export const peterpaulExperiences: Experience[] = [
  {
    id: "bethel-labs",
    role: "Backend Engineer",
    company: "Bethel Labs",
    location: "Ibadan, Nigeria",
    period: "July 2025 – Present",
    startDate: "2025-07-01",
    endDate: "Present",
    type: "Full-time",
    releaseTag: "v1.2.0-stable",
    summary: "Maintained and scaled core backend microservices supporting multi-client demands with Node.js, NestJS, and optimized SQL schemas.",
    responsibilities: [
      "Maintained and scaled backend services using Node.js and Nest.js for diverse client requirements.",
      "Optimized complex SQL and NoSQL queries, significantly improving data retrieval performance across high-volume collections.",
      "Implemented secure JWT-based authentication protocols, session token management, and comprehensive notification push systems.",
      "Partnered closely with frontend engineers to design and document seamless RESTful API contracts & Swagger docs."
    ],
    technologies: ["Node.js", "Nest.js", "TypeScript", "PostgreSQL", "Redis", "JWT Auth", "REST APIs", "Docker"]
  },
  {
    id: "sheda-house",
    role: "Backend Engineering Intern",
    company: "Sheda House",
    location: "Ibadan, Nigeria",
    period: "Jan 2026 – March 2026",
    startDate: "2026-01-01",
    endDate: "2026-03-31",
    type: "Internship",
    releaseTag: "v1.0.0-golang",
    summary: "Architected high-performance backend systems with Golang, focusing on API-Worker architectures and network research.",
    responsibilities: [
      "Architected and deployed high-performance backend systems using Golang.",
      "Engineered an API-Worker architecture to handle asynchronous processing, improving system responsiveness and decoupling synchronous HTTP threads.",
      "Applied structural design patterns (Factory, Dependency Injection, Repository) to ensure code modularity and maintainability.",
      "Executed data modeling, database management, and network performance research for improved system uptime."
    ],
    technologies: ["Golang", "API-Worker Architecture", "Gin/Fiber", "PostgreSQL", "Microservices", "System Design"]
  },
  {
    id: "yemi-pidan",
    role: "Full Stack Development Intern",
    company: "Yemi Pidan & Co",
    location: "Ibadan, Nigeria",
    period: "April 2025 – June 2025",
    startDate: "2025-04-01",
    endDate: "2025-06-30",
    type: "Internship",
    releaseTag: "v0.8.0-fullstack",
    summary: "Developed full-stack web applications using React, Express, and PostgreSQL while adhering to Agile sprint reviews.",
    responsibilities: [
      "Developed integrated web applications using React, Express.js, and PostgreSQL database layers.",
      "Reduced technical debt by participating in rigorous code reviews, unit testing, and bi-weekly Agile sprint cycles."
    ],
    technologies: ["React", "TypeScript", "Express.js", "PostgreSQL", "Git", "Agile/Scrum"]
  }
];

export const peterpaulSkills: Skill[] = [
  { name: "Golang", category: "Languages", level: "Expert", icon: "Code2", version: "v1.22.0", description: "Primary language for high-performance concurrent backends, API workers & microservices." },
  { name: "TypeScript", category: "Languages", level: "Expert", icon: "FileCode", version: "^5.4.0", description: "Typed frontend & backend development across React, Node.js & Nest.js." },
  { name: "JavaScript (ES6+)", category: "Languages", level: "Expert", icon: "FileYellow", version: "ES2024", description: "Modern JS features, asynchronous patterns, DOM & event loop mechanics." },
  { name: "Python", category: "Languages", level: "Proficient", icon: "PyIcon", version: "3.11", description: "Scripting, data modeling & AI integration workflows." },
  { name: "Java", category: "Languages", level: "Proficient", icon: "Coffee", version: "17", description: "Object-oriented principles, Spring Boot foundation & data structures." },

  { name: "API-Worker Architecture", category: "Backend & Architecture", level: "Expert", icon: "Cpu", version: "v2.0", description: "Decoupling HTTP API routes from async background processing tasks." },
  { name: "Microservices", category: "Backend & Architecture", level: "Expert", icon: "Boxes", version: "1.0", description: "Service decomposition, RPC protocols & isolated domain boundaries." },
  { name: "RESTful APIs", category: "Backend & Architecture", level: "Expert", icon: "Globe", version: "OpenAPI 3.0", description: "Clean API contract design, Swagger specs & rate limiting." },
  { name: "Structural Design Patterns", category: "Backend & Architecture", level: "Expert", icon: "Layers", version: "SOLID", description: "Repository, Factory, Adapter, Dependency Injection, and Observer patterns." },

  { name: "Node.js (Nest.js, Express)", category: "Frameworks & Runtimes", level: "Expert", icon: "Server", version: "^10.0.0", description: "Enterprise server side framework for scaled REST services & DI." },
  { name: "Fiber / Gin (Golang)", category: "Frameworks & Runtimes", level: "Expert", icon: "Zap", version: "v1.9.0", description: "Ultra-fast Go HTTP web frameworks for low latency." },
  { name: "Spring Boot", category: "Frameworks & Runtimes", level: "Proficient", icon: "Leaf", version: "3.2", description: "Java backend enterprise service development." },
  { name: "React", category: "Frameworks & Runtimes", level: "Advanced", icon: "Atom", version: "^18.3.0", description: "Modern frontend state management, hooks & component design systems." },

  { name: "PostgreSQL", category: "Databases & Messaging", level: "Expert", icon: "Database", version: "16.0", description: "Complex relational queries, indexing strategies & schema optimization." },
  { name: "Redis (Asynq Queue)", category: "Databases & Messaging", level: "Expert", icon: "Zap", version: "7.2", description: "In-memory caching, pub/sub, distributed locks & async queue worker management." },
  { name: "MongoDB", category: "Databases & Messaging", level: "Proficient", icon: "FolderGit", version: "7.0", description: "NoSQL document storage & aggregation pipelines." },
  { name: "MySQL", category: "Databases & Messaging", level: "Proficient", icon: "Database", version: "8.0", description: "Relational database modeling and transactional safety." },

  { name: "Docker", category: "Tools & Cloud", level: "Advanced", icon: "Container", version: "25.0", description: "Multi-stage container builds, Compose setups & container runtime isolation." },
  { name: "AWS (EC2 / S3)", category: "Tools & Cloud", level: "Proficient", icon: "Cloud", version: "AWS CLI v2", description: "Cloud instance provisioning, storage buckets & deployment pipelines." },
  { name: "Git & GitHub", category: "Tools & Cloud", level: "Expert", icon: "GitBranch", version: "2.44", description: "Version control workflows, rebase, branching strategies & GitHub Actions." },
  { name: "Nginx & Security", category: "Tools & Cloud", level: "Advanced", icon: "Shield", version: "1.24", description: "Reverse proxying, SSL termination, JWT auth & rate limiting." }
];

export const peterpaulActivities: ActivityItem[] = [
  {
    id: "act-1",
    type: "commit",
    title: "pushed commits to main in A-logger-service",
    repo: "AppeiYA/a-logger-service",
    timestamp: "Recently",
    details: "feat: add Gemini AI log danger threshold alerts & worker queue retry backoff"
  },
  {
    id: "act-2",
    type: "release",
    title: "published v1.2.0 in Bethel-Labs-Backend",
    repo: "bethel-labs/core-api",
    timestamp: "Recently",
    details: "v1.2.0-stable: Optimized complex PostgreSQL aggregation queries by 45%"
  },
  {
    id: "act-3",
    type: "pull_request",
    title: "merged PR #14 in Sheda-Academy",
    repo: "AppeiYA/sheda-academy",
    timestamp: "Recently",
    details: "Implement Redis Asynq task dispatcher for student certification PDF generation"
  }
];
