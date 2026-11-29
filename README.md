# VS Code Portfolio

Personal portfolio of **Harsh Dutt**, styled as a minimal VS Code workspace. Live at [hx4sh-vs.vercel.app](https://hx4sh-vs.vercel.app).

Built with Next.js 14, React 18 and CSS Modules — no UI framework.

## Features

- Command palette (`Ctrl/⌘ K` or `Ctrl/⌘ P`) to jump between files, run actions and switch themes
- Collapsible explorer (`Ctrl/⌘ B`), which becomes a drawer on smaller screens
- Six color themes (Ayu Dark, GitHub Dark/Light, Dracula, Nord, Night Owl), saved per browser and applied before first paint so the page never flashes the wrong theme
- Shared design tokens for spacing, radius, type and motion in `styles/globals.css`
- Respects `prefers-reduced-motion`

## Editing content

All content lives in [`data/portfolio.js`](data/portfolio.js): profile, highlights, experience, skills, achievements, education, socials and themes. Wrap a phrase in `**double asterisks**` in experience points to highlight it.

Replace `public/resume.pdf` to update the downloadable resume.

## Development

```bash
npm install
npm run dev
```

Optionally create `.env.local` (see `.env.local.example`) with a `GITHUB_API_KEY` to raise the GitHub API rate limit for the `/github` page. The page still renders without it.
