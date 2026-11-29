# How Your Interactive Portfolio Was Built — Complete Step-by-Step Guide

This guide explains **everything built in `/home/sanjay/portfolio`**, why each architectural choice was made, how the interactive features work under the hood, and how to customize or deploy the site to GitHub Pages for free.

---

## 1. Architecture Overview: Why Astro + React Islands + Tailwind?

Your website is a **100% static site** (only HTML, CSS, client-side JavaScript, and static assets like your PDF). There is no backend server, no database, and no private API keys—which is why GitHub Pages can host it for **$0 forever**.

### Why Astro ("Islands Architecture")?
* **Fast Static HTML by Default:** Astro compiles `.astro` pages (`src/pages/index.astro`) into plain HTML at build time (`npm run build`), so the hero, headings, and layout load instantly with zero unnecessary JavaScript.
* **Interactive React Islands (`client:load`):** Wherever we want rich interactivity (the `⌘K` terminal modal, architecture diagram explorer, project search/filter modals, theme toggle), Astro mounts small React components (`src/components/*.tsx`) using `client:load`.
* **Tailwind CSS v4 (`@tailwindcss/vite`):** Handles responsive grid layouts, spacing, typography, and dark/light theme styling without writing hundreds of lines of manual CSS.

---

## 2. Step-by-Step Build Breakdown

### Step 1: Project Initialization & Tooling
1. Initialized `package.json` with `"type": "module"` and installed:
   * `astro`, `@astrojs/react`, `@astrojs/mdx`
   * `react`, `react-dom`, `@types/react`, `@types/react-dom`
   * `tailwindcss`, `@tailwindcss/vite`, `lucide-react` (clean SVG icons)
2. Configured `astro.config.mjs`:
   * Loaded the `react()`, `mdx()`, and `tailwindcss()` Vite plugins.
   * Set `site: 'https://sanjaysuthar-ece.github.io'`.
3. Configured `tsconfig.json` extending `astro/tsconfigs/strict` with `jsxImportSource: "react"`.

---

### Step 2: Separating Data from UI (`src/data/`)
Instead of hardcoding your resume inside HTML tags, all content lives in typed TypeScript data files:

* **`src/data/profile.ts`**
  * `PROFILE`: Name, role, subtitle, Bangalore location, email, GitHub/LinkedIn URLs, `resumeUrl`, summary, `telemetry` KPI cards, `education`, and `certifications`.
  * `SKILL_DOMAINS`: 5 grouped capability domains (`AI Accelerator Firmware & RTOS`, `PCIe, P2P & RDMA/RoCE Scale-Out`, `Virtualization, SMMU & Secure Boot`, `Linux Kernel, BSP & Bring-Up`, `Diagnostics, Debug & AI Automation`).
  * `EXPERIENCES`: Qualcomm India (including your `Engineer → Senior Engineer → Lead Engineer, Senior` progression and 3 technical workstreams) + Picustech Software (NXP i.MX work).
* **`src/data/projects.ts`**
  * `CASE_STUDIES`: Structured engineering case studies (`slug`, `title`, `category`, `badge`, `impact`, `summary`, `architecture[]`, `stack[]`, optional `repoUrl`).

**Why this matters:** Whenever you get a new role, certification, or project, you only edit `profile.ts` or `projects.ts`—the UI updates automatically across cards, filters, and the `⌘K` console.

---

### Step 3: Design System & Dark/Light Theme (`src/styles/global.css` & `src/layouts/Layout.astro`)
1. **CSS Custom Properties (`:root` and `html.light`):**
   * Dark Obsidian is the default (`--bg-primary: #070b12`, `--accent-cyan: #22d3ee`, `--accent-emerald: #10b981`, `--accent-amber: #f59e0b`).
   * Light Mode overrides those exact CSS variables when the `.light` class is added to `<html>`.
   * A subtle 44px×44px telemetry grid is drawn on `body` using CSS `linear-gradient`.
2. **Preventing Theme Flicker:**
   * In `src/layouts/Layout.astro`, a tiny inline `<script is:inline>` runs in `<head>` before the page paints, checking `localStorage.getItem('theme')` and applying `html.light` immediately if saved.

---

### Step 4: How Each Interactive Component Works (`src/components/`)

1. **`Navbar.tsx`**
   * Sticky glassmorphism bar (`backdrop-blur-md`).
   * Theme toggle updates `document.documentElement.classList.toggle('light')` and persists the choice in `localStorage`.
   * Clicking **Console (`⌘K`)** dispatches a browser event: `window.dispatchEvent(new CustomEvent('open-systems-console'))`.

