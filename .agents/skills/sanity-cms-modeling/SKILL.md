---
name: sanity-cms-modeling
description: Use when creating or editing Sanity schemas, Studio structure, GROQ queries, preview setup, validation, and CMS fields for the clinic template.
---

# Sanity CMS Modeling Skill

## Goal

Make public content editable by a non-technical doctor while protecting layout integrity.

## Studio behavior

- Embed Studio at `/studio`.
- Use Arabic field titles/descriptions where practical.
- Keep forms simple.
- Use singletons for global documents.
- Use validation for required public fields.
- Use visibility/published toggles for optional content.
- Do not allow arbitrary raw HTML/JS.

## Required document types

### `siteSettings` singleton

Fields:
- siteName
- defaultSeoTitle
- defaultSeoDescription
- keywords
- ogImage
- logo
- primaryColor
- secondaryColor
- fontFamily from whitelist
- social links
- analytics IDs optional

### `doctor` singleton

Fields:
- name
- title
- shortBio
- longBio
- experienceYears
- degree
- credentials
- photo
- heroImage
- specialty keywords
- SEO fields

### `clinicSettings` singleton

Fields:
- clinicName
- phone
- mobile
- whatsapp
- email optional
- address lines
- city
- governorate
- country
- googleMapsUrl
- latitude
- longitude
- openingHours array
- emergency disclaimer
- price disclaimer

### `service`

Fields:
- title
- slug
- summary
- body
- iconKey
- category
- priceMode: hidden | exact | from | range
- price
- priceFrom
- priceTo
- currency default EGP
- priceNote
- showPrice
- featured
- order
- published
- seo

### `certificate`

Fields:
- title
- issuingOrganization
- issueDate or issueYear
- category
- image
- pdf optional
- altText
- featured
- order
- published

### `testimonial`

Fields:
- displayName
- text
- rating
- source: manual | google | facebook | whatsapp
- sourceUrl optional
- featured
- order
- published

### `faq`

Fields:
- question
- answer
- category
- order
- published

### `article`

Fields:
- title
- slug
- summary
- body portable text
- coverImage
- category
- author/reviewer
- publishedAt
- lastReviewedAt
- sources
- relatedServices
- faq array
- published
- seo

## Query rules

- Keep GROQ queries in `sanity/queries`.
- Return only fields needed by each page.
- Sort by `order`, then date.
- Filter unpublished content by `published == true`.

## Fallback rules

If Sanity is unavailable or empty, use typed fallback content from `lib/fallback-data.ts`.

## Safety

Do not store patient records, medical history, private IDs, or sensitive attachments in Sanity.
