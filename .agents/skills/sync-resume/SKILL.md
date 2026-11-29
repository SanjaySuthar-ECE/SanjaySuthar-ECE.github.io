---
name: sync-resume
description: >-
  Use this skill when the user updates their resume PDF or asks to sync experience,
  skills, certifications, or education across the portfolio.
---

# Sync Resume Data

1. Read the latest PDF or markdown resume in `resume/`.
2. Update `src/data/profile.ts` with any new roles, achievements, skills, or certifications.
3. Keep public contact details clean (verify with the user before exposing phone numbers publicly).
4. Run `npm run build` to verify the static output compiles cleanly.
