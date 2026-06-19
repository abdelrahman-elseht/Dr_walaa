---
name: deployment-vercel-sanity
description: Use when preparing Vercel deployment, Sanity project setup, environment variables, webhooks, preview mode, or production release for a new clinic.
---

# Deployment: Vercel + Sanity Skill

## Goal

Deploy the clinic template safely with separate infrastructure per client.

## Vercel

Expected:
- one Vercel project per client
- env vars configured per environment
- production domain connected
- preview deployments enabled

## Sanity

Expected:
- one Sanity project or dataset per client
- Studio embedded at `/studio`
- doctor gets editor permissions
- developer/admin controls schema and deployment
- image assets stored in Sanity when final

## Required env vars

- `NEXT_PUBLIC_SITE_URL`
- `NEXT_PUBLIC_SANITY_PROJECT_ID`
- `NEXT_PUBLIC_SANITY_DATASET`
- `SANITY_REVALIDATE_SECRET`
- `SENTRY_DSN`
- `NEXT_PUBLIC_GA_ID` optional

## Webhook

Create Sanity webhook:
- Trigger on create/update/delete of content docs.
- Target `/api/revalidate`.
- Include secret.
- Revalidate tags based on document type.

## Build verification

Before deploy:
- `npm install`
- `npm run lint`
- `npm run typecheck`
- `npm run build`

## Post-deploy verification

- Homepage loads.
- `/certificates` loads.
- `/services` loads.
- `/articles` loads.
- `/studio` loads for authorized users.
- Phone and WhatsApp links work.
- Sitemap and robots are accessible.
- Sentry receives test error only in a safe test route or staging, not public production.
