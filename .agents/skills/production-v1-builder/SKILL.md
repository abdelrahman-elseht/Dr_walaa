---
name: production-v1-builder
description: Use when the user asks to create or upgrade the full downloadable production v1 project from the supplied HTML and locked requirements.
---

# Production V1 Builder Skill

## Goal

Create the complete downloadable project, not snippets and not a phased plan.

## Required output

A complete repository folder with:
- Next.js App Router project
- embedded Sanity Studio
- all schemas
- CMS queries
- fallback data
- full home page sections
- `/certificates` gallery
- `/services` and service details
- `/articles` and article details
- privacy/disclaimer pages
- SEO system
- Motion One reveal/stagger system
- lazy map
- Sentry config
- optional GA wrapper
- reusable template docs
- `AGENTS.md`, `PLANS.md`, memory files, and skills if requested

## Implementation order

1. Read memory and source HTML.
2. Create or update ExecPlan.
3. Bootstrap project files.
4. Add design tokens and global styles.
5. Add Sanity schemas and queries.
6. Add fallback data.
7. Build layout and sections.
8. Build gallery/lightbox/map client components.
9. Add SEO, sitemap, robots, JSON-LD.
10. Add monitoring/analytics wrappers.
11. Add tests/check scripts.
12. Build and fix errors.
13. Zip final project.

## Do not

- Do not stop after snippets.
- Do not leave empty placeholder pages if content exists in fallback data.
- Do not omit certificates page.
- Do not omit CMS editability for required content.
- Do not hardcode Dr. Walaa values outside fallback/seed data.
