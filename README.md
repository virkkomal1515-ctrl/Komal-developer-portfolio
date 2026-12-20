# Komal Preet Kaur — Portfolio

Personal portfolio of **Komal Preet Kaur**, Software Engineer (React · TypeScript · Frontend).
A minimalist "paper & clay" design featuring a full-stack workflow builder and three **live, interactive dashboard demos** built from scratch.

## Highlights

- **FlowForge** ([repo](https://github.com/virkkomal1515-ctrl/Flowforge)) — full-stack visual workflow builder, with an in-browser live demo (`/#demo-flowforge`) that runs its real domain layer: Next.js 16, React Flow canvas, graph validation, Supabase persistence with autosave and revision conflicts, execution preview, Vitest + Playwright.
- **Three more live demos** (code-split, loaded on demand, deep-linkable — e.g. `/#demo-pulse`), each also a standalone repo
  - **Pulse** ([repo](https://github.com/virkkomal1515-ctrl/pulse-ops-dashboard)) — real-time operations dashboard: streaming KPIs, SVG area chart with crosshair + table view, site health, sortable/filterable alerts.
  - **Ledger** ([repo](https://github.com/virkkomal1515-ctrl/ledger-budget-dashboard)) — spend & budget analytics: validated form, donut + bar charts, budget meters, localStorage persistence.
  - **Flow** ([repo](https://github.com/virkkomal1515-ctrl/flow-sprint-board)) — Agile sprint board: drag & drop with keyboard-accessible moves, WIP limits, burndown, offline-first.
- **⌘K / Ctrl+K command palette**, light/dark theme with a **View Transitions** circular reveal, scroll-linked reveals (Framer Motion).
- **Recruiter assistant** — answers questions from résumé data, runs fully in the browser (no API key).
- **PWA** — web manifest + service worker; works offline after first visit.
- Accessible: skip link, landmarks, focus styles, reduced-motion support, charts with table views / ARIA labels, status never shown by colour alone.

## Tech

React 19 · TypeScript · Vite · Material UI (demos) · Framer Motion · Jest + React Testing Library · self-hosted Geist & Instrument Serif fonts.

## Scripts

```bash
npm install
npm run dev       # local dev server
npm test          # Jest + React Testing Library
npm run lint
npm run build     # production build in dist/
npm run resume    # re-render resume/resume.html -> public/Komalpreet-Kaur-Resume.pdf (needs Playwright + Chromium)
```

## Editing content

All text lives in `src/data/portfolioData.ts` (profile, experience, projects, skills, services).
The résumé source is `resume/resume.html`.

- **LinkedIn:** set `linkedinUrl` to your full profile URL (`https://www.linkedin.com/in/…`). LinkedIn links stay hidden until it is set.

## Deploy

It's a static site. On **Vercel** or **Netlify**: import the repo, build command `npm run build`, output directory `dist`.

Set the environment variable **`VITE_SITE_URL`** to the live address (e.g. `https://komal.dev`) in the host's settings; see `.env.example`.
The build uses it for the canonical link, absolute `og:image` / `og:url` (so LinkedIn, WhatsApp and Slack show a preview card), `sitemap.xml` and `robots.txt`.
