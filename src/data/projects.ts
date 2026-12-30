import { profile } from './profile';
import type { SystemNode } from '@/components/v2/SystemArchitectureDiagram';

export type ProjectStatus = 'shipped' | 'building' | 'planned';
export type ProjectCategory =
  | 'AI & Accessibility'
  | 'Full-Stack SaaS'
  | 'Database Engineering'
  | 'Web Application'
  | 'Capstone'
  | 'Full-Stack'
  | 'DS&A Showcase'
  | 'Developer Tools';
export type ProjectColor = 'primary' | 'accent' | 'emerald' | 'amber';
export type ProjectVisualType =
  | 'primordial'
  | 'leadgen'
  | 'netflix-db'
  | 'netglass'
  | 'capstone'
  | 'roadmap';

export interface ArchitectureChallenge {
  problem: string;
  solution: string;
  takeaways: string[];
  workflow: string[];
}

export interface ProjectItem {
  id: string;
  slug: string;
  indexLabel: string;
  title: string;
  tagline: string;
  description: string;
  longDescription: string;
  status: ProjectStatus;
  featured: boolean;
  repoOwner?: string;
  repoName?: string;
  ownershipLabel?: 'Owned Repo' | 'Team Collaborator' | 'Roadmap Concept';
  stars?: number;
  forks?: number;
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
  metrics?: string[];
  features: string[];
  highlights: string[];
  architectureNotes: {
    layer: string;
    choice: string;
    rationale: string;
  }[];
  architectureChallenge: ArchitectureChallenge;
  systemNodes?: SystemNode[];
  timeline: string;
}

