export interface BentoSkillGroup {
  id: 'languages' | 'frontend' | 'backend' | 'tools';
  title: string;
  subtitle: string;
  skills: string[];
}

export const bentoSkillGroups: BentoSkillGroup[] = [
  {
    id: 'languages',
    title: 'Languages',
    subtitle: 'Typed application code, scripting & algorithmic foundations',
    skills: ['TypeScript', 'JavaScript (ES6+)', 'Python', 'HTML5', 'CSS3', 'C++', 'Java', 'SQL'],
  },
  {
    id: 'frontend',
    title: 'Frontend & Frameworks',
    subtitle: 'Responsive, accessible interfaces and component systems',
    skills: [
      'React',
      'Next.js (App Router)',
      'Tailwind CSS',
      'shadcn/ui',
      'Framer Motion',
      'TanStack Query',
      'Zustand',
      'HTML5 Canvas',
    ],
  },
  {
    id: 'backend',
    title: 'Backend & Databases',
    subtitle: 'REST APIs, validation, browser automation & persistence',
    skills: [
      'Node.js',
      'Express.js',
      'FastAPI',
      'Zod',
      'Playwright',
      'Axe-core',
      'PostgreSQL',
      'Prisma ORM',
      'MongoDB',
      'JWT Auth',
    ],
  },
  {
    id: 'tools',
    title: 'Tools & Cloud',
    subtitle: 'Testing, CI/CD, AI APIs & modern shipping platforms',
    skills: [
      'Git & GitHub',
      'Vercel',
      'Replit',
      'GitHub Pages',
      'Docker',
      'GitHub Actions',
      'Vitest / Pytest',
      'Gemini / OpenAI API',
      'VS Code',
      'Linux / Shell',
    ],
  },
];

export const marqueeTechnologies = [
  'TypeScript',
  'Next.js',
  'React',
  'Tailwind CSS',
  'shadcn/ui',
  'Framer Motion',
  'Node.js',
  'Express.js',
  'Playwright',
  'Axe-core',
  'Zod',
  'Python',
  'PostgreSQL',
  'MongoDB',
  'Docker',
  'Vercel',
];
