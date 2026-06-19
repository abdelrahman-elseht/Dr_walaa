---
name: motion-performance
description: Use when adding scroll animations, reveal/fade/scale/stagger effects, Motion One integration, lazy loading, or performance-sensitive UI behavior.
---

# Motion and Performance Skill

## Motion library

Use Motion One / the `motion` package. Do not use Framer Motion unless explicitly requested.

## Allowed motion

- fade in
- fade up
- soft scale in
- staggered cards
- hover lift
- subtle shadow transitions

## Forbidden motion

- heavy parallax
- bouncing
- spinning
- infinite attention loops
- animating layout properties like height/top/left
- motion that makes medical content harder to read

## Implementation rules

- Animate only `opacity`, `transform`, and occasionally `filter` if cheap.
- Keep durations around 300–600ms.
- Use a single shared `Reveal` or `Stagger` client wrapper.
- Use `prefers-reduced-motion` to disable or simplify all motion.
- Do not make every component a client component just for animation.
- Lazy-load map and lightbox components.

## Performance targets

- Lighthouse 95+ target.
- Optimize LCP image.
- Use `next/image`.
- Avoid external CDN scripts.
- Keep initial JS small.
- Use dynamic imports for heavy browser-only code.

## Acceptance

- Site remains readable with motion disabled.
- No layout shift caused by animation.
- No map JS in initial critical path.
- No unnecessary hydration of static content.
