import { profile } from './profile';

export type ProjectStatus = 'shipped' | 'building' | 'planned';
export type ProjectCategory =
  | 'AI & Accessibility'
  | 'Web Application'
  | 'Capstone'
  | 'Full-Stack'
  | 'DS&A Showcase'
  | 'Developer Tools';
export type ProjectColor = 'primary' | 'accent' | 'emerald' | 'amber';
export type ProjectVisualType = 'primordial' | 'netglass' | 'capstone' | 'roadmap';

export interface ArchitectureChallenge {
  problem: string;
  solution: string;
  takeaways: string[];
  workflow: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  tagline: string;
  description: string;
  longDescription: string;
  status: ProjectStatus;
  featured: boolean;
  primaryLanguage: string;
  languages: string[];
  stack: string[];
  category: ProjectCategory;
  color: ProjectColor;
  visual: ProjectVisualType;
  github: string;
  demo: string | null;
  context?: string;
  collaborators?: string[];
  features: string[];
  highlights: string[];
  architectureNotes: {
    layer: string;
    choice: string;
    rationale: string;
  }[];
  architectureChallenge: ArchitectureChallenge;
  timeline: string;
}

export const featuredProjects: ProjectItem[] = [
  {
    id: 'primordial',
    title: 'Primordial',
    tagline: 'AI-Powered Website Accessibility Auditing Tool',
    description:
      'Detects WCAG 2.0/2.1 Level A & AA violations using Playwright and Axe-core, highlights affected DOM elements, generates contextual AI fixes, and verifies changes via isolated DOM simulation.',
    longDescription:
      'Built by Team Primordial for CoNSTruct 2.0 (Replit × Newton School of Technology Product × AI Hackathon), Accessibility Copilot turns dense accessibility reports into actionable fixes. Users submit a public URL to scan in headless Chromium via Playwright, inspect severity-ranked violations highlighted visually, generate Zod-validated AI remediation suggestions (Gemini or OpenAI-compatible provider, with deterministic fallback templates), and run Apply & Verify against an isolated DOM snapshot before changing any live code.',
    status: 'shipped',
    featured: true,
    primaryLanguage: 'TypeScript',
    languages: ['TypeScript', 'CSS', 'JavaScript', 'HTML', 'Shell'],
    stack: [
      'Next.js',
      'React',
      'TypeScript',
      'Node.js',
      'Express.js',
      'Playwright',
      'Axe-core',
      'Zod',
      'Gemini AI',
      'MongoDB',
      'Replit',
    ],
    category: 'AI & Accessibility',
    color: 'primary',
    visual: 'primordial',
    github: `${profile.githubUrl}/Primordial`,
    demo: 'https://primordial-princechhikara.replit.app/',
    context: 'CoNSTruct 2.0 · Replit × Newton School of Technology Hackathon',
    collaborators: ['Sanprit Danav', 'Vedant Asutkar', 'Manisha Jain', 'Prince Chhikara'],
    features: [
      'Headless Chromium webpage scanning powered by Playwright & Axe-core',
      'WCAG 2.0 / 2.1 Level A & AA violation dashboard grouped by severity',
      'Visual bounding-box highlights locating problematic DOM elements',
      'Contextual AI fix suggestions validated through a strict Zod remediation schema',
      'Apply & Verify engine re-running Axe-core on an isolated DOM snapshot',
      'Human Review Checklist covering keyboard, focus, and semantic checks',
    ],
    highlights: [
      'Clean separation between Next.js dashboard, Express API, scanner, and verifier',
      'Deterministic fallback templates when no AI provider key is configured',
      'Refuses false verification claims when baseline evidence is unavailable',
      'Explicit single-request LLM timeout (20s) with safe error categorization',
    ],
    architectureNotes: [
      {
        layer: 'Scan Engine',
        choice: 'Playwright + Axe-core',
        rationale: 'Inspects rendered DOM state in headless Chromium rather than raw static HTML.',
      },
      {
        layer: 'Remediation API',
        choice: 'Express + Zod + Gemini / OpenAI',
        rationale: 'Enforces strict output schema integrity and zero unvalidated code patches.',
      },
      {
        layer: 'Verification',
        choice: 'Isolated DOM Simulation',
        rationale: 'Applies proposed fixes safely and re-scans to detect unresolved issues or regressions.',
      },
    ],
    architectureChallenge: {
      problem:
        'Automated accessibility scanners dump raw WCAG violations without telling developers how to fix them—and blindly trusting AI-generated HTML/ARIA patches risks introducing new regressions or claiming fixes work without proof.',
      solution:
        'Decoupled the pipeline into four stages: URL validation & Playwright rendering, Axe-core rule detection, schema-validated AI patch generation (Zod with deterministic fallback templates), and an isolated DOM simulation pass that applies the patch and re-runs Axe-core to compare before/after evidence without touching the live site.',
      takeaways: [
        'Strict schema validation (Zod) makes LLM output safe to consume inside developer tools.',
        'Evidence-backed verification beats unverified "AI fixed it" claims.',
        'Automated audits complement—never replace—a human keyboard and semantics review.',
      ],
      workflow: [
        'Submit URL',
        'Playwright Render',
        'Axe-core Scan',
        'Zod AI Fix',
        'Isolated DOM Re-scan',
      ],
    },
    timeline: 'Shipped · 2026',
  },
  {
    id: 'netglass',
    title: 'NetGlass',
    tagline: 'Smart Movie Explorer (OMDb API)',
    description:
      'Real-time movie and series discovery app featuring live search, year/type filtering, rating and release sorting, debounced queries, persistent favorites, and dark/light mode.',
    longDescription:
      'NetGlass (SnW Milestone Project) is a responsive client-side web application built with vanilla ES6+ JavaScript, HTML5, and CSS3 powered by the OMDb REST API. It focuses on crisp DOM interaction patterns, debounced search performance, higher-order array transforms (filter, sort, forEach), and localStorage persistence for saved favorites.',
    status: 'shipped',
    featured: true,
    primaryLanguage: 'JavaScript',
    languages: ['JavaScript', 'CSS', 'HTML'],
    stack: ['JavaScript (ES6+)', 'HTML5', 'CSS3', 'Fetch API', 'OMDb API', 'localStorage', 'GitHub Pages'],
    category: 'Web Application',
    color: 'accent',
    visual: 'netglass',
    github: `${profile.githubUrl}/Snw_Milestone_Project.`,
    demo: 'https://whyvedant0707.github.io/Snw_Milestone_Project./',
    context: 'Newton School of Technology · SnW Milestone Project',
    features: [
      'Real-time movie & series search backed by the OMDb REST API',
      'Filter results by release year and media type (movie / series)',
      'Sort dynamically by rating and release date using array HOFs',
      'Debounced search input minimizing redundant API calls',
      'Persistent favorites collection stored in browser localStorage',
      'Responsive dark/light theme switcher with homepage suggestions',
    ],
    highlights: [
      'Zero-framework ES6+ architecture demonstrating core DOM & Fetch fundamentals',
      'Clean client-side filtering and sorting pipeline with filter/sort/forEach',
      'Deployed live on GitHub Pages directly from repository',
    ],
    architectureNotes: [
      {
        layer: 'Data Fetching',
        choice: 'Fetch API + Debouncing',
        rationale: 'Keeps live search responsive while avoiding wasteful per-keystroke requests.',
      },
      {
        layer: 'Client State',
        choice: 'ES6 Array HOFs + localStorage',
        rationale: 'Deterministic filter/sort transforms and instant persistence with zero backend.',
      },
      {
        layer: 'Delivery',
        choice: 'GitHub Pages',
        rationale: 'Lightweight static asset hosting with instant global loads.',
      },
    ],
    architectureChallenge: {
      problem:
        'Live search against a third-party movie API quickly floods network requests on every keystroke, while users expect instant filtering, sorting, and saved favorites without creating an account.',
      solution:
        'Combined debounced Fetch API calls with pure ES6 array pipelines (`filter`, `sort`, `forEach`) for immediate client-side narrowing, paired with serialized `localStorage` state so favorites and theme preference survive reloads with zero backend infrastructure.',
      takeaways: [
        'Debouncing is essential for snappy, rate-limit-friendly search UX.',
        'Mastering vanilla DOM state and browser storage strengthens framework fluency.',
        'Separating API fetch helpers from UI rendering keeps small apps maintainable.',
      ],
      workflow: ['User Query', 'Debounce Input', 'OMDb Fetch', 'Filter / Sort', 'localStorage Sync'],
    },
    timeline: 'Shipped · 2026',
  },
  {
    id: 'snw-capstone',
    title: 'SnW Capstone',
    tagline: 'Social Discovery & Topic Hubs Web Platform',
    description:
      'Multi-page social media capstone combining core user flows (Home, Explore, About, Login, Profile) with 13 curated interest-based topic hubs deployed on Vercel.',
    longDescription:
      'Built as my SnW Capstone project on the topic of social media discovery, this multi-page web platform organizes content around both core community pages (index, about, explore, login, profile) and 13 dedicated Underexplore interest verticals—including tech, code, art, books, music, gaming, photography, fitness, movies, comedy, food, nature, and travel—deployed on Vercel.',
    status: 'shipped',
    featured: true,
    primaryLanguage: 'HTML',
    languages: ['HTML', 'JavaScript', 'CSS'],
    stack: ['HTML5', 'CSS3', 'JavaScript', 'Multi-Page UI', 'Vercel'],
    category: 'Capstone',
    color: 'emerald',
    visual: 'capstone',
    github: `${profile.githubUrl}/SnW_Capstone_Project`,
    demo: 'https://sn-w-capstone-project.vercel.app',
    context: 'Newton School of Technology · SnW Capstone Project',
    features: [
      'Core application pages: Home, Explore, About, Login, and Profile',
      '13 dedicated interest hubs (Tech, Code, Art, Books, Music, Gaming & more)',
      'Structured multi-page navigation with shared styling and JavaScript behavior',
      'Production deployment hosted on Vercel',
    ],
    highlights: [
      'Clean information architecture separating Home flows from Underexplore verticals',
      'Consistent cross-page visual navigation using semantic HTML and CSS',
      'Live Vercel deployment demonstrating end-to-end shipping workflow',
    ],
    architectureNotes: [
      {
        layer: 'Information Architecture',
        choice: 'Home + 13 Underexplore Topic Hubs',
        rationale: 'Groups broad social discovery into intuitive, scannable interest channels.',
      },
      {
        layer: 'Frontend',
        choice: 'Semantic HTML5 + CSS + JavaScript',
        rationale: 'Fast static delivery and clean baseline document structure across pages.',
      },
      {
        layer: 'Hosting',
        choice: 'Vercel',
        rationale: 'Automatic deploys straight from the GitHub repository.',
      },
    ],
    architectureChallenge: {
      problem:
        'Organizing a broad social-media concept across 18+ distinct screens (core account flows plus 13 niche interest topics) without making navigation confusing or bloated.',
      solution:
        'Structured the repository cleanly into two top-level domains—`Home/` for core user flows (`index`, `explore`, `about`, `login`, `profile`) and `Underexplore/` for the 13 curated interest verticals—connected by a consistent page shell and deployed directly on Vercel.',
      takeaways: [
        'Folder structure and information architecture matter even in static web apps.',
        'Shared navigation patterns reduce cognitive load across many content categories.',
        'Shipping to Vercel early reveals real path and asset issues quickly.',
      ],
      workflow: ['Home Hub', 'Explore Feed', 'Topic Routing', '13 Vertical Pages', 'Vercel Deploy'],
    },
    timeline: 'Shipped · 2025',
  },
];

