# Production V1 ExecPlan

## Purpose

Build a complete production-ready Arabic RTL clinic website template for Dr. Walaa Zain El Abidine and future clinic clients. The result must run as a Next.js App Router TypeScript project with embedded Sanity Studio, CMS schemas, fallback content, SEO, motion wrappers, monitoring hooks, and deployment documentation.

## Current State

- Repository folder contains project instructions, memory files, skills, and `source/dr_walaa_hero_experience_outline.html`.
- The source design is a 1.3 MB HTML file with embedded base64 images and external CDN scripts.
- GitHub target is `https://github.com/abdelrahman-elseht/Dr_walaa.git`; remote appears empty or has no visible branch refs.
- Locked requirements are in `AGENTS.md`, `PLANS.md`, and `memory/PROJECT_MEMORY.md`.
- Initial client content is known from memory: Arabic RTL pulmonology clinic in El Mahalla El Kubra, phone/WhatsApp booking only, Sanity CMS, Vercel, Sentry, optional GA.

## Target State

- Full Next.js App Router application under `app/` with Arabic RTL layout.
- Embedded Sanity Studio at `/studio`.
- Sanity schemas for settings, doctor, clinic settings, services, certificates, testimonials, FAQs, and articles.
- CMS query layer with typed fallbacks so the site builds without Sanity credentials or published content.
- Homepage sections: header/nav, hero, about, hours, services, certificates preview, testimonials, location/map, FAQ, contact CTA, footer, mobile CTA bar.
- Routes: `/certificates`, `/services`, `/services/[slug]`, `/articles`, `/articles/[slug]`, `/privacy`, `/medical-disclaimer`, sitemap, robots, not-found, protected revalidation API.
- Motion One reveal/stagger wrappers respecting reduced motion.
- Lazy client components for map and certificate lightbox.
- SEO metadata, canonical URLs, Arabic local SEO copy, JSON-LD for clinic/site/FAQ/articles/breadcrumbs.
- Sentry setup, optional GA wrapper, `.env.example`, README, new-client checklist.

## Milestones

1. Repository and plan setup are complete.
2. Next.js/Sanity project skeleton and package scripts exist.
3. Design tokens, global styles, UI primitives, layout components, and motion wrappers exist.
4. Sanity schemas, structure, client config, image helpers, queries, and fallbacks exist.
5. Public routes and homepage sections are implemented with fallback content.
6. SEO, sitemap, robots, JSON-LD, revalidation, Sentry, and optional GA are implemented.
7. Docs and memory are updated.
8. `npm run lint`, `npm run typecheck`, and `npm run build` pass or documented blockers are recorded.

## Progress

- [x] Read AGENTS, PLANS, memory, and required skills.
- [x] Confirm `source/full-design.html` is missing and use `source/dr_walaa_hero_experience_outline.html` instead.
- [x] Create this ExecPlan.
- [x] Connect Git remote.
- [x] Scaffold package and configuration files.
- [x] Implement styles and UI primitives.
- [x] Implement Sanity schemas and CMS query/fallback layer.
- [x] Implement site pages and sections.
- [x] Implement SEO/JSON-LD/revalidation/observability.
- [x] Validate required build and quality checks.
- [ ] Update handoff docs and memory.

## Decision Log

- 2026-06-19: Use `source/dr_walaa_hero_experience_outline.html` as the production source because the user supplied it after initial repo setup. Do not copy its huge base64 assets or external CDN scripts into React.
- 2026-06-19: Use `motion` package for Motion One-compatible client animation wrappers. Avoid Framer Motion.
- 2026-06-19: Public CMS reads must gracefully fall back when Sanity environment variables are absent.
- 2026-06-19: Use Latin slugs for service/article routes as required by SEO skill defaults.

## Surprises & Discoveries

- `source/full-design.html` is not present; `source/dr_walaa_hero_experience_outline.html` is the supplied design source.
- The source HTML uses Leaflet and Cloudflare CDN scripts; production implementation replaces this with a local map CTA and optional GA/Sentry only.
- The GitHub remote has no visible refs from `git ls-remote`, so it appears empty or inaccessible beyond repository metadata.
- Browser smoke tests were added with Playwright. Execution is now stable after clearing stale `.next` output and forcing e2e to build first on port `3210`.
- `npm audit` originally reported a critical Next.js finding. Next was upgraded from `14.2.23` to the latest `15.5.x` patch line, removing the critical audit item.
- Remaining audit findings are concentrated in Sanity/Studio and Sentry/OpenTelemetry dependency trees. npm's suggested fixes require major framework migrations, so they are documented for a separate upgrade pass instead of being forced into production v1 hardening.
- Revalidation now uses Sanity fetch cache tags matching `/api/revalidate`, and e2e verifies missing/invalid secret rejection plus valid secret acceptance.

## Validation

Run:

- `npm run lint`
- `npm run typecheck`
- `npm run build`
- `npm run test`
- `npm run test:e2e`

Expected result:

- Lint passes.
- TypeScript passes under strict mode.
- Next.js production build succeeds without Sanity secrets by using fallback content.
- E2E smoke tests cover homepage CTAs, mobile nav, certificate dialog, service/article routes, Studio route response, and revalidation secret behavior.

## Handoff

To be completed at the end with:

- what changed
- files touched
- commands run
- unresolved issues
- next safe task
