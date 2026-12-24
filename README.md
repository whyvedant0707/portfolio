# Vedant Asutkar — Portfolio

> Software & Web Developer · B.Tech CS & AI (2nd Year) · Newton School of Technology

A modern, dark-first developer portfolio built with **Next.js 14 (App Router)**, **TypeScript**, **Tailwind CSS**, **shadcn/ui** (`Dialog`, `CommandDialog`), **Sonner**, and **Framer Motion**.

## Highlights

- **Sticky Glassmorphic Navbar**: Section links, direct dark/light mode toggle (dark mode default), live accent palette customizer, and a visible `Cmd + K` shortcut badge.
- **High-Impact Hero**: Software & Web Developer title, crisp 1-sentence value proposition, **Download Resume**, **View Projects**, and one-click **Copy Email** with Sonner toast confirmation.
- **Bento Grid "About & Tech Stack"**: Newton School of Technology education card, interactive terminal, and 4 structured stack cards (*Languages*, *Frontend & Frameworks*, *Backend & Databases*, *Tools & Cloud*).
- **Featured GitHub Projects**: Verified repositories with live demos and interactive **Architecture & Key Challenge** modals (`shadcn/ui Dialog`):
  - **Primordial** — AI-powered WCAG accessibility auditor ([GitHub](https://github.com/whyvedant0707/Primordial) · [Live Demo](https://primordial-princechhikara.replit.app/))
  - **NetGlass** — Smart Movie Explorer using OMDb API ([GitHub](https://github.com/whyvedant0707/Snw_Milestone_Project.) · [Live Demo](https://whyvedant0707.github.io/Snw_Milestone_Project./))
  - **SnW Capstone** — Social discovery & 13 interest hubs ([GitHub](https://github.com/whyvedant0707/SnW_Capstone_Project) · [Live Demo](https://sn-w-capstone-project.vercel.app))
  - Plus a clearly labeled *In-Progress & Planned Roadmap* subsection preserving earlier planned concepts.
- **Keyboard-First `Cmd + K` Command Palette**: Built with `shadcn/ui CommandDialog` (`cmdk`) to jump to sections, open projects or social links, switch themes, download resume, or copy email.
- **Static Markdown Blog**: Powered by `remark`, `remark-gfm`, and `highlight.js` with table of contents and syntax highlighting.
- **Validated Contact API**: `/api/contact` with client/server validation, proper HTTP status codes, honeypot anti-spam field, and optional Resend email delivery.

## Scripts

```bash
npm install
npm run dev        # Local dev server (http://localhost:3000)
npm run typecheck  # TypeScript check
npm run lint       # ESLint check
npm run build      # Production build
npm run start      # Start production server
```

## Deploy to GitHub & Vercel

1. **Swap in your real resume**: Replace [`public/resume.pdf`](public/resume.pdf) (currently preserved as the original placeholder PDF) before sharing publicly.
2. **Optional email delivery**: Copy [`.env.example`](.env.example) to `.env.local` (and add matching keys in Vercel) to set `RESEND_API_KEY` for live contact form emails.
3. **Push to GitHub & deploy on Vercel**:
   ```bash
   gh repo create portfolio --public --source=. --remote=origin --push
   ```
   Then import the repo on [Vercel](https://vercel.com) for automatic deployments.

## Connect

- **GitHub**: [@whyvedant0707](https://github.com/whyvedant0707?tab=repositories)
- **LinkedIn**: [vedant-asutkar-651a75361](https://www.linkedin.com/in/vedant-asutkar-651a75361)
- **X**: [@whyvedant0707](https://x.com/whyvedant0707)
- **Email**: whyvedantasutkar@gmail.com