// Preserved planned/in-progress roadmap concepts from earlier portfolio version
export const roadmapProjects: ProjectItem[] = [
  {
    id: 'taskflow',
    title: 'TaskFlow',
    tagline: 'Full-Stack Kanban Project Manager',
    description:
      'Planned monorepo kanban board with @dnd-kit drag-and-drop, JWT refresh-token rotation, RBAC, and PostgreSQL/Prisma.',
    longDescription:
      'Planned portfolio concept exploring a React 18 + TypeScript frontend paired with Node.js/Express, Prisma ORM, PostgreSQL, Docker, and Vitest.',
    status: 'building',
    featured: false,
    primaryLanguage: 'TypeScript',
    languages: ['TypeScript'],
    stack: ['React 18', 'TypeScript', 'Node.js', 'Express', 'Prisma', 'PostgreSQL', 'Docker'],
    category: 'Full-Stack',
    color: 'primary',
    visual: 'roadmap',
    github: `${profile.githubUrl}/taskflow`,
    demo: null,
    features: [
      'Kanban board with drag-and-drop ordering (@dnd-kit)',
      'JWT access/refresh token rotation and RBAC',
      'Dockerized PostgreSQL dev environment',
    ],
    highlights: ['Shared-types monorepo design', 'Normalized relational schema'],
    architectureNotes: [
      {
        layer: 'API & Data',
        choice: 'Express + Prisma + PostgreSQL',
        rationale: 'Relational integrity with strict boundary validation.',
      },
    ],
    architectureChallenge: {
      problem: 'Keeping drag-and-drop board order consistent across concurrent updates and team roles.',
      solution: 'Model ordered column positions in PostgreSQL with optimistic UI updates and RBAC middleware.',
      takeaways: ['Shared API contracts prevent frontend/backend drift.'],
      workflow: ['Client DnD', 'Optimistic UI', 'REST + RBAC', 'PostgreSQL'],
    },
    timeline: 'Roadmap · Phase 1',
  },
  {
    id: 'algoritmo',
    title: 'Algoritmo',
    tagline: 'Interactive Algorithm Visualizer',
    description:
      'Planned Python/FastAPI generator engine and HTML5 Canvas visualizer for sorting, pathfinding, graphs, and DP.',
    longDescription:
      'Planned educational tool instrumenting 20+ algorithms with step-by-step traces and playback controls.',
    status: 'planned',
    featured: false,
    primaryLanguage: 'Python',
    languages: ['Python', 'TypeScript'],
    stack: ['Python', 'FastAPI', 'React', 'Canvas API'],
    category: 'DS&A Showcase',
    color: 'accent',
    visual: 'roadmap',
    github: `${profile.githubUrl}/algoritmo`,
    demo: null,
    features: ['Sorting, BFS/DFS/Dijkstra/A*, MST & DP traces', 'Playback speed & stepping'],
    highlights: ['Decoupled generator trace engine', 'Canvas rendering'],
    architectureNotes: [
      {
        layer: 'Simulation',
        choice: 'Python Generators + FastAPI',
        rationale: 'Clean deterministic state snapshots for playback.',
      },
    ],
    architectureChallenge: {
      problem: 'Visualizing rapid algorithm mutations without causing janky React re-renders.',
      solution: 'Compute step snapshots in Python generators and render directly on HTML5 Canvas.',
      takeaways: ['Canvas avoids DOM thrashing for frame-by-frame animations.'],
      workflow: ['Algorithm Input', 'Python Trace', 'Canvas Frame Loop'],
    },
    timeline: 'Roadmap · Phase 2',
  },
  {
    id: 'devtools-cli',
    title: 'DevTools CLI',
    tagline: 'Developer Productivity Scaffolding CLI',
    description:
      'Planned strict TypeScript CLI for bootstrapping React, Next.js, Node.js, and Python projects with CI presets.',
    longDescription:
      'Planned npm package utilizing Commander.js, Inquirer prompts, Vitest, and automated GitHub Actions releases.',
    status: 'planned',
    featured: false,
    primaryLanguage: 'TypeScript',
    languages: ['TypeScript'],
    stack: ['TypeScript', 'Node.js', 'Commander.js', 'Vitest'],
    category: 'Developer Tools',
    color: 'emerald',
    visual: 'roadmap',
    github: `${profile.githubUrl}/devtools-cli`,
    demo: null,
    features: ['Project templates', 'ESLint/Prettier/TS config helpers', 'Plugin hooks'],
    highlights: ['Strict TypeScript CLI architecture', 'Automated release pipeline'],
    architectureNotes: [
      {
        layer: 'CLI Layer',
        choice: 'Commander.js + Inquirer',
        rationale: 'Works for both scripted flags and interactive prompts.',
      },
    ],
    architectureChallenge: {
      problem: 'Merging starter configs into existing repositories without wiping custom scripts.',
      solution: 'Use modular templates and non-destructive merge helpers tested in temp directories.',
      takeaways: ['Idempotent CLI operations build developer trust.'],
      workflow: ['CLI Flags', 'Template Select', 'Safe Merge', 'Verify'],
    },
    timeline: 'Roadmap · Phase 3',
  },
  {
    id: 'skillsync',
    title: 'SkillSync',
    tagline: 'Collaborative Learning SaaS Concept',
    description:
      'Planned capstone architecture pairing Next.js, tRPC, Prisma, Socket.io, BullMQ, and observability.',
    longDescription:
      'Planned full-stack SaaS design exploring end-to-end typed RPC APIs, background queues, and structured error tracing.',
    status: 'planned',
    featured: false,
    primaryLanguage: 'TypeScript',
    languages: ['TypeScript'],
    stack: ['Next.js', 'tRPC', 'Prisma', 'PostgreSQL', 'BullMQ', 'Sentry'],
    category: 'Capstone',
    color: 'amber',
    visual: 'roadmap',
    github: `${profile.githubUrl}/skillsync`,
    demo: null,
    features: ['Typed tRPC APIs', 'Real-time collaboration', 'Background job processing'],
    highlights: ['Observability-first design', 'Single schema across stack'],
    architectureNotes: [
      {
        layer: 'Contracts & Async',
        choice: 'tRPC + BullMQ',
        rationale: 'Eliminates schema drift while offloading heavy async tasks.',
      },
    ],
    architectureChallenge: {
      problem: 'Balancing real-time room updates with slow background work like email digests.',
      solution: 'Keep WebSocket rooms thin and offload heavy jobs to Redis/BullMQ worker queues.',
      takeaways: ['Decoupling async queues protects user-facing latency.'],
      workflow: ['Next.js Client', 'tRPC + WS', 'BullMQ Worker', 'PostgreSQL'],
    },
    timeline: 'Roadmap · Phase 4',
  },
];

export const allProjects: ProjectItem[] = [...featuredProjects, ...roadmapProjects];

export function getProjectById(id: string): ProjectItem | undefined {
  return allProjects.find((project) => project.id === id);
}

export function getAdjacentProjects(id: string): {
  prev: ProjectItem | null;
  next: ProjectItem | null;
} {
  const index = featuredProjects.findIndex((p) => p.id === id);
  if (index !== -1) {
    return {
      prev: index > 0 ? featuredProjects[index - 1] : null,
      next: index < featuredProjects.length - 1 ? featuredProjects[index + 1] : null,
    };
  }
  const rIndex = roadmapProjects.findIndex((p) => p.id === id);
  if (rIndex !== -1) {
    return {
      prev: rIndex > 0 ? roadmapProjects[rIndex - 1] : null,
      next: rIndex < roadmapProjects.length - 1 ? roadmapProjects[rIndex + 1] : null,
    };
  }
  return { prev: null, next: null };
}
