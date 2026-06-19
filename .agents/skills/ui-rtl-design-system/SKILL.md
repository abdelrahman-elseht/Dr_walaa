---
name: ui-rtl-design-system
description: Use when building UI components, design tokens, Arabic RTL layouts, responsive sections, accessibility, or client-brand customization.
---

# UI / RTL Design System Skill

## Goal

Create a premium medical UI that is clean, trustworthy, accessible, responsive, and reusable for future clients.

## Design rules

- Arabic RTL-first.
- High trust, medical, clean, premium but not flashy.
- Typography must be readable on mobile.
- Mobile CTA must remain visible.
- Use tokens for:
  - colors
  - typography
  - spacing
  - radius
  - shadows
  - container widths
  - motion durations

## Token files

Recommended:
- `styles/tokens.css`
- `styles/globals.css`

Tokens should include:
- `--color-primary`
- `--color-primary-dark`
- `--color-secondary`
- `--color-navy`
- `--color-surface`
- `--color-surface-soft`
- `--color-border`
- `--color-muted`
- `--radius-sm/md/lg/xl`
- `--shadow-sm/md/lg`
- `--font-body`
- `--container`
- `--header-height`

## Font customization

Support a whitelist:
- Readex Pro
- Cairo
- Tajawal
- IBM Plex Sans Arabic
- Noto Sans Arabic

Do not load arbitrary untrusted font URLs from CMS.

## Components

Create reusable components:
- Button
- Container
- SectionHeader
- Card
- Icon
- PriceDisplay
- OptimizedImage
- MobileActionBar

## Accessibility

- Keyboard-accessible menus and dialogs.
- Visible focus states.
- Meaningful alt text.
- Logical heading order.
- `aria-label` for icon-only controls.
- `prefers-reduced-motion`.
- Avoid color-only meaning.

## Responsive rules

- Support 320px width and above.
- Avoid horizontal overflow.
- Use `minmax(0, 1fr)` in grids.
- Apply `overflow-wrap` for long Arabic text/URLs.
