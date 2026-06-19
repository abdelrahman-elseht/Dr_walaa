---
name: html-design-extraction
description: Use when the user provides a full HTML design, asks to preserve the design, or asks to convert the HTML into componentized production code.
---

# HTML Design Extraction Skill

## Goal

Convert the supplied HTML design into clean, maintainable Next.js components while preserving the visible design as closely as possible.

## Source

Expected path:
`source/full-design.html`

## Extraction workflow

1. Locate global tokens:
   - search for `:root`
   - extract colors, radii, shadows, typography, container width, header height
   - move them into `src/styles/tokens.css` or `styles/tokens.css`

2. Locate page sections:
   - header/nav
   - hero
   - about
   - opening hours
   - services
   - certificates preview
   - testimonials
   - location/map
   - FAQ
   - contact CTA
   - footer
   - mobile CTA bar

3. Convert each section into a component:
   - `components/layout/Header.tsx`
   - `components/layout/Footer.tsx`
   - `components/sections/HeroSection.tsx`
   - `components/sections/AboutSection.tsx`
   - `components/sections/HoursSection.tsx`
   - `components/sections/ServicesSection.tsx`
   - `components/sections/CertificatesPreviewSection.tsx`
   - `components/sections/TestimonialsSection.tsx`
   - `components/sections/LocationSection.tsx`
   - `components/sections/FaqSection.tsx`
   - `components/sections/ContactCtaSection.tsx`

4. Replace hardcoded text with props from CMS queries and fallback data.

5. Replace embedded base64 images:
   - Prefer `/public/placeholders/*`.
   - Use Sanity image fields when CMS content exists.
   - Do not put long base64 strings in React files.

6. Preserve Arabic RTL behavior:
   - `<html lang="ar" dir="rtl">`
   - Right-aligned Arabic content unless the design says otherwise.
   - Phone numbers and times may use `dir="ltr"` where needed.

7. Preserve responsive behavior:
   - desktop layout
   - tablet behavior
   - mobile CTA bar
   - no horizontal overflow

## Acceptance

- Visual section order matches the HTML.
- "شاهد جميع الشهادات" navigates to `/certificates`.
- No giant inline assets in code.
- Design tokens are reusable for future clients.
