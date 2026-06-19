---
name: template-clientization
description: Use when making the project reusable for future clinics, adding branding configuration, seed data, onboarding docs, or client setup checklists.
---

# Template Clientization Skill

## Goal

Ensure the project is a reusable clinic website template, not hardcoded only for Dr. Walaa.

## Reuse model

Each future client gets:
- separate GitHub repo from template
- separate Vercel project
- separate Sanity project/dataset
- separate Sentry project
- separate domain and environment variables

## Must be configurable

Via Sanity and tokens:
- doctor name/title/bio
- clinic name
- contact info
- WhatsApp/phone
- address/coordinates
- hours
- services/prices
- certificates
- testimonials
- FAQs
- articles
- logo
- colors from whitelist
- font from whitelist
- social links
- SEO defaults

## Must remain code-controlled

- layout structure
- allowed component types
- typography scale
- spacing system
- accessibility behavior
- security boundaries
- API routes
- schema definitions

## Files to maintain

- `README.md`
- `NEW_CLIENT_CHECKLIST.md`
- `memory/PROJECT_MEMORY.md`
- `.env.example`
- `sanity/seed` if implemented
- `styles/tokens.css`

## New client checklist must include

- clone template
- install dependencies
- create Sanity project/dataset
- configure env vars
- import seed data
- replace branding
- upload assets
- configure Sentry
- configure optional GA
- connect Vercel
- set domain
- submit sitemap to Google Search Console
