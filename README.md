# Komal Preet Kaur — Portfolio

Personal portfolio of **Komal Preet Kaur**, Software Engineer (React · TypeScript · Frontend).
A minimalist "paper & clay" design with three **live, interactive dashboard demos** built from scratch.

## Highlights

- **Three live demos** (code-split, loaded on demand, deep-linkable — e.g. `/#demo-pulse`)
  - **Pulse** — real-time operations dashboard: streaming KPIs, SVG area chart with crosshair + table view, site health, sortable/filterable alerts.
  - **Ledger** — spend & budget analytics: validated form, donut + bar charts, budget meters, localStorage persistence.
  - **Flow** — Agile sprint board: drag & drop with keyboard-accessible moves, WIP limits, burndown, offline-first.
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

## Deploy

It's a static site. On **Vercel** or **Netlify**: import the repo, build command `npm run build`, output directory `dist`.