export const featuredProjects: ProjectItem[] = [
  {
    id: 'primordial',
    slug: 'primordial',
    indexLabel: '01',
    title: 'Primordial',
    tagline: 'AI-Powered Website Accessibility Auditing Tool',
    description:
      'Detects WCAG 2.0/2.1 Level A & AA violations using Playwright and Axe-core, highlights affected DOM elements, generates Zod-validated AI fixes, and verifies changes via isolated DOM simulation.',
    longDescription:
      'Built by Team Primordial for CoNSTruct 2.0 (Replit × Newton School of Technology Product × AI Hackathon), Accessibility Copilot turns dense accessibility reports into actionable fixes. Users submit a public URL to scan in headless Chromium via Playwright, inspect severity-ranked violations highlighted visually, generate Zod-validated AI remediation suggestions (Gemini or OpenAI-compatible provider, with deterministic fallback templates), and run Apply & Verify against an isolated DOM snapshot before touching any live code.',
    status: 'shipped',
    featured: true,
    repoOwner: 'whyvedant0707',
    repoName: 'Primordial',
    ownershipLabel: 'Owned Repo',
    stars: 0,
    forks: 0,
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
    metrics: ['WCAG 2.0 / 2.1 A & AA', 'Isolated DOM Verification', 'Zod-Validated AI Output'],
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
      workflow: ['Submit URL', 'Playwright Render', 'Axe-core Scan', 'Zod AI Fix', 'DOM Re-scan'],
    },
    systemNodes: [
      {
        id: 'prim-ui',
        kind: 'frontend',
        label: 'Audit Dashboard',
        tech: 'Next.js · React',
        role: 'URL submission, severity-ranked violation explorer, bounding-box previews & checklist.',
        protocol: 'HTTP / JSON',
      },
      {
        id: 'prim-api',
        kind: 'backend',
        label: 'Scan & Verify API',
        tech: 'Express · Playwright · Zod',
        role: 'Renders target pages in headless Chromium, runs Axe-core & verifies isolated DOM patches.',
        protocol: 'REST + Zod',
      },
      {
        id: 'prim-db',
        kind: 'database',
        label: 'Report Store',
        tech: 'MongoDB (Optional)',
        role: 'Normalized scan history stored with 7-day TTL index scoped to authenticated sessions.',
        protocol: 'Mongoose TLS',
      },
      {
        id: 'prim-ai',
        kind: 'external',
        label: 'AI Remediation',
        tech: 'Gemini / OpenAI API',
        role: 'Generates contextual HTML/ARIA fixes (20s timeout, deterministic template fallback).',
        protocol: 'HTTPS LLM',
      },
    ],
    timeline: '2026',
  },
  {
    id: 'leadgen',
    slug: 'leadgen',
    indexLabel: '02',
    title: 'LeadGen',
    tagline: 'Evidence-Backed Agency Prospecting Platform',
    description:
      'Team-built prospecting platform helping small web agencies evaluate candidate businesses with deterministic website validation, CSV import, and Supabase evidence persistence.',
    longDescription:
      'LeadGen (masiwalrachit/LeadGen_AP_2026) is an evidence-backed prospecting platform designed for small web-development agencies. Instead of blind contact scraping, it provides authentication, code-based workspace onboarding, separate Find Leads and Analyze Leads surfaces, source-backed CSV candidate import, deterministic public-website validation, and Supabase persistence capturing source URLs, timestamps, extracted signals, and validators.',
    status: 'shipped',
    featured: true,
    repoOwner: 'masiwalrachit',
    repoName: 'LeadGen_AP_2026',
    ownershipLabel: 'Team Collaborator',
    stars: 0,
    forks: 0,
    primaryLanguage: 'TypeScript',
    languages: ['TypeScript', 'CSS', 'PLpgSQL', 'Python', 'JavaScript'],
    stack: [
      'Next.js',
      'TypeScript',
      'Supabase',
      'PLpgSQL',
      'Python',
      'Vitest',
      'Tailwind CSS',
      'Vercel',
    ],
    category: 'Full-Stack SaaS',
    color: 'accent',
    visual: 'leadgen',
    github: 'https://github.com/masiwalrachit/LeadGen_AP_2026',
    demo: 'https://lead-gen-ten-henna.vercel.app',
    context: 'Team Collaboration · Next.js + Supabase Web Platform',
    collaborators: ['Rachit Masiwal', 'Akshay', 'Vedant Asutkar'],
    metrics: ['50+ Team Commits', 'Supabase Evidence Store', 'Live on Vercel'],
    features: [
      'Authentication and code-based workspace onboarding with team visibility',
      'Dedicated Find Leads and Analyze Leads workflows',
      'CSV candidate import with deduplication, industry, and location filtering',
      'Deterministic public-website checks storing source URLs and timestamps',
      'Supabase / PostgreSQL persistence for traceable observation records',
    ],
    highlights: [
      'Strong product boundaries documented via README, PRODUCT.md, DESIGN.md, and CONTRIBUTING.md',
      'Automated Vitest configuration and ESLint checks across TypeScript codebase',
      'Deployed live on Vercel with strict evidence-honesty rules (never fakes discoveries)',
    ],
    architectureNotes: [
      {
        layer: 'Frontend',
        choice: 'Next.js App Router + TypeScript',
        rationale: 'Clear separation between onboarding, discovery, and analysis views.',
      },
      {
        layer: 'Data & Auth',
        choice: 'Supabase + PLpgSQL',
        rationale: 'Managed workspace authentication paired with relational evidence tables.',
      },
      {
        layer: 'Quality',
        choice: 'Deterministic Validators + Vitest',
        rationale: 'Reproducible checks with traceable source URLs and extracted observations.',
      },
    ],
    architectureChallenge: {
      problem:
        'Generic lead scrapers return noisy unverified lists with no explanation of why a business needs web services, eroding trust for small agency teams.',
      solution:
        'Architected a vertical slice centered on verifiable evidence: validated CSV imports pass through deduplication and deterministic website checks, persisting every observation with its source URL, timestamp, and validator in Supabase.',
      takeaways: [
        'Explicit product/design docs keep multi-contributor repos coherent.',
        'Traceable evidence pipelines outperform black-box scraping outputs.',
        'Separating candidate ingestion from scoring simplifies incremental shipping.',
      ],
      workflow: ['CSV Import', 'Deduplicate', 'Website Checks', 'Supabase Persist', 'Evidence Review'],
    },
    systemNodes: [
      {
        id: 'lead-ui',
        kind: 'frontend',
        label: 'Agency Workspace',
        tech: 'Next.js · TypeScript',
        role: 'Find Leads & Analyze Leads views with CSV import, filtering, and onboarding.',
        protocol: 'App Router',
      },
      {
        id: 'lead-val',
        kind: 'backend',
        label: 'Validation Pipeline',
        tech: 'TS · Deterministic Checks',
        role: 'Deduplicates candidate rows and validates observable public-website signals.',
        protocol: 'Server Actions',
      },
      {
        id: 'lead-db',
        kind: 'database',
        label: 'Evidence Store',
        tech: 'Supabase · PLpgSQL',
        role: 'Persists source URLs, timestamps, extracted observations, and auth workspaces.',
        protocol: 'Postgres RLS',
      },
      {
        id: 'lead-ext',
        kind: 'external',
        label: 'Public Sites & Edge',
        tech: 'Vercel · HTTPS Targets',
        role: 'Fetches public candidate websites deterministically and serves production UI.',
        protocol: 'HTTPS',
      },
    ],
    timeline: '2026',
  },
  {
    id: 'netflix-db',
    slug: 'netflix-streaming-db',
    indexLabel: '03',
    title: 'Netflix Streaming DB',
    tagline: 'PostgreSQL DBMS Optimization & Benchmarking',
    description:
      'Team DBMS engineering project optimizing a 30-query streaming workload across 4M+ viewing rows—cutting total query time from 13.55s to 748ms (18.1× faster).',
    longDescription:
      'Built by Team T0147 (2nd-year B.Tech DBMS course project at Newton School of Technology), this PostgreSQL 15+ database engineering study spans schema normalization, constraint design, EXPLAIN execution plans, indexing, query rewrites, VACUUM/ANALYZE, and scalability testing across 200,401 seed viewing rows and 4,012,819 large-dataset viewing rows.',
    status: 'shipped',
    featured: true,
    repoOwner: 'masiwalrachit',
    repoName: 'DE_Project_2026',
    ownershipLabel: 'Team Collaborator',
    stars: 0,
    forks: 0,
    primaryLanguage: 'PLpgSQL',
    languages: ['PLpgSQL', 'Python', 'Shell'],
    stack: ['PostgreSQL 15+', 'PLpgSQL', 'Python', 'Shell Benchmarking', 'EXPLAIN ANALYZE', 'Indexing'],
    category: 'Database Engineering',
    color: 'amber',
    visual: 'netflix-db',
    github: 'https://github.com/masiwalrachit/DE_Project_2026',
    demo: null,
    context: 'Team T0147 · Newton School of Technology DBMS Project',
    collaborators: ['Rachit Masiwal', 'Akshay', 'Vedant Asutkar'],
    metrics: ['18.1× Query Speedup', 'R19: 311.1× Faster', '4,012,819 Rows Tested'],
    features: [
      'Normalized PostgreSQL 15+ schema with strict keys and integrity constraints',
      'Automated 3-run benchmark harness capturing raw EXPLAIN execution plans',
      'Targeted composite indexing and query rewrites cutting 30-query total from 13,552ms → 748ms',
      'Fixed R13 logic bug (empty result → 8 unwatched episodes) and sped up R19 by 311.1×',
      'Scalability benchmark across 4,012,819 viewing rows meeting 29/30 targets',
    ],
    highlights: [
      'Total workload dropped 13,552.437 ms → 748.459 ms on seed data',
      'Biggest single win: R19 dropped 12,718.282 ms → 40.886 ms (311.1× faster)',
      'Documented batching design for W04 single-transaction 424,960-invoice bulk insert',
    ],
    architectureNotes: [
      {
        layer: 'Schema',
        choice: 'Normalized PostgreSQL 15+',
        rationale: 'Eliminates anomalies across users, titles, episodes, viewing history, and billing.',
      },
      {
        layer: 'Optimization',
        choice: 'Indexes + Query Rewrites + VACUUM',
        rationale: 'Guides the planner away from sequential scans on multi-million-row joins.',
      },
      {
        layer: 'Verification',
        choice: 'Shell Benchmark Harness',
        rationale: 'Averages 3 timed runs per query and archives raw execution plans for audits.',
      },
    ],
    architectureChallenge: {
      problem:
        'Unindexed relational joins over 200K seed rows (scaling to 4.01M viewing records) caused severe query latency—single analytical query R19 alone took 12.7 seconds.',
      solution:
        'Measured baseline plans systematically, introduced targeted indexes, rewrote anti-join/subquery bottlenecks (also fixing R13 correctness), ran VACUUM/ANALYZE statistics refreshes, and verified 29/30 targets under the 4M-row scalability workload.',
      takeaways: [
        'Always benchmark baseline EXPLAIN ANALYZE plans before adding indexes.',
        'Correctness checks catch silent empty-result bugs alongside performance wins.',
        'Large bulk transactions require explicit batching strategies to stay bounded.',
      ],
      workflow: ['Schema Design', 'Baseline 30 Queries', 'EXPLAIN Plans', 'Index + Rewrite', '4M-Row Test'],
    },
    systemNodes: [
      {
        id: 'de-cli',
        kind: 'frontend',
        label: 'Benchmark Harness',
        tech: 'Shell · 3-Run Avg',
        role: 'Executes 30 SQL workload queries repeatedly and archives raw EXPLAIN plans.',
        protocol: 'psql CLI',
      },
      {
        id: 'de-opt',
        kind: 'backend',
        label: 'Query Optimizer',
        tech: 'PLpgSQL · Python',
        role: 'Generates workloads, validates R13 correctness, and automates index/rewrite tests.',
        protocol: 'PL/pgSQL',
      },
      {
        id: 'de-db',
        kind: 'database',
        label: 'Streaming Database',
        tech: 'PostgreSQL 15+',
        role: 'Normalized schema handling 200K seed rows and 4,012,819 large-dataset viewing rows.',
        protocol: 'TCP / SQL',
      },
      {
        id: 'de-rep',
        kind: 'external',
        label: 'Audit Reports',
        tech: 'Markdown · Raw Plans',
        role: 'Versioned baseline, optimization (18.1×), and scalability evidence in GitHub.',
        protocol: 'Git Repo',
      },
    ],
    timeline: '2026',
  },
  {
    id: 'netglass',
    slug: 'netglass',
    indexLabel: '04',
    title: 'NetGlass',
    tagline: 'Smart Movie Explorer (OMDb API)',
    description:
      'Real-time movie and series discovery app featuring live search, year/type filtering, rating and release sorting, debounced queries, persistent favorites, and dark/light mode.',
    longDescription:
      'NetGlass (Snw_Milestone_Project.) is a responsive client-side web application built with vanilla ES6+ JavaScript, HTML5, and CSS3 powered by the OMDb REST API. It focuses on crisp DOM interaction patterns, debounced search performance, higher-order array transforms (filter, sort, forEach), and localStorage persistence for saved favorites.',
    status: 'shipped',
    featured: true,
    repoOwner: 'whyvedant0707',
    repoName: 'Snw_Milestone_Project.',
    ownershipLabel: 'Owned Repo',
    stars: 1,
    forks: 0,
    primaryLanguage: 'JavaScript',
    languages: ['JavaScript', 'CSS', 'HTML'],
    stack: ['JavaScript (ES6+)', 'HTML5', 'CSS3', 'Fetch API', 'OMDb API', 'localStorage', 'GitHub Pages'],
    category: 'Web Application',
    color: 'accent',
    visual: 'netglass',
    github: `${profile.githubUrl}/Snw_Milestone_Project.`,
    demo: 'https://whyvedant0707.github.io/Snw_Milestone_Project./',
    context: 'Newton School of Technology · SnW Milestone Project',
    metrics: ['1 GitHub Star', 'Debounced OMDb Search', 'Zero-Backend Persistence'],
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
    systemNodes: [
      {
        id: 'ng-ui',
        kind: 'frontend',
        label: 'Explorer Interface',
        tech: 'HTML5 · CSS3 · ES6+',
        role: 'Responsive movie grid, dark/light switcher, search bar, and filter controls.',
        protocol: 'DOM Events',
      },
      {
        id: 'ng-logic',
        kind: 'backend',
        label: 'Client Query Engine',
        tech: 'Debounce · Array HOFs',
        role: 'Throttles keystrokes and runs pure filter() / sort() transformations client-side.',
        protocol: 'Fetch API',
      },
      {
        id: 'ng-store',
        kind: 'database',
        label: 'Favorites Cache',
        tech: 'Browser localStorage',
        role: 'Persists saved movies and theme preferences across reloads with zero backend.',
        protocol: 'Sync JSON',
      },
      {
        id: 'ng-api',
        kind: 'external',
        label: 'OMDb Movie API',
        tech: 'REST · GitHub Pages',
        role: 'Supplies real-time movie/series search metadata while Pages hosts static assets.',
        protocol: 'HTTPS REST',
      },
    ],
    timeline: '2026',
  },
  {
    id: 'snw-capstone',
    slug: 'snw-capstone',
    indexLabel: '05',
    title: 'SnW Capstone',
    tagline: 'Social Discovery & 13 Topic Hubs Platform',
    description:
      'Multi-page social media capstone combining core user flows (Home, Explore, About, Login, Profile) with 13 curated interest-based topic hubs deployed on Vercel.',
    longDescription:
      'Built as my SnW Capstone project on social media discovery, this multi-page web platform organizes content around both core community pages (index, about, explore, login, profile) and 13 dedicated Underexplore interest verticals—including tech, code, art, books, music, gaming, photography, fitness, movies, comedy, food, nature, and travel—deployed on Vercel.',
    status: 'shipped',
    featured: true,
    repoOwner: 'whyvedant0707',
    repoName: 'SnW_Capstone_Project',
    ownershipLabel: 'Owned Repo',
    stars: 1,
    forks: 0,
    primaryLanguage: 'HTML',
    languages: ['HTML', 'JavaScript', 'CSS'],
    stack: ['HTML5', 'CSS3', 'JavaScript', 'Multi-Page UI', 'Vercel'],
    category: 'Capstone',
    color: 'emerald',
    visual: 'capstone',
    github: `${profile.githubUrl}/SnW_Capstone_Project`,
    demo: 'https://sn-w-capstone-project.vercel.app',
    context: 'Newton School of Technology · SnW Capstone Project',
    metrics: ['1 GitHub Star', '18+ Structured Screens', 'Live on Vercel'],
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
    systemNodes: [
      {
        id: 'snw-home',
        kind: 'frontend',
        label: 'Core Flows (Home/)',
        tech: 'Semantic HTML · CSS',
        role: 'Primary entry pages: index, explore, about, login, and profile screens.',
        protocol: 'Static MPA',
      },
      {
        id: 'snw-logic',
        kind: 'backend',
        label: 'UI Navigation Script',
        tech: 'Vanilla JavaScript',
        role: 'Coordinates interactive controls and consistent navigation across 18+ screens.',
        protocol: 'Client JS',
      },
      {
        id: 'snw-hubs',
        kind: 'database',
        label: '13 Topic Verticals',
        tech: 'Underexplore/ Routes',
        role: 'Dedicated static interest hubs (tech, code, art, books, gaming, music, etc.).',
        protocol: 'URL Routing',
      },
      {
        id: 'snw-host',
        kind: 'external',
        label: 'Vercel Edge CDN',
        tech: 'Vercel Hosting',
        role: 'Automated deployments directly from the public GitHub repository.',
        protocol: 'HTTPS CDN',
      },
    ],
    timeline: '2025',
  },
];

