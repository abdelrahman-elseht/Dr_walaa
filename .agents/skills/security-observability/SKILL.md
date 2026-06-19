---
name: security-observability
description: Use when adding API routes, revalidation, rate limiting, Sentry, logging, analytics, environment variables, privacy controls, or production deployment hardening.
---

# Security and Observability Skill

## Scope

This project has mostly static public pages. Security focus is on CMS boundaries, API routes, webhooks, secrets, and privacy.

## API route rules

Protect:
- `/api/revalidate`
- `/api/draft`
- `/api/disable-draft`
- any future form endpoint

Do not rate-limit normal public pages in a way that harms SEO crawling.

## Revalidation

- Sanity webhook must send a secret.
- Next.js endpoint must verify the secret before revalidating.
- Revalidate only relevant tags/paths.

## Environment variables

Use `.env.example` with placeholders:
- `NEXT_PUBLIC_SITE_URL`
- `NEXT_PUBLIC_SANITY_PROJECT_ID`
- `NEXT_PUBLIC_SANITY_DATASET`
- `SANITY_API_READ_TOKEN` if needed
- `SANITY_REVALIDATE_SECRET`
- `SENTRY_DSN`
- `NEXT_PUBLIC_GA_ID` optional

Never commit real secrets.

## Sentry

Add Sentry as production monitoring:
- errors
- performance traces
- structured logs where useful
- no session replay by default for medical/privacy reasons unless explicitly approved

## Analytics

- Include optional Google Analytics package/wrapper.
- Track CTA events without exposing patient data:
  - phone click
  - WhatsApp click
  - map click
  - Google reviews click
  - certificate view
- Do not track form contents or health conditions.

## Privacy

- Do not store patient medical data.
- Do not upload patient files.
- Testimonials must avoid unnecessary private medical details.
- Redact certificate scans if they expose sensitive IDs before publication.

## Acceptance

- Missing env vars fail gracefully in development or have clear warnings.
- Public site builds without private tokens when using fallback data.
- API endpoints reject unsigned requests.
