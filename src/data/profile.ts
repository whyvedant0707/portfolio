export const profile = {
  name: 'Vedant Asutkar',
  firstName: 'Vedant',
  lastName: 'Asutkar',
  initials: 'VA',
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || 'https://portfolio-gdy9-eight.vercel.app',
  title: 'Software & Web Developer · B.Tech CS & AI (2nd Year)',
  university: 'Newton School of Technology',
  degree: 'B.Tech in Computer Science & AI',
  degreeDuration: '4-Year Program · Currently in 2nd Year',
  headline: 'Building accessible, full-stack web software and AI-assisted developer tools.',
  valueProposition:
    '2nd-year B.Tech CS & AI student at Newton School of Technology crafting fast, type-safe web apps and AI-assisted tools from real-world problems.',
  githubBio: 'Curious For next gen AI and for Tech World.',
  location: 'Sonipat, India · Open to Remote',
  availability: 'Open to Internships & Collaborations',
  email: 'whyvedantasutkar@gmail.com',
  githubHandle: 'whyvedant0707',
  githubUrl: 'https://github.com/whyvedant0707',
  githubReposUrl: 'https://github.com/whyvedant0707?tab=repositories',
  linkedinUrl: 'https://www.linkedin.com/in/vedant-asutkar-651a75361',
  linkedinDisplay: 'in/vedant-asutkar-651a75361',
  xHandle: '@whyvedant0707',
  xUrl: 'https://x.com/whyvedant0707',
  resumePath: '/resume.pdf',
  resumeFileName: 'Vedant_Asutkar_Resume.pdf',
  roles: [
    'Software & Web Developer',
    'B.Tech CS & AI · 2nd Year',
    'Full-Stack & AI Builder',
    'Problem Solver & DS&A Learner',
  ],
  stats: [
    { value: '3', label: 'Public GitHub Apps', detail: 'Live Demos Deployed' },
    { value: '2nd Yr', label: 'Newton School of Tech', detail: '4-Yr B.Tech CS & AI' },
    { value: '1', label: 'AI Hackathon Build', detail: 'CoNSTruct 2.0 · Replit' },
    { value: '200+', label: 'DSA Problems', detail: 'Graphs, DP & Trees' },
  ],
  timeline: [
    {
      year: '4-Year Program · 2nd Year',
      title: 'B.Tech in Computer Science & AI',
      institution: 'Newton School of Technology · Sonipat, India',
      description:
        'Building strong foundations in Computer Science, Data Structures & Algorithms, AI/ML, and practical software engineering through hands-on projects.',
      type: 'education' as const,
      current: true,
    },
    {
      year: 'Hackathon Build',
      title: 'Primordial — Accessibility Copilot',
      institution: 'CoNSTruct 2.0 | Replit × Newton School of Technology',
      description:
        'Collaborated in Team Primordial to build an AI-powered WCAG 2.0/2.1 auditing tool combining Playwright, Axe-core, Zod-validated AI fixes, and isolated DOM simulation.',
      type: 'engineering' as const,
      current: false,
    },
    {
      year: 'Ongoing',
      title: 'Full-Stack Web & DSA Practice',
      institution: 'GitHub & LeetCode',
      description:
        'Shipping deployed web projects on Vercel, GitHub Pages, and Replit while solving algorithmic problems across graphs, dynamic programming, and trees.',
      type: 'algorithms' as const,
      current: true,
    },
  ],
  values: [
    {
      title: 'Ship Real Software',
      description:
        'Prioritize deployed, verifiable web apps with working APIs, live demos, and clean documentation.',
      icon: 'code' as const,
    },
    {
      title: 'Systems Thinking',
      description:
        'Separate scanning, validation, simulation, and UI layers cleanly before scaling features.',
      icon: 'brain' as const,
    },
    {
      title: 'Accessible Craft',
      description:
        'Design for keyboard users, contrast, semantic HTML, and crisp responsive layouts across devices.',
      icon: 'award' as const,
    },
    {
      title: 'Fast Iteration',
      description:
        'Learn new tooling quickly, ship MVPs under hackathon deadlines, and refine through feedback.',
      icon: 'target' as const,
    },
  ],
  availabilityItems: [
    { label: 'Software / Full-Stack internship roles', status: 'open' as const },
    { label: 'AI-assisted web tooling collaborations', status: 'open' as const },
    { label: 'Remote, hybrid, or on-site (India)', status: 'open' as const },
    { label: 'Hackathons & open-source builds', status: 'selective' as const },
  ],
} as const;
