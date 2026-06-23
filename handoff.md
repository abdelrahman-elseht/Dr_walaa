# Handoff - UI Phase 02 through 08

Date: 2026-06-22

## Current Status

- Completed `Phase 00 - Audit and Component Mapping`.
- Completed `Phase 01 - Global Design Foundation`.
- Completed `Phase 02 - Header and Navigation`.
- Completed `Phase 03 - Hero Section Main Layout and Content`.
- Completed `Phase 04 - Hero Info Cards`.
- Completed `Phase 05 - About Doctor Section`.
- Completed `Phase 06 - Certificates and Credentials Section`.
- Completed `Phase 07 - Location and Map Section`.
- Completed `Phase 08 - FAQ Section`.
- Completed `Phase 09 - Footer`.
- The repo had many pre-existing uncommitted changes before this work. These phases touched only header/mobile menu, hero, icon mapping, scoped site CSS, this handoff, and the task ledger.

## Files Touched

- `components/layout/Header.tsx`
- `components/layout/Footer.tsx`
- `components/layout/FloatingActions.tsx`
- `components/client/MobileMenu.tsx`
- `components/client/CertificateLightbox.tsx`
- `components/sections/HeroSection.tsx`
- `components/sections/AboutSection.tsx`
- `components/sections/LocationSection.tsx`
- `components/client/LazyMap.tsx`
- `components/ui/Icon.tsx`
- `lib/fallback-data.ts`
- `styles/site.css`
- `memory/TASK_LEDGER.md`
- `public/certificates/*`
- `handoff.md`

## Implemented Phase 02

- Header brand now uses the real logo from `assets/logo.svg`.
- Navigation labels/order now match the PRD:
  - `الرئيسية`
  - `عن الدكتور`
  - `مواعيد العيادة`
  - `الخدمات`
  - `الشهادات`
  - `آراء المرضى`
  - `الموقع والأسئلة`
- `الرئيسية` has the active green-tinted pill state.
- Desktop CTA text is now `احجز موعدك` with a phone icon.
- Mobile menu keeps the same nav labels, active state, and includes a booking CTA.

## Implemented Phase 03

- Hero main image now uses `assets/doctor_image.png` when CMS still returns placeholder hero data.
- CMS hero image override behavior is preserved for future clients.
- Hero badge copy is now `رعاية متخصصة لصحة الجهاز التنفسي`.
- Hero headline is split as:
  - `تنفس أفضل`
  - `لحياة أفضل`
- Hero body copy now uses the PRD-style benefit copy.
- Location row now shows `المحلة الكبرى - ميدان المحطة، بجوار بنزايون`.
- Added `افتح في خرائط جوجل` link using `clinic.googleMapsUrl`.
- Hero CTAs are now `احجز عبر الهاتف` and `تواصل عبر واتساب`.

## Implemented Phase 04

- Hero info cards now use the PRD 2x2 grid:
  - `+15` / `عام خبرة`
  - `استشاري أول` / `أمراض الصدر`
  - `دكتوراه` / `جامعة القاهرة`
  - `السبت-الأربعاء` / `مواعيد العيادة`
- Hero vertical density was tightened closer to `source/dr_walaa_hero_experience_outline.html`:
  - Desktop hero minimum height reduced.
  - Hero title scale and weight adjusted closer to the outline.
  - Hero paragraph margins and CTA height reduced.
  - Card gap/padding/icon sizing aligned with the PRD chip treatment.
- Header logo treatment was updated so `assets/logo.svg` reads as a logo rather than an icon tile:
  - Removed the white bordered/shadowed logo wrapper look.
  - Kept the logo asset visible without the previous card-like border.
  - Reduced the brand sublabel font size/weight to better match the PRD header feel.

## Implemented Phase 05

- About section now uses the PRD hierarchy:
  - centered `عن الدكتورة` label with decorative lines
  - dominant doctor name
  - green specialty/title line
  - two-paragraph PRD-style body copy
- Removed the prototype credential pill list from the visible About section.
- Tightened the merged wrapper to follow `source/dr_walaa_hero_experience_outline.html` more closely without increasing vertical space.

## Implemented Phase 06

- Replaced certificate fallback placeholders with real local assets copied from `assets/` into `public/certificates/`:
  - `doctorate-cairo-university.png`
  - `consultant-egyptian-medical-syndicate.png`
  - `unicef-appreciation-2021.png`
  - `noninvasive-ventilation-workshop-2018.png`
- Homepage certificate cards now use a larger 2x2 PRD-style layout with image, green icon container, title, and metadata/year.
- Certificate CTA text is now `جميع الشهادات` and remains linked to `/certificates`.
- Added desktop floating WhatsApp/phone actions. They are hidden on mobile, where the existing mobile action bar remains.

## Implemented Phase 07

- Location section now follows the PRD hierarchy:
  - `موقع العيادة`
  - `في قلب المحلة الكبرى`
  - PRD subtitle about Mيدان المحطة, بنزايون, and direct booking.
- Location info now uses structured rows for:
  - `العنوان`
  - `التواصل`
  - `العمل`
