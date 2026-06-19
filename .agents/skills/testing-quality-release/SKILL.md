---
name: testing-quality-release
description: Use before marking work complete, before producing a zip/release, or when adding tests, CI, linting, accessibility checks, or Vercel readiness.
---

# Testing, Quality, and Release Skill

## Required checks

Run available checks:
- `npm run lint`
- `npm run typecheck`
- `npm run build`

If a command does not exist, either add it or record why it is absent.

## Recommended scripts

In `package.json` include:
- `dev`
- `build`
- `start`
- `lint`
- `typecheck`
- `format`
- `format:check`
- `test`
- `test:e2e` if Playwright is installed

## Testing targets

Minimum:
- TypeScript compile
- Next build
- lint
- Sanity schema import validity

Recommended:
- Playwright smoke tests:
  - home page loads
  - mobile menu opens
  - certificate page loads
  - certificate lightbox opens
  - service page loads
  - article page loads
  - phone/WhatsApp links exist
- Accessibility:
  - headings order
  - keyboard navigation
  - dialog labels
  - color contrast
  - reduced motion

## Release checklist

Before zipping or pushing:
- No secrets in repo.
- `.env.example` is complete.
- README has setup steps.
- `memory/TASK_LEDGER.md` updated.
- `NEW_CLIENT_CHECKLIST.md` exists.
- Fallback content is clearly marked.
- Build status documented.

## Failure handling

If build fails because dependencies are not installed or network is unavailable, document:
- command run
- error summary
- likely fix
- whether code was still statically checked
