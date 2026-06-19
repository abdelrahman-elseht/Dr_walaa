---
name: intake-and-exec-plan
description: Use before building production v1, before major refactors, or when converting a full HTML design into a Next.js/Sanity template. Creates a self-contained execution plan.
---

# Intake and ExecPlan Skill

## Inputs

Expected inputs:
- `source/full-design.html`
- `memory/PROJECT_MEMORY.md`
- current repository tree
- package manager and package files

## Steps

1. Confirm source files exist.
2. Inspect package manager:
   - `ls`
   - check for `package.json`, lockfiles, `next.config.*`, `tsconfig.json`
3. Inspect source design by section using `rg`, not full-file loading.
4. Create an ExecPlan file under `plans/` named after the task, for example:
   - `plans/production-v1.md`
5. The ExecPlan must follow `PLANS.md`.
6. Resolve non-blocking ambiguity with safe defaults and record decisions.
7. Do not ask the user for next steps unless secrets or unavailable assets block progress.

## Required plan content for this project

The plan must include:
- Next.js App Router setup
- Sanity Studio and schemas
- CMS-driven home page
- certificates gallery page
- services and articles routes
- design token extraction
- Motion One scroll animation system
- SEO and JSON-LD
- Sentry and optional Google Analytics package
- Vercel deployment assumptions
- validation commands
