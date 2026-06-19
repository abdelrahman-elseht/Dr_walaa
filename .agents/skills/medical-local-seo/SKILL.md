---
name: medical-local-seo
description: Use when implementing Arabic medical SEO, metadata, sitemap, robots, JSON-LD, article SEO, service pages, or local-search placeholders.
---

# Medical Local SEO Skill

## Goal

Make the Arabic clinic website strong for local searches while avoiding unsupported medical claims.

## Target language

Arabic content, Arabic metadata, Arabic headings, Arabic schema text where appropriate.

## Placeholder keyword themes

Use as placeholders until client approves:
- دكتور صدر في المحلة الكبرى
- دكتور حساسية وصدر بالمحلة
- استشاري أمراض صدر المحلة الكبرى
- قياس وظائف الرئة في المحلة
- جلسات استنشاق بالمحلة الكبرى
- علاج الربو في المحلة الكبرى
- علاج حساسية الصدر
- دكتور جهاز تنفسي المحلة

## Required SEO files/features

- `app/sitemap.ts`
- `app/robots.ts`
- `generateMetadata` for dynamic pages
- canonical URL handling
- Open Graph image fallback
- JSON-LD for:
  - Physician or MedicalClinic
  - WebSite
  - FAQPage when FAQs exist
  - Article for article pages
  - BreadcrumbList for nested pages

## Medical content safety

- Do not claim guaranteed cures.
- Do not imply emergency service unless explicitly provided.
- Add medical disclaimer pages.
- Add price disclaimer if prices are shown.
- Articles must have reviewer/last reviewed fields.
- Prefer educational wording:
  - "يساعد في"
  - "قد يساهم"
  - "يتم تحديد العلاج بعد الكشف"
- Avoid:
  - "شفاء مضمون"
  - "أفضل دكتور" unless backed by approved source
  - unverifiable claims

## Route defaults

Use Latin URLs by default:
- `/certificates`
- `/services`
- `/services/asthma-treatment`
- `/articles`
- `/articles/asthma-symptoms`

Arabic slugs may be supported later if explicitly requested.

## Acceptance

- Every indexable page has unique title and description.
- Local city and specialty appear naturally in metadata.
- JSON-LD is valid JSON and does not expose placeholders as facts if marked unknown.