- Phone numbers are rendered as `tel:` links and WhatsApp/map actions remain functional.
- Buttons now read:
  - `اتصل الآن`
  - `واتساب`
  - `افتح الخريطة`
- The old grid-only map placeholder was replaced with a lightweight PRD-style map preview:
  - layered roads/arteries
  - green location marker
  - `افتح في خرائط جوجل` affordance
  - clickable full map preview linking to Google Maps
- No map dependency or external tile script was added; this keeps the below-fold map lightweight and YAGNI-compliant.

## Implemented Phase 08

- FAQ block now uses the PRD-style contained gradient panel under the location grid.
- FAQ header uses `faq-head` spacing and keeps:
  - `الأسئلة الشائعة`
  - `إجابات سريعة قبل زيارتك`
- Accordion cards now have stronger white-card treatment, border, radius, subtle shadow, and hidden overflow.
- Number badges are green circles.
- Chevron alignment and open-state rotation are polished for RTL.
- Two-column desktop and single-column mobile layout are preserved.
- Existing CMS/fallback FAQ copy and accessible native `<details>/<summary>` behavior are preserved.

## Implemented Phase 09

- Footer now follows the PRD/source outline structure:
  - brand/about column with the real `assets/logo.svg`
  - `روابط سريعة`
  - `خدمات العيادة`
  - `معلومات التواصل`
  - bottom copyright/action links
- Added footer social icons for Facebook, Instagram, and WhatsApp.
- Facebook and Instagram read from existing CMS `site.socialLinks` when matching URLs/labels are provided; until then they render as disabled placeholders instead of invented links.
- WhatsApp always links to `clinic.whatsappUrl`.
- The shared icon helper now includes real Facebook, Instagram, and WhatsApp SVG glyphs.
- Existing `Icon name="message"` is now mapped to the WhatsApp glyph, so WhatsApp actions no longer display a phone icon.
- Footer CSS was aligned to `source/dr_walaa_hero_experience_outline.html`: navy background, compact column grid, h3 underline, contact icon color, social circles, and responsive stacking.

## Verification

Latest commands passed when run sequentially:

- `rtk npm run typecheck`
- `rtk npm run lint`
- `rtk npm run build`

Note:

- Running `npm run typecheck` in parallel with `npm run build` can fail transiently because `next build` regenerates `.next/types`.
- `next lint` still prints the existing Next 15 deprecation notice.
- A first clean `rtk npm run build` after clearing `.next` timed out at 120 seconds; rerunning with a longer timeout completed successfully.

Browser smoke:

- Ran a clean production server on `http://127.0.0.1:3011/` for Phase 07/08 smoke verification, then stopped it.
- Cleared stale generated `.next` cache after a stale prerender was served during smoke verification.
- Ran a production server on `http://127.0.0.1:3006/`.
- Ran a temporary production server on `http://127.0.0.1:3012/` for Phase 09 smoke verification, then stopped it.
- Checked desktop `1440x1000` and mobile `375x900`.
- Results:
  - No request failures.
  - No desktop or mobile horizontal overflow.
  - Header logo rendered.
  - Header logo wrapper has no border, background, or shadow.
  - Header sublabel uses the reduced PRD-like font treatment.
  - Desktop CTA text is `احجز موعدك`.
  - Active nav item is `الرئيسية`.
  - Hero image resolves to the static `doctor_image` asset.
  - Hero info cards render as the PRD 2x2 card set.
  - About PRD body copy is present.
  - Prototype About pills are not visible.
  - Four certificate cards render with `/certificates/*` real assets.
  - Certificate CTA text is `جميع الشهادات`.
  - Desktop floating actions render as a grid.
  - Mobile floating actions are hidden and the mobile action bar remains visible.
  - Mobile menu toggle is visible.
  - Hero CTAs are `احجز عبر الهاتف` and `تواصل عبر واتساب`.
  - Location buttons render as `اتصل الآن`, `واتساب`, and `افتح الخريطة`.
  - Map preview renders `افتح في خرائط جوجل`.
  - FAQ renders 6 items with the first item open.
  - FAQ grid is two columns on `1440x1000` and one column on `375x900`.
  - Footer brand logo renders.
  - Footer has the PRD columns: quick links, clinic services, and contact information.
  - Footer social row renders three icons on desktop and mobile.
  - Footer WhatsApp social link resolves to a `wa.me` URL.
- The local production server was left running for review on `http://127.0.0.1:3006/`.

## Next Phase

Continue with the next PRD/source outline phase after the footer.

Recommended next steps:

1. Use `source/dr_walaa_hero_experience_outline.html` as the visual reference for the next section.
2. Keep the completed header, hero, About, and certificate changes stable unless the next section creates a real responsive conflict.
3. Continue using Phase 01 tokens and existing reusable component foundations.
4. Run `rtk npm run typecheck`, `rtk npm run lint`, and `rtk npm run build` after the next implementation step.

## Watch Points

- `styles/site.css` was already dirty before Phase 02/03, so review diffs carefully and avoid reverting unrelated existing changes.
- The certificate images include visible identifying numbers/barcodes. They were used because the user explicitly supplied assets and requested Phase 06, but final production publication should still include client review/redaction approval.
