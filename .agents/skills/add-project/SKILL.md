---
name: add-project
description: >-
  Use this skill when the user wants to add a new project or GitHub repository
  to the portfolio showcase.
---

# Add Portfolio Project

1. Gather the project details (or fetch the README/metadata via GitHub MCP `get_file_contents` if a GitHub repo URL is provided).
2. Add a structured entry in `src/data/projects.ts` (including `slug`, `title`, `category`, `impact`, `summary`, `stack`, `architectureLayers`, and `repoUrl`).
3. Ensure no private credentials or internal proprietary secrets are exposed.
4. Run `npm run build` and verify there are zero TypeScript or Astro build errors.
