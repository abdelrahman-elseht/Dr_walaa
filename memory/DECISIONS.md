# Decision Log

Keep this file short. Add entries when implementation choices affect architecture, design, security, or future template reuse.

## 2026-06-19 — Initial locked decisions

- Use Next.js App Router + TypeScript + Sanity + Motion One / `motion`.
- Use Sanity as content backend; no custom database for MVP.
- Use phone/WhatsApp booking only.
- Use separate deployment/CMS/monitoring project per future client.
- Use Arabic RTL-first UI and rich local SEO.
- Use `/certificates` as simple unlimited CMS-managed gallery.
- Use curated CMS testimonials plus future Google Reviews link.
- Use Sentry production monitoring and optional Google Analytics package.
- Keep root `AGENTS.md` concise and use repo skills for focused workflows.

## 2026-06-20 — Sanity singleton identity

- Treat `siteSettings`, `doctor`, and `clinicSettings` as true Sanity singletons with stable document IDs equal to their schema type names.
- Preserve old random-ID singleton data through a backup-first migration before deleting duplicate published singleton documents.
