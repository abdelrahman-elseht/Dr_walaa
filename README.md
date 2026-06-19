# Dr. Walaa Clinic Template

Production-ready Arabic RTL medical clinic website template for Dr. Walaa Zain El Abidine and future clinic clients.

## Stack

- Next.js App Router + TypeScript
- Sanity CMS embedded at `/studio`
- Motion One via `motion`
- Sentry-ready Next.js config
- Optional Google Analytics wrapper
- Vercel deployment target

## Setup

```bash
npm install
cp .env.example .env.local
npm run dev
```

The public site works with fallback content before Sanity is populated.

## Environment

Required production variables:

- `NEXT_PUBLIC_SITE_URL`
- `NEXT_PUBLIC_SANITY_PROJECT_ID`
- `NEXT_PUBLIC_SANITY_DATASET`
- `SANITY_REVALIDATE_SECRET`
- `SENTRY_DSN`

Optional:

- `NEXT_PUBLIC_GA_ID`
- `SANITY_API_READ_TOKEN` if private dataset reads are needed later

## Required Checks

```bash
npm run lint
npm run typecheck
npm run build
npm run test:e2e
```

`npm run test:e2e` builds first and starts a fresh production server on port `3210` with a local test revalidation secret.

## Main Routes

- `/`
- `/certificates`
- `/services`
- `/services/[slug]`
- `/articles`
- `/articles/[slug]`
- `/privacy`
- `/medical-disclaimer`
- `/studio`

## Sanity Studio

Studio is embedded at `/studio` and uses the project/dataset from `.env.local`.

For a new clinic, create the singleton documents first:

- Site settings
- Doctor
- Clinic settings

Then add services, certificates, testimonials, FAQs, and articles. Public queries only return documents where `published` is enabled, with fallback content used when Sanity is empty or unavailable.

## Revalidation Webhook

Create a Sanity webhook that sends `POST` requests to:

```text
https://your-domain.example/api/revalidate
```

Set header:

```text
x-sanity-secret: <SANITY_REVALIDATE_SECRET>
```

The endpoint rejects missing/invalid secrets with `401`. Valid requests revalidate the homepage, matching cache tags, and relevant listing/detail paths for services, articles, and certificates.

## Audit Notes

`next` and `eslint-config-next` are pinned to the latest Next 15.5 patch line used by this project. Remaining `npm audit` findings currently come from Sanity/Studio and Sentry/OpenTelemetry dependency trees; npm's suggested fixes require major upgrades to Sanity 5/6, Next 16, React 19, and Sentry 10, so handle them as a separate migration with full Studio and production smoke testing.

## Source Design

The production implementation is based on:

`source/dr_walaa_hero_experience_outline.html`