2. **`CommandConsoleModal.tsx`**
   * Listens for both `Ctrl/Cmd + K` (`keydown` event) and the `open-systems-console` custom event.
   * Implements a lightweight command parser (`whoami`, `ls projects`, `inspect roce`, `inspect smmu`, `skills <topic>`, `certs`, `goto <section>`, `clear`, `help`).
   * When `goto <section>` runs, it calls `document.getElementById(sec)?.scrollIntoView({ behavior: 'smooth' })` and closes the modal.

3. **`ArchitectureExplorer.tsx`**
   * Models your stack as structured data (`ARCH_MODES`) with 3 views:
     * `datapath`: Control & Data Path (`Host Runtime → PCIe EPC/EPF & ARM–DSP IPC → Hexagon/QuRT & DMA`)
     * `scaleout`: 192+ Device Scale-Out (`PCIe Switch Fabric → NCCL-Like Collectives → RDMA/RoCEv2 KV-Cache`)
     * `virtualization`: `SR-IOV & Gunyah → SMMUv3/IOVA → ARM TrustZone & MPU`
   * React `useState` tracks the active mode (`modeId`) and clicked hardware block (`selectedNodeId`), updating the right-hand engineering inspector panel instantly.

4. **`ProjectShowcase.tsx`**
   * Uses `useMemo` to filter `CASE_STUDIES` by category pill + live text query across title, summary, and stack tags.
   * Clicking a card sets `selected` state and opens a keyboard-dismissible (`Escape`) modal showing the architectural breakdown.
   * **Live GitHub Repo Sync:** Inside `useEffect`, it calls `https://api.github.com/users/SanjaySuthar-ECE/repos?sort=pushed&per_page=10` (with an `AbortController` cleanup). If GitHub's public API responds, it filters out forks and profile README repos and renders live stars/languages; if offline or rate-limited, it seamlessly displays `FALLBACK_REPOS`.

5. **`ExperienceTimeline.tsx` & `SkillsMatrix.tsx`**
   * `ExperienceTimeline.tsx` renders an accordion per Qualcomm workstream (`activeWorkstream` state) plus career progression pills.
   * `SkillsMatrix.tsx` filters `SKILL_DOMAINS` by domain tab and displays your education & certifications.

---

### Step 5: Privacy-Safe Printable Resume Page (`src/pages/resume.astro`)
* Rather than publishing your raw PDF (which contained your personal mobile number), `/resume` (`src/pages/resume.astro`) renders a clean, print-ready resume directly from `src/data/profile.ts` with a **Print / Save as PDF** (`window.print()`) button and `print:` CSS styles.
* Your original source PDF remains safely gitignored in `resume/` locally.

---

### Step 6: Antigravity Agentic Setup & CI/CD
* **`GEMINI.md`**: Always-on workspace rules telling Antigravity your design tokens, data schema locations, security rule (no secrets), and build verification steps.
* **`.agents/skills/add-project/SKILL.md` & `.agents/skills/sync-resume/SKILL.md`**: On-demand workflows loaded only when you ask Antigravity to add a project or sync a new resume.
* **`.github/workflows/deploy.yml`**: GitHub Actions workflow that automatically runs `npm ci` → `npm run build` → uploads `dist/` → deploys to GitHub Pages on every push to `main`.
* **`.gitignore`**: Excludes `node_modules/`, `dist/`, `.astro/`, `.env*`, and the raw `resume/` source folder so generated artifacts and raw source files aren't committed unnecessarily.

---

## 3. Useful Commands for Local Work

```bash
cd /home/sanjay/portfolio

# Start local dev server with hot reload (default http://localhost:4321)
npm run dev

# Build production static files into ./dist/
npm run build

# Preview the exact production ./dist/ build locally
npm run preview
```

---

## 4. Understanding Your Existing `SanjaySuthar` GitHub Page vs Root User Site

You currently have an older repo `https://github.com/SanjaySuthar-ECE/SanjaySuthar` containing a single `index.html` (which GitHub Pages serves at `https://sanjaysuthar-ece.github.io/SanjaySuthar/`).

You have two clean options:
1. **Option A — Root Domain (`https://sanjaysuthar-ece.github.io/`) [Recommended]:**
   * Create a repository named **`SanjaySuthar-ECE.github.io`** and push this project there.
   * Either archive/remove the old `SanjaySuthar` repo or replace its `index.html` with a `<meta http-equiv="refresh" content="0; url=https://sanjaysuthar-ece.github.io/">` redirect.
2. **Option B — Keep `https://sanjaysuthar-ece.github.io/SanjaySuthar/`:**
   * Set `base: '/SanjaySuthar'` in `astro.config.mjs` (and prefix `/resume/...` with `import.meta.env.BASE_URL`), then push this project to the `SanjaySuthar` repo's `main` branch and enable **Settings → Pages → Source: GitHub Actions**.
