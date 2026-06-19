# AGENTS.md

## Role

You are building a production-ready Arabic RTL medical clinic website template for Dr. Walaa Zain El Abidine and future doctor clients.

## Always-loaded priorities

Keep this file concise. Detailed workflows live in `.agents/skills/*/SKILL.md` and must be invoked only when relevant.

## Project source of truth

Before implementing any major change, inspect only the relevant parts of:

- `memory/PROJECT_MEMORY.md`
- `memory/DECISIONS.md`
- `memory/TASK_LEDGER.md`
- `source/full-design.html` if present

Do not rely on chat history. Do not assume project details that are not in files. If uncertain, use safe defaults and record them in `memory/DECISIONS.md`.

## Non-negotiable product requirements

- Arabic RTL-first website.
- Initial client is Dr. Walaa Zain El Abidine, pulmonologist in El Mahalla El Kubra.
- The result must be reusable as a template for future clinics.
- Each future client should get separate Vercel, Sanity, and Sentry projects.
- Stack: Next.js App Router, TypeScript, Sanity CMS, Motion One / `motion`, Vercel, Sentry, optional Google Analytics package.
- No traditional custom backend/database. Sanity is the content backend.
- Booking is WhatsApp/phone only for MVP.
- Sanity must allow doctor/admin to add, edit, delete, reorder, publish/unpublish most public content.
- The "شاهد جميع الشهادات" button navigates to `/certificates`.
- Certificates page is a simple CMS-managed gallery with unlimited items.
- Keep the stock-style anonymous hero image or placeholder unless real assets are provided.

## Engineering defaults

- Server Components by default.
- Client Components only for animation wrappers, menus, lightboxes, maps, analytics, or browser-only behavior.
- No hardcoded client data except fallback seed content.
- Use TypeScript strict mode.
- Do not add dependencies without checking `package.json` and justifying the need.
- Prefer local dependencies over external CDN scripts.
- Use `next/image` with Sanity image CDN or local placeholders.
- Use CSS tokens/design tokens. Do not scatter raw colors through components.
- Respect `prefers-reduced-motion`.
- Validate with `npm run lint`, `npm run typecheck`, and `npm run build` where available.

## Context and token discipline

- Do not paste or read huge files wholesale unless necessary.
- For the HTML design file, use `rg`, targeted extraction, or scripts to find section IDs/classes.
- Summarize discoveries in `memory/TASK_LEDGER.md`.
- Keep generated documentation concise and actionable.
- Avoid duplicated instructions across files.

## Done means

A task is not complete until:
- The behavior is implemented.
- It builds or the reason it cannot build is clearly documented.
- CMS-driven content has fallback data.
- SEO and accessibility are not regressed.
- Relevant docs/memory are updated.