// Preserved planned/in-progress roadmap concepts from earlier portfolio version
export const roadmapProjects: ProjectItem[] = [
  {
    id: 'taskflow',
    slug: 'taskflow',
    indexLabel: 'R1',
    title: 'TaskFlow',
    tagline: 'Full-Stack Kanban Project Manager',
    description:
      'Planned monorepo kanban board with @dnd-kit drag-and-drop, JWT refresh-token rotation, RBAC, and PostgreSQL/Prisma.',
    longDescription:
      'Planned portfolio concept exploring a React 18 + TypeScript frontend paired with Node.js/Express, Prisma ORM, PostgreSQL, Docker, and Vitest.',
    status: 'building',
    featured: false,
    ownershipLabel: 'Roadmap Concept',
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
    slug: 'algoritmo',
    indexLabel: 'R2',
    title: 'Algoritmo',
    tagline: 'Interactive Algorithm Visualizer',
    description:
      'Planned Python/FastAPI generator engine and HTML5 Canvas visualizer for sorting, pathfinding, graphs, and DP.',
    longDescription:
      'Planned educational tool instrumenting 20+ algorithms with step-by-step traces and playback controls.',
    status: 'planned',
    featured: false,
    ownershipLabel: 'Roadmap Concept',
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
    slug: 'devtools-cli',
    indexLabel: 'R3',
    title: 'DevTools CLI',
    tagline: 'Developer Productivity Scaffolding CLI',
    description:
      'Planned strict TypeScript CLI for bootstrapping React, Next.js, Node.js, and Python projects with CI presets.',
    longDescription:
      'Planned npm package utilizing Commander.js, Inquirer prompts, Vitest, and automated GitHub Actions releases.',
    status: 'planned',
    featured: false,
    ownershipLabel: 'Roadmap Concept',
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
    slug: 'skillsync',
    indexLabel: 'R4',
    title: 'SkillSync',
    tagline: 'Collaborative Learning SaaS Concept',
    description:
      'Planned capstone architecture pairing Next.js, tRPC, Prisma, Socket.io, BullMQ, and observability.',
    longDescription:
      'Planned full-stack SaaS design exploring end-to-end typed RPC APIs, background queues, and structured error tracing.',
    status: 'planned',
    featured: false,
    ownershipLabel: 'Roadmap Concept',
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
  return allProjects.find((project) => project.id === id || project.slug === id);
}

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return allProjects.find((project) => project.slug === slug || project.id === slug);
}

export function getAdjacentProjects(idOrSlug: string): {
  prev: ProjectItem | null;
  next: ProjectItem | null;
} {
  const index = featuredProjects.findIndex((p) => p.id === idOrSlug || p.slug === idOrSlug);
  if (index !== -1) {
    return {
      prev: index > 0 ? featuredProjects[index - 1] : null,
      next: index < featuredProjects.length - 1 ? featuredProjects[index + 1] : null,
    };
  }
  const rIndex = roadmapProjects.findIndex((p) => p.id === idOrSlug || p.slug === idOrSlug);
  if (rIndex !== -1) {
    return {
      prev: rIndex > 0 ? roadmapProjects[rIndex - 1] : null,
      next: rIndex < roadmapProjects.length - 1 ? roadmapProjects[rIndex + 1] : null,
    };
  }
  return { prev: null, next: null };
}
