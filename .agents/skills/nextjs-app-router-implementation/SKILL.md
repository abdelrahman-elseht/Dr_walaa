---
name: nextjs-app-router-implementation
description: Use when creating or modifying the Next.js App Router website, routes, layouts, metadata, data fetching, ISR, and component boundaries.
---

# Next.js App Router Implementation Skill

## Project defaults

- Use TypeScript.
- Use App Router.
- Use Server Components by default.
- Use Client Components only for browser-only interactions.
- Keep routes static/ISR when possible.
- Use Sanity for content.

## Recommended route structure

- `app/layout.tsx`
- `app/(site)/page.tsx`
- `app/(site)/services/page.tsx`
- `app/(site)/services/[slug]/page.tsx`
- `app/(site)/certificates/page.tsx`
- `app/(site)/articles/page.tsx`
- `app/(site)/articles/[slug]/page.tsx`
- `app/(site)/privacy/page.tsx`
- `app/(site)/medical-disclaimer/page.tsx`
- `app/studio/[[...tool]]/page.tsx`
- `app/api/revalidate/route.ts`
- `app/sitemap.ts`
- `app/robots.ts`
- `app/not-found.tsx`

## Component boundary rules

Server Components:
- page composition
- CMS queries
- SEO data
- static sections

Client Components:
- mobile menu
- certificate lightbox
- map
- Motion One reveal wrappers
- analytics event tracking

## ISR and caching

Use tag-based revalidation where possible:
- `settings`
- `doctor`
- `services`
- `certificates`
- `testimonials`
- `faqs`
- `articles`

The revalidation API must validate a secret before calling revalidation.

## Fallback data

Every CMS query should have a typed fallback so the site runs before Sanity content is complete.

## Do not

- Do not fetch public CMS content client-side unless needed.
- Do not put secrets in client components.
- Do not use external CDN scripts for core dependencies.
- Do not block rendering on map JavaScript.
