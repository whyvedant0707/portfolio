import { profile } from './profile';
import {
  allProjects,
  featuredProjects,
  roadmapProjects,
  getProjectBySlug,
  getProjectById,
  getAdjacentProjects,
  type ProjectItem,
} from './projects';
import { bentoSkillGroups } from './skills';

export interface CapabilityRow {
  index: string;
  label: string;
  title: string;
  description: string;
  items: string[];
}

export interface TimelineEntry {
  year: string;
  watermark: string;
  role: string;
  organization: string;
  badge: string;
  summary: string;
  impacts: string[];
  stack: string[];
}

export const portfolio = {
  profile,
  mission:
    'I build software that feels intentional under the hood and effortless on screen—combining type-safe full-stack engineering, disciplined database performance, and AI-assisted developer tooling.',
  editorialRoles: [
    { prefix: 'Full-Stack', accent: 'Software Engineer' },
    { prefix: 'Software', accent: 'Developer' },
    { prefix: 'Systems', accent: 'Builder' },
    { prefix: 'CS & AI', accent: 'Undergraduate' },
  ],
  capabilities: [
    {
      index: '01',
      label: 'Frontend & UI',
      title: 'Interfaces with Editorial Precision',
      description:
        'Type-safe React and Next.js App Router applications engineered for contrast, accessibility, fluid motion, and responsive precision across every viewport.',
      items: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'shadcn/ui', 'GSAP', 'Framer Motion'],
    },
    {
      index: '02',
      label: 'Backend & Systems',
      title: 'APIs, Validation & Data Performance',
      description:
        'Modular REST services, strict Zod boundary schemas, browser automation with Playwright/Axe-core, and PostgreSQL workloads tuned with EXPLAIN ANALYZE.',
      items: ['Node.js', 'Express.js', 'FastAPI', 'PostgreSQL', 'PLpgSQL', 'Supabase', 'Prisma', 'Zod'],
    },
    {
      index: '03',
      label: 'Cloud & DevOps',
      title: 'Reproducible Shipping Pipelines',
      description:
        'Automated builds, containerized dev setups, CI/CD checks via GitHub Actions, and zero-friction production deployments across Vercel, Replit, and GitHub Pages.',
      items: ['Git & GitHub', 'Vercel', 'Replit', 'Docker', 'GitHub Actions', 'Linux / Shell'],
    },
    {
      index: '04',
      label: 'Core CS & Tools',
      title: 'Algorithms, Testing & AI Integration',
      description:
        '200+ DSA problems solved across graphs, DP, and trees, paired with deterministic testing harnesses and schema-validated Gemini / OpenAI API workflows.',
      items: ['C++', 'Python', 'Java', 'SQL', 'Playwright', 'Axe-core', 'Vitest', 'Gemini AI'],
    },
  ] satisfies CapabilityRow[],
  orbitIcons: [
    { label: 'TS', name: 'TypeScript', ring: 1, angle: 10 },
    { label: 'NX', name: 'Next.js', ring: 1, angle: 130 },
    { label: 'RC', name: 'React', ring: 1, angle: 250 },
    { label: 'PG', name: 'PostgreSQL', ring: 2, angle: 40 },
    { label: 'PY', name: 'Python', ring: 2, angle: 112 },
    { label: 'ND', name: 'Node.js', ring: 2, angle: 184 },
    { label: 'DK', name: 'Docker', ring: 2, angle: 256 },
    { label: 'GT', name: 'Git', ring: 2, angle: 328 },
  ],
  timeline: [
    {
      year: '2025 — 2029',
      watermark: 'NEWTON',
      role: 'B.Tech Computer Science & AI',
      organization: 'Newton School of Technology · Sonipat',
      badge: '2nd Year · 4-Yr Program',
      summary:
        'Core undergraduate focus spanning Data Structures & Algorithms, DBMS, Operating Systems, AI/ML fundamentals, and project-first software engineering.',
      impacts: [
        'Solved 200+ algorithmic problems focusing on Graphs, Dynamic Programming, and Trees.',
        'Completed SnW Milestone (NetGlass) and SnW Capstone (18+ screen multi-page platform deployed on Vercel).',
      ],
      stack: ['C++', 'Python', 'JavaScript', 'HTML/CSS', 'PostgreSQL'],
    },
    {
      year: '2026',
      watermark: 'SYSTEMS',
      role: 'Database Optimization & Team SaaS',
      organization: 'Team T0147 · LeadGen & Netflix Streaming DB',
      badge: 'Verified Benchmarks',
      summary:
        'Collaborated in multi-engineer student teams to ship an evidence-backed Next.js/Supabase SaaS slice and tune a multi-million-row PostgreSQL workload.',
      impacts: [
        'Cut 30-query PostgreSQL workload runtime from 13,552ms → 748ms (18.1× speedup) and R19 by 311.1×.',
        'Validated database scalability across 4,012,819 viewing rows (29/30 performance targets met).',
        'Contributed to LeadGen (Next.js, Supabase, Vitest) deployed live on Vercel.',
      ],
      stack: ['PostgreSQL 15+', 'PLpgSQL', 'Next.js', 'Supabase', 'TypeScript'],
    },
    {
      year: '2026',
      watermark: 'PRIMORDIAL',
      role: 'AI Hackathon Builder',
      organization: 'CoNSTruct 2.0 · Replit × Newton School of Technology',
      badge: 'Shipped MVP',
      summary:
        'Built Accessibility Copilot with Team Primordial—turning automated WCAG 2.0/2.1 A & AA audits into verified, schema-validated remediation patches.',
      impacts: [
        'Combined Playwright headless Chromium rendering with Axe-core rule detection and visual highlights.',
        'Enforced Zod validation on Gemini/OpenAI fix suggestions with isolated DOM snapshot re-scanning.',
      ],
      stack: ['Next.js', 'Express.js', 'Playwright', 'Axe-core', 'Zod', 'Gemini AI'],
    },
  ] satisfies TimelineEntry[],
  allProjects: allProjects as ProjectItem[],
  featuredProjects: featuredProjects as ProjectItem[],
  roadmapProjects: roadmapProjects as ProjectItem[],
  getProjectBySlug,
  getProjectById,
  getAdjacentProjects,
  skillGroups: bentoSkillGroups,
};
