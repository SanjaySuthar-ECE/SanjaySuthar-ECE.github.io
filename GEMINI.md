# Portfolio Workspace Rules (`SanjaySuthar-ECE.github.io`)

## Role & Architecture
This repository is a 100% static Astro + React + Tailwind CSS portfolio website hosted for free on GitHub Pages (`https://SanjaySuthar-ECE.github.io`).
- Never store API keys, OAuth tokens, private credentials, or server-side secrets in this repository.
- Keep all profile, experience, skills, and project case-study content structured in `src/data/profile.ts` and `src/content/projects/*.mdx`.
- Preserve responsive layout, dark/light theme support, and keyboard accessibility across all interactive components.

## Design System
- Aesthetic: Precision Systems / Silicon Telemetry (dark obsidian `#070B12` default + clean high-contrast light mode `#F8FAFC`).
- Typography: `Space Grotesk` / `Inter` for UI & headings, `JetBrains Mono` for register/terminal/telemetry labels.
- Accent Palette: Cyan (`#06B6D4` / `#22D3EE`), Emerald (`#10B981`), Amber (`#F59E0B`).

## Verification Before Pushing
1. Run `npm run build` and ensure zero TypeScript or Astro build errors.
2. Verify all internal links and static assets resolve cleanly under `dist/`.
3. Never commit `node_modules/` or `dist/`.
