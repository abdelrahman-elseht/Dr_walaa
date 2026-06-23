# UI Implementation Task Plan: Prototype → PRD Alignment

## Purpose

This file breaks the UI migration from the placeholder prototype to the PRD version into focused, sequential phases. Each phase is intentionally scoped so an implementation LLM can work on one area at a time without drifting into unrelated sections.

**Prototype definition:** the version using placeholder illustration, placeholder certificate cards, simplified map grid, looser spacing, and generic data.

**PRD definition:** the version using real clinic branding, real doctor/respiratory image, real credential images, real location/contact data, refined buttons, tighter spacing, stronger hierarchy, and production-ready card/layout treatment the one in \\wsl.localhost\Ubuntu\home\abdelrahman\projects\Dr_walaa_prod\source\dr_walaa_hero_experience_outline.html .

---

## Global Execution Rules for the LLM

Before starting any phase:

1. Inspect the current implementation files and identify the component(s) responsible for the target section.
2. Do not modify unrelated sections during a phase.
3. Preserve RTL layout direction and Arabic copy alignment.
4. Reuse existing design tokens/classes when available.
5. If the project already has variables for colors, spacing, shadows, typography, breakpoints, and border radius, use them instead of introducing one-off values.
6. Do not remove accessibility attributes, semantic headings, link labels, or button labels.
7. Keep all phone, WhatsApp, and map links functional.
8. After completing a phase, verify desktop, tablet, and mobile behavior before moving to the next phase.

Implementation should happen in small commits or isolated patches using this structure:

```text
phase-00-audit
phase-01-global-foundation
phase-02-header-navbar
phase-03-hero-section
phase-04-hero-info-cards
phase-05-about-doctor
phase-06-certificates
phase-07-location-map
phase-08-faq
phase-09-final-cta-floating-actions
phase-10-responsive-qa-polish
```

---

# Phase 00 — Audit and Component Mapping

## Objective

Create a reliable map between the current prototype implementation and the PRD target sections before making UI changes.

## Scope

Only inspect and document. Do not change UI in this phase unless creating internal notes or comments is part of the workflow.

## Tasks

- Identify the components/files responsible for:
  - Header/navbar
  - Hero section
  - Hero image/illustration
  - Hero CTA buttons
  - Hero info cards
  - About doctor section
  - Certificates/credentials section
  - Location/map section
  - FAQ accordion
  - Final CTA/contact section
  - Floating WhatsApp/phone buttons
- Identify global style files:
  - CSS/Tailwind config/theme tokens
  - Font imports
  - Color variables
  - Shared button component
  - Shared card component
  - Shared section/container component
- Confirm whether the app uses:
  - Static HTML/CSS
  - React components
  - Next.js or another framework
  - Tailwind utilities
  - CSS modules
  - Styled components
  - A CMS/data file
- Locate current data sources for:
  - Doctor name
  - Specialty/title
  - Address
  - Phone numbers
  - Working hours
  - Certificates
  - Map coordinates/link
  - FAQ items

## Deliverable

A short internal mapping like:

```text
Header: components/Header.tsx
Hero: components/Hero.tsx
Hero cards: components/StatsCards.tsx
About: components/AboutDoctor.tsx
Certificates: components/Certificates.tsx
Location: components/Location.tsx
FAQ: components/FAQ.tsx
CTA: components/ContactCTA.tsx
Floating actions: components/FloatingActions.tsx
Global styles: app/globals.css + tailwind.config.ts
Data: data/doctor.ts
```

## Acceptance Criteria

- All major UI sections are mapped to files/components.
- Shared UI primitives are identified.
- No unrelated visual changes are made.

## LLM Prompt for This Phase

```text
Work only on Phase 00. Inspect the codebase and map each page section to the files/components that implement it. Do not modify the UI yet. Return a concise file/component map and any risks or unknowns.
```

---

# Phase 01 — Global Design Foundation

## Objective

Normalize the visual foundation so later phases use a consistent PRD-style system instead of one-off prototype styling.

## Scope

Global tokens, typography, layout containers, shared buttons, shared cards, shadows, borders, and section spacing.

Do not redesign individual sections yet.

## Target Direction

The PRD uses:

- Stronger navy/green hierarchy.
- More consistent card borders and shadows.
- Slightly tighter vertical rhythm than the prototype.
- More production-ready spacing.
- Rounded cards and sections with soft shadows.
- A broader brand palette that includes blue accents from the logo/map pin.

## Recommended Token Targets

Use existing project tokens where available. If missing, define equivalent tokens.


```

If the existing system already has equivalent values, map the PRD style to those existing values rather than duplicating.

## Tasks

### Typography

- Ensure Arabic text uses the project’s main Arabic font consistently.
- Keep headings bold and high contrast.
- Use tighter headline line-height for large hero headings.
- Use more comfortable body line-height in paragraph-heavy sections.
- Avoid mixing unrelated font families between prototype and PRD sections.

Suggested hierarchy:

```text
Hero heading desktop: 72–88px, 800/900 weight, tight line-height
Hero heading tablet: 56–64px
Hero heading mobile: 40–48px
Section heading desktop: 44–56px, 800/900 weight
Card title: 18–24px, 700/800 weight
Body text: 16–20px, 400/500 weight
Small metadata: 14–16px
Button text: 16–18px, 700/800 weight
```

Use responsive clamp values if the existing codebase supports them.

### Buttons

Normalize shared button behavior:

- Primary button:
  - Green background
  - White text
  - Phone icon if action is call/booking by phone
  - Stronger visual weight
- Secondary button:
  - White background
  - Green border
  - Green text
  - WhatsApp/map icon where relevant
- Button height:
  - Desktop: about 56–64px
  - Mobile: about 48–56px
- Button radius:
  - Medium-large rounded corners, not fully pill unless already used consistently
- Icon alignment:
  - RTL-aware: icon should sit naturally beside Arabic text
  - Consistent gap between icon and label

### Cards

Normalize shared card treatment:

- White background
- 1px light border
- Soft shadow
- 16–24px internal padding
- 16–22px border radius for small cards
- 24–32px border radius for large section wrappers

### Sections

- Use consistent max-width container.
- Remove excessive vertical whitespace from prototype, especially above hero.
- Preserve enough whitespace for premium medical feel.
- Ensure section backgrounds transition cleanly between white and light blue/green gradients.

## Acceptance Criteria

- Global tokens/components support the PRD look.
- No individual section is accidentally overhauled.
- Buttons and cards have consistent base styles.
- RTL typography remains correct.
- No regressions in mobile layout.

## LLM Prompt for This Phase

```text
Work only on Phase 01. Update the global UI foundation: tokens, typography scale, shared button styles, shared card styles, section containers, shadows, borders, and spacing utilities to support the PRD visual system. Do not redesign individual sections yet. Preserve RTL behavior and existing functionality.
```

---

# Phase 02 — Header and Navigation

## Objective

Convert the prototype header into the PRD-style production header with real branding, clearer active state, refined CTA button, and updated navigation labels/order.

## Scope

Header/navbar only.

Do not touch hero content or page sections.

## Prototype Issues

- Header is mostly text-only.
- Brand identity is weaker.
- Active nav state is understated.
- CTA copy varies between “احجز الآن” and “احجز موعدك”.
- Navigation labels differ from PRD.
- Header spacing/alignment is less refined.

## PRD Target

- Add real clinic logo beside the doctor/clinic name.
- Keep brand block on the right in RTL layout.
- Use active green-tinted pill for “الرئيسية”.
- Use consistent CTA: “احجز موعدك”.
- Use updated PRD navigation labels:

```text
الرئيسية
عن الدكتور
مواعيد العيادة
الخدمات
الشهادات
آراء المرضى
الموقع والأسئلة
```



## Tasks

### Brand Area

- Add real logo image/icon to the right-side brand block.
- Align logo vertically with doctor name and subtitle.
- Maintain correct RTL order.
- Ensure logo size does not distort header height.
- Suggested logo size but look the real prd and how it is done :
  - Desktop: 44–56px wide/high depending on asset shape
  - Mobile: 36–44px

### Navigation

- Update nav copy and order to PRD version.
- Add active-state pill for current page.
- Active pill should use soft green background and green text.
- Non-active items should use navy/gray text and clear hover state.
- Preserve anchors or routes.

### CTA Button

- Text: “احجز موعدك”
- Use phone icon.
- Use primary green styling.
- Ensure CTA remains visible on desktop.
- On mobile, either:
  - Keep CTA visible if space allows, or
  - Move CTA into mobile menu while keeping floating contact buttons available.

### Header Frame

- Keep light bottom divider.
- If PRD includes a thin top strip, implement only if it matches the final visual direction.
- Remove excessive vertical padding.
- Use consistent max-width container.

## Acceptance Criteria

- Real logo appears in the header.
- Active nav item is a green-tinted pill.
- CTA reads “احجز موعدك”.
- Nav labels match PRD.
- Header is visually compact and aligned.
- Mobile nav remains functional and readable.

## LLM Prompt for This Phase

```text
Work only on Phase 02. Update the header/navbar to match the PRD: real logo in the brand block, updated nav labels/order, active green pill state, compact alignment, and CTA text “احجز موعدك” with phone icon. Do not modify hero or any page section.
```

---

# Phase 03 — Hero Section Main Layout and Content

## Objective

Replace the prototype hero treatment with the PRD hero: real medical image, stronger headline hierarchy, updated badge, polished body copy, clearer location link, and appointment-specific CTAs.

## Scope

Hero section only, excluding the hero info cards if they are separate components. If cards are inside the hero component, isolate card layout work for Phase 04.

## Prototype Issues

- Uses abstract placeholder medical illustration.
- Hero text is strong but less dominant than PRD.
- Badge copy/icon differs.
- CTA copy is generic.
- Location line lacks direct Google Maps action.
- Initial prototype version has excessive whitespace before hero.

## PRD Target

- Left visual: real doctor/respiratory image, masked in an organic rounded/blob shape.
- Right content:
  - Badge: “رعاية متخصصة لصحة الجهاز التنفسي”
  - Main headline: “تنفس أفضل / لحياة أفضل” with navy then green split.
  - Body copy: more polished and benefit-driven.
  - Location with blue map icon and “افتح في خرائط جوجل”.
  - Buttons:
    - Primary: “احجز عبر الهاتف”
    - Secondary: “تواصل عبر واتساب”

## Tasks

### Hero Container

- Use max-width container aligned with header and later sections.
- Reduce excessive top whitespace compared with prototype.
- Keep balanced vertical padding:
  - Desktop: enough space to feel premium but not empty.
  - Mobile: avoid pushing content below fold unnecessarily.

### Hero Visual

- Replace placeholder illustration with real PRD doctor/respiratory image.
- Image should occupy the left side in RTL desktop layout.
- Use large rounded/blob mask similar to PRD.
- Preserve image aspect ratio.
- Avoid stretching/cropping the doctor image awkwardly.
- If the image includes the logo on the tablet, preserve it clearly.
- Add soft shadow or subtle background only if needed.

### Badge

- Update badge copy to:

```text
رعاية متخصصة لصحة الجهاز التنفسي
```

- Replace shield-only icon with lung/respiratory or brand-relevant icon if available.
- Style:
  - Soft green background
  - Green border/text
  - Rounded pill
  - Compact height

### Headline

- Keep copy:

```text
تنفس أفضل
لحياة أفضل
```

- First line navy.
- Second line green.
- Increase weight and dominance to match PRD.
- Use tight but readable line-height.
- Ensure Arabic diacritics/rendering do not collide.
- On mobile, scale down gracefully.

### Body Copy

Use PRD-style copy:

```text
تشخيص دقيق وعلاج فعال لأمراض الصدر والحساسية والجهاز التنفسي، مع متابعة تهتم براحتك وجودة حياتك.
```

If final approved content differs, use the approved content source and keep the PRD tone: clear, concise, benefit-driven.

### Location Row

- Address:

```text
المحلة الكبرى – ميدان المحطة، بجوار بنزايون
```

- Add blue map pin icon.
- Add link below or beside it:

```text
افتح في خرائط جوجل
```

- Link should open the correct map URL in a new tab if external.
- Use accessible label.

### CTA Buttons

- Primary button:

```text
احجز عبر الهاتف
```

- Secondary button:

```text
تواصل عبر واتساب
```

- Ensure buttons are same height.
- Primary is green-filled.
- Secondary is outlined.
- Icons align consistently in RTL.
- On mobile, stack or wrap cleanly.

## Acceptance Criteria

- Placeholder illustration is gone.
- Real PRD image appears with correct shape and crop.
- Hero headline is visually dominant and matches PRD navy/green split.
- Badge copy/icon matches PRD direction.
- CTA copy matches PRD.
- Location has map action.
- Hero spacing is tighter and cleaner than prototype.
- Mobile layout is not cramped.

## LLM Prompt for This Phase

```text
Work only on Phase 03. Update the hero main content to match the PRD: real doctor/respiratory image, PRD badge copy/icon, stronger headline hierarchy, PRD body copy, map link under the location, and CTA buttons “احجز عبر الهاتف” and “تواصل عبر واتساب”. Do not modify the hero info cards yet unless unavoidable; leave card redesign for Phase 04.
```

---

# Phase 04 — Hero Info Cards

## Objective

Convert the prototype’s inconsistent hero info cards into the PRD’s consistent 2×2 grid with real operational/credential information.

## Scope

Only the small cards below/near the hero CTAs.

Do not alter the main hero image/text unless fixing alignment caused by the card grid.

## Prototype Issues

- Card count is three.
- Card widths/heights are inconsistent.
- Content is generic.
- Layout feels asymmetric.

## PRD Target

A clean 2×2 grid with four cards:

1. `15+` / `عام خبرة`
2. `استشاري أول` / `أمراض الصدر`
3. `السبت–الأربعاء` / `مواعيد العيادة`
4. `دكتوراه` / `جامعة القاهرة`

## Tasks

### Layout

- Use a 2×2 grid on desktop/tablet where space allows.
- Use one-column stack on narrow mobile.
- All cards should have equal height and consistent width.
- Align grid with hero text column.
- Use consistent gap between cards.

### Card Styling

- White background.
- Light border.
- Soft shadow.
- Rounded corners.
- Consistent padding.
- Icon area aligned consistently.

### Content

Use PRD card content:

```text
15+
عام خبرة

استشاري أول
أمراض الصدر

السبت–الأربعاء
مواعيد العيادة

دكتوراه
جامعة القاهرة
```

### Icons

Suggested icon mapping:

- Experience: medal/award icon
- Consultant: shield/check or medical badge icon
- Schedule: calendar icon
- Doctorate: graduation cap icon

Icons should use consistent green stroke/fill treatment.

## Acceptance Criteria

- Four cards appear in a consistent 2×2 grid.
- Prototype’s three-card asymmetric layout is removed.
- Text matches PRD content.
- Icons are consistent.
- Cards align cleanly with hero content.
- Mobile stack is readable and does not overflow.

## LLM Prompt for This Phase

```text
Work only on Phase 04. Redesign the hero info cards into the PRD 2×2 grid with four equal cards: 15+ عام خبرة, استشاري أول أمراض الصدر, السبت–الأربعاء مواعيد العيادة, دكتوراه جامعة القاهرة. Keep styling consistent with the global card system. Do not alter other hero content.
```

---

# Phase 05 — About Doctor Section

## Objective

Update the about section from the prototype’s generic card into the PRD’s polished doctor profile section with stronger hierarchy, longer approved copy, and refined spacing.

## Scope

About doctor section only.

Do not modify certificates yet unless they are structurally inseparable; certificate changes belong to Phase 06.

## Prototype Issues

- Section card is visually simpler.
- Doctor name/title hierarchy is weaker.
- Uses badge pills that are not present in the PRD version.
- Copy is shorter and more generic.
- Vertical rhythm is less refined.

## PRD Target

- Large rounded section wrapper with white/light gradient treatment.
- Centered section label with decorative horizontal line.
- Doctor name large and bold.
- Specialty/title highlighted in green.
- More complete explanatory copy.
- Remove prototype badge pills if following PRD exactly.

## Tasks

### Section Wrapper

- Use a large rounded container.
- Apply white or very subtle blue/green gradient background.
- Use soft shadow and light border.
- Align max-width with the rest of the page.
- Ensure top/bottom padding is generous but not excessive.

### Section Label

- Text:

```text
عن الدكتورة
```

- Include decorative line like PRD if design system allows.
- Keep label centered.
- Use green accent.

### Name and Title

Name:

```text
د / ولاء زين العابدين عبد الغني عوض
```

Title:

```text
استشاري أول أمراض الصدر والحساسية والجهاز التنفسي
```

- Name should be the dominant section heading.
- Title should be green and visually prominent.

### Body Copy

Use PRD-style copy:

```text
خبرة أكاديمية وعملية في تشخيص وعلاج أمراض الجهاز التنفسي الحادة والمزمنة، مع الاعتماد على وسائل متابعة دقيقة وخطة علاج مناسبة لكل مريض.

الهدف هو تقديم رعاية طبية واضحة ومطمئنة تساعد المريض على التنفس بصورة أفضل وتحسين جودة حياته.
```

If the project stores content in data files, update the data source rather than hardcoding.

### Remove Prototype Pills

Remove or hide the prototype pill badges in this section if the PRD no longer uses them:

```text
استشاري أول أمراض الصدر والحساسية والجهاز التنفسي
عضو النقابة العامة لأطباء مصر
خبرة أكثر من 15 عاماً
```

Do not delete reusable badge components globally if other sections use them.

## Acceptance Criteria

- About section matches PRD hierarchy and spacing.
- Doctor name is large and bold.
- Specialty line is green and prominent.
- PRD-style paragraphs are present.
- Prototype pill badges are removed from this section.
- Section wrapper has refined rounded card/gradient treatment.
- Responsive behavior remains clean.

## LLM Prompt for This Phase

```text
Work only on Phase 05. Update the About Doctor section to match the PRD: larger rounded wrapper, centered green section label with decorative line, dominant doctor name, green specialty line, PRD-style body copy, and remove the prototype pill badges from this section. Do not modify certificates yet.
```

---

# Phase 06 — Certificates and Credentials Section

## Objective

Replace placeholder certificate illustrations with real certificate images and convert the credential cards into the PRD’s richer proof-oriented layout.

## Scope

Certificates/credentials section only.

## Prototype Issues

- Placeholder certificate drawings are used.
- Card content is generic.
- Real institution/date metadata is missing.
- Cards are shorter and less proof-oriented.

## PRD Target

A 2×2 grid of larger credential cards using real certificate scans/images and real metadata.

Cards:

1. Doctorate certificate
2. Consultant certificate
3. Appreciation certificate
4. Noninvasive ventilation workshop certificate

## Tasks

### Data and Assets

- Replace placeholder illustration assets with real certificate images.
- Use optimized image formats if available.
- Add meaningful alt text for each certificate image.
- Ensure images do not distort.
- Use object-fit carefully to preserve certificate readability.

### Layout

- Maintain 2×2 grid on desktop.
- Stack or single-column on mobile.
- Increase card height compared with prototype to fit real images.
- Use consistent gap between cards.
- Keep the section inside the about wrapper if that matches current architecture, or directly below it if already separated.

### Card Composition

Each card should include:

- Real certificate image on one side.
- Text block on the other side.
- Green icon in a soft green icon container.
- Strong title.
- Muted metadata/subtitle.

Use RTL-aware layout:

- Arabic text aligned right.
- Image placement should match PRD screenshot.
- On mobile, image can appear above text for readability.

### Card Content

Use PRD-style content:

```text
دكتوراه الأمراض الصدرية
كلية الطب، جامعة القاهرة – قصر العيني

استشاري أول
النقابة العامة لأطباء مصر

شهادة تقدير
UNICEF / المجلس القومي للسكان – 2021

Noninvasive Ventilation
ورشة تدريبية متخصصة – 2018
```

### Button

- Prototype button:

```text
شاهد جميع الشهادات
```

- PRD button:

```text
جميع الشهادات
```

- Update copy if the PRD requires shorter button text.
- Keep centered alignment.
- Use secondary/outline styling.
- Add certificate/document icon if available.

## Acceptance Criteria

- All placeholder certificate visuals are replaced with real images.
- Four credential cards match PRD structure.
- Cards are larger and more proof-oriented.
- Metadata appears under each card title.
- Button reads “جميع الشهادات”.
- Mobile layout preserves image readability.
- Images have descriptive alt text.

## LLM Prompt for This Phase

```text
Work only on Phase 06. Replace the placeholder certificate cards with PRD credential cards using real certificate images, larger 2×2 card layout, real metadata, green icon containers, and a centered “جميع الشهادات” button. Do not modify the About Doctor text or other sections.
```

---

# Phase 07 — Location and Map Section

## Objective

Replace the prototype’s static placeholder map/grid with the PRD’s operational location section: real address, contact numbers, working hours, map controls/link, and polished action buttons.

## Scope

Location/map section only.

Do not modify FAQ or final CTA.

## Prototype Issues

- Map is a static placeholder grid.
- No real map tile UI or controls.
- Address/contact data is simplified.
- Working hours are missing or not prominent.
- Buttons use less specific copy.

## PRD Target

- Section title: “في قلب المحلة الكبرى”
- Subtitle: clear location plus direct booking via phone/WhatsApp.
- Left/right layout with:
  - Structured contact/address card
  - Real map area or map-like embed
- Address:

```text
المحلة الكبرى - ميدان المحطة - بجوار بنزايون - برج الأطباء - الدور الخامس
```

- Contact:

```text
040 / 2217071 | 0111 315 2400
```

- Working hours:

```text
السبت: 1:00 م - 4:00 م
الأحد - الأربعاء: 5:00 م - 9:00 م
الخميس والجمعة: مغلق
```

- Buttons:

```text
اتصل الآن
واتساب
افتح الخريطة
```

## Tasks

### Section Header

- Keep label:

```text
موقع العيادة
```

- Keep heading:

```text
في قلب المحلة الكبرى
```

- Use subtitle:

```text
موقع واضح بالقرب من ميدان المحطة وبجوار بنزايون، مع حجز مباشر عبر الهاتف أو واتساب.
```

### Contact Card

Create structured rows:

1. Address row
   - Icon: map pin
   - Label: `العنوان`
   - Value: full address
2. Contact row
   - Icon: phone
   - Label: `التواصل`
   - Value: phone numbers
3. Working hours row
   - Icon: clock
   - Label: `العمل`
   - Value: schedule lines

Ensure rows have:

- Consistent vertical spacing.
- Subtle separators if used in PRD.
- Right-aligned Arabic text.
- No overflow on mobile.

### Map Area

Preferred implementation:

- Use the real map component already available in the app, if any.
- Show tile-based map UI with location marker.
- Include zoom controls if the component supports them.
- Include “افتح في خرائط جوجل” link.
- Include map attribution if using Leaflet/OpenStreetMap.

Fallback if live map is out of scope:

- Use a static map image or PRD-like map preview.
- Preserve a clear clickable overlay/link to Google Maps.
- Avoid the prototype’s generic grid-only placeholder.

### Buttons

- Primary green button:

```text
اتصل الآن
```

- Secondary buttons:

```text
واتساب
افتح الخريطة
```

- Keep icon alignment consistent.
- On mobile, stack buttons or use full-width layout.

## Acceptance Criteria

- Placeholder map grid is replaced with real map embed or production-grade map preview.
- Address, contact, and working hours are visible and structured.
- Buttons match PRD copy.
- Map link works.
- Phone and WhatsApp links work.
- Layout aligns with PRD spacing and card treatment.
- Mobile layout remains readable.

## LLM Prompt for This Phase

```text
Work only on Phase 07. Update the Location section to match the PRD: structured address/contact/hours card, real map or production-grade map preview, working Google Maps link, and buttons “اتصل الآن”, “واتساب”, and “افتح الخريطة”. Do not modify FAQ or final CTA sections.
```

---

# Phase 08 — FAQ Section

## Objective

Refine the FAQ accordion to match the PRD’s spacing, card treatment, icon alignment, and polished answer copy while preserving the existing two-column structure.

## Scope

FAQ section only.

## Prototype Issues

- Accordion cards are flatter.
- Spacing between map and FAQ is less controlled.
- Borders/shadows are lighter and less consistent.
- Icon alignment can be improved.

## PRD Target

- Label: “الأسئلة الشائعة”
- Heading: “إجابات سريعة قبل زيارتك”
- Two-column accordion grid on desktop.
- Single-column on mobile.
- Number badges in green circles.
- Clear chevron alignment.
- First FAQ can be expanded by default if current behavior supports it.

## Tasks

### Section Layout

- Keep FAQ section under location block.
- Use consistent max-width and vertical spacing.
- Keep background treatment consistent with PRD.
- Avoid excessive whitespace.

### Accordion Cards

- Use white cards.
- Add light border.
- Use subtle shadow.
- Use consistent radius.
- Use consistent padding.
- Align number badge, question text, and chevron cleanly in RTL.

### FAQ Items

Use or preserve PRD-style items:

```text
01 ما الحالات التي يتم علاجها في العيادة؟
أمراض الصدر والحساسية، ضيق التنفس والكحة، الربو، الالتهابات الصدرية، ومتابعة أمراض الرئة المزمنة حسب تقييم الطبيب.

02 هل تتوفر جلسات استنشاق؟

03 هل يتم قياس وظائف الرئة؟

04 ما مواعيد العمل؟

05 كيف يمكن حجز موعد؟

06 أين تقع العيادة؟
```

Add answers where available in the approved data source. Do not invent medical claims beyond approved content.

### Behavior

- Preserve accordion open/close behavior.
- Ensure keyboard accessibility if already present.
- Ensure ARIA attributes remain valid.
- Do not break animation if present.

## Acceptance Criteria

- FAQ layout remains 2-column on desktop and 1-column on mobile.
- Cards match PRD-style border, radius, shadow, and padding.
- Number badges and chevrons align correctly in RTL.
- First FAQ expanded state matches PRD if required.
- Accordion behavior remains accessible.

## LLM Prompt for This Phase

```text
Work only on Phase 08. Refine the FAQ section to match the PRD: polished two-column accordion cards, consistent spacing, green number badges, clean RTL chevron alignment, and approved FAQ copy. Preserve existing accordion functionality and accessibility.
```

---

# Phase 09 — Final CTA and Floating Contact Actions

## Objective

Update the final contact section and floating actions to match PRD copy, button styling, visual balance, and MVP contact-channel constraints.

## Scope

Final CTA/contact section and floating WhatsApp/phone buttons only.

## Prototype Issues

- CTA title says “تواصل معنا الآن”.
- Copy is more generic.
- Button text is longer in some places.
- Floating buttons may be visually oversized or inconsistently positioned.

## PRD Target

- Pre-title:

```text
جاهز للحجز أو الاستفسار؟
```

- Main title:

```text
تواصل مع العيادة مباشرة
```

- Body copy:

```text
الحجز في MVP عبر الهاتف أو واتساب فقط.
```

- Buttons:

```text
اتصل الآن
واتساب
```

- Background: soft blue/green gradient card.
- Right-side phone/contact visual should be cleaner and minimal.
- Floating buttons remain lower-left, vertically stacked.

## Tasks

### Final CTA Section

- Update main title to PRD version.
- Update body copy to PRD version.
- Use soft gradient background.
- Keep rounded section container.
- Keep centered CTA copy or match PRD layout if split with visual.
- Ensure buttons are centered and consistently sized.

### Buttons

- Primary:

```text
اتصل الآن
```

- Secondary:

```text
واتساب
```

- Use global button styles from Phase 01.
- Ensure phone/WhatsApp links are correct.

### Right Visual

- Replace any rough placeholder phone visual with cleaner PRD-style contact/phone card.
- Keep it minimal.
- Ensure it does not dominate text.
- On mobile, hide, stack, or shrink the visual if it causes crowding.

### Floating Buttons

- Keep lower-left vertical stack.
- Use circular shape.
- Keep WhatsApp green and phone blue if that matches PRD.
- Ensure z-index does not block content or modals.
- Ensure tap target is at least 44×44px.
- Add accessible labels:

```text
اتصل بالعيادة
تواصل عبر واتساب
```

## Acceptance Criteria

- Final CTA copy matches PRD.
- Buttons read “اتصل الآن” and “واتساب”.
- CTA background matches soft PRD gradient treatment.
- Floating buttons are correctly positioned, accessible, and functional.
- Mobile layout is clean.

## LLM Prompt for This Phase

```text
Work only on Phase 09. Update the final CTA and floating contact actions to match the PRD: title “تواصل مع العيادة مباشرة”, body copy “الحجز في MVP عبر الهاتف أو واتساب فقط.”, buttons “اتصل الآن” and “واتساب”, refined gradient card, clean phone/contact visual, and accessible lower-left floating buttons.
```

---

# Phase 10 — Responsive QA, Visual Polish, and Regression Pass

## Objective

Perform a final quality pass after all section-level changes are implemented.

## Scope

Whole page, but only for fixing inconsistencies, responsive issues, regressions, and visual polish. Do not introduce new design concepts.

## Tasks

### Desktop QA

Check at widths around:

```text
1440px
1280px
1024px
```

Verify:

- Header aligns with page container.
- Hero image and text balance correctly.
- Hero info cards align with text column.
- About/certificates wrapper is centered and not too wide.
- Certificate images are readable and not distorted.
- Location card and map have equal visual weight.
- FAQ grid columns align.
- Final CTA is centered and visually balanced.

### Tablet QA

Check at widths around:

```text
768px
820px
912px
```

Verify:

- Header does not overflow.
- Nav collapses if needed.
- Hero columns stack or resize cleanly.
- Buttons wrap correctly.
- Card grids remain readable.
- Map/contact block stacks cleanly if needed.

### Mobile QA

Check at widths around:

```text
360px
390px
430px
```

Verify:

- No horizontal scroll.
- Header brand and menu are usable.
- Hero headline scales down.
- Hero image does not dominate the first screen.
- CTA buttons are full-width or neatly stacked.
- Hero cards stack cleanly.
- Certificate cards stack with readable images.
- Location rows do not overflow.
- FAQ accordion tap targets are usable.
- Floating buttons do not cover primary content.

### RTL QA

- Arabic text is right-aligned where expected.
- Icon/text order is natural for RTL.
- Chevron directions feel correct.
- Grid layout does not accidentally mirror image/text composition incorrectly.
- Numbers and phone numbers render cleanly.

### Accessibility QA

- All images have meaningful alt text or are marked decorative when appropriate.
- Buttons/links have accessible names.
- External links use safe target behavior if opening in a new tab.
- FAQ accordion remains keyboard accessible.
- Color contrast is acceptable for navy, green, muted text, and white buttons.
- Floating buttons have aria-labels.

### Performance QA

- Real hero image and certificate images are optimized.
- Use lazy loading for below-the-fold images where appropriate.
- Avoid layout shift from images by setting dimensions/aspect ratios.
- Avoid loading map scripts too early if the section is below the fold, unless already optimized.

### Visual Consistency QA

- Buttons share the same height/radius/icon gap.
- Cards share the same radius/border/shadow language.
- Section spacing follows a consistent rhythm.
- No prototype placeholders remain.
- Copy is consistent across header, hero, CTA, and floating actions.

## Acceptance Criteria

- No horizontal scrolling on mobile.
- No broken links/buttons.
- No placeholder visuals remain.
- All section styles match the PRD direction.
- RTL layout is correct.
- Images are optimized and not distorted.
- Page feels consistent as one production UI.

## LLM Prompt for This Phase

```text
Work only on Phase 10. Perform a full responsive, RTL, accessibility, performance, and visual-polish QA pass across the page. Fix only inconsistencies or regressions created by previous phases. Do not introduce new layout concepts or unrelated redesigns.
```

---

# Final Cross-Phase Checklist

Use this after Phase 10.

## Header

- [ ] Real logo appears.
- [ ] Active page uses green-tinted pill.
- [ ] CTA reads “احجز موعدك”.
- [ ] Nav labels/order match PRD.
- [ ] Header is compact and aligned.

## Hero

- [ ] Placeholder illustration replaced with real doctor/respiratory image.
- [ ] Badge reads “رعاية متخصصة لصحة الجهاز التنفسي”.
- [ ] Headline is bold, large, navy/green split.
- [ ] Body copy matches PRD tone.
- [ ] Location includes Google Maps action.
- [ ] CTA buttons read “احجز عبر الهاتف” and “تواصل عبر واتساب”.

## Hero Cards

- [ ] Four cards exist.
- [ ] Cards are equal-sized 2×2 on desktop.
- [ ] Content matches PRD.
- [ ] Icons are consistent.

## About

- [ ] Section wrapper has PRD rounded/gradient treatment.
- [ ] Doctor name is dominant.
- [ ] Specialty line is green.
- [ ] PRD body copy appears.
- [ ] Prototype pill badges are removed if not in PRD.

## Certificates

- [ ] Real certificate images are used.
- [ ] Four credential cards appear.
- [ ] Metadata is present.
- [ ] Images are readable and not distorted.
- [ ] Button reads “جميع الشهادات”.

## Location

- [ ] Real map or production-grade map preview appears.
- [ ] Address is complete.
- [ ] Phone numbers are shown.
- [ ] Working hours are shown.
- [ ] Buttons read “اتصل الآن”, “واتساب”, and “افتح الخريطة”.

## FAQ

- [ ] Two-column accordion on desktop.
- [ ] Single-column on mobile.
- [ ] Number badges and chevrons align correctly in RTL.
- [ ] Accordion remains accessible.

## Final CTA / Floating Actions

- [ ] Final CTA title reads “تواصل مع العيادة مباشرة”.
- [ ] Body says booking is via phone or WhatsApp only.
- [ ] Buttons read “اتصل الآن” and “واتساب”.
- [ ] Floating buttons are lower-left, accessible, and functional.

## Global

- [ ] No prototype placeholders remain.
- [ ] No horizontal mobile scroll.
- [ ] Typography is consistent.
- [ ] Buttons and cards follow shared styles.
- [ ] Section spacing is consistent.
- [ ] Images are optimized.
- [ ] RTL behavior is correct.

---

# Recommended Phase Order

Do not skip Phase 00 or Phase 01.

```text
1. Phase 00 — Audit and Component Mapping
2. Phase 01 — Global Design Foundation
3. Phase 02 — Header and Navigation
4. Phase 03 — Hero Section Main Layout and Content
5. Phase 04 — Hero Info Cards
6. Phase 05 — About Doctor Section
7. Phase 06 — Certificates and Credentials Section
8. Phase 07 — Location and Map Section
9. Phase 08 — FAQ Section
10. Phase 09 — Final CTA and Floating Contact Actions
11. Phase 10 — Responsive QA, Visual Polish, and Regression Pass
```

---

# Usage Instruction for an Implementation LLM

Use this exact control prompt before each phase:

```text
You are implementing the PRD UI alignment plan. Work on one phase only. Do not modify unrelated sections. First inspect the relevant files, then make minimal focused changes, then summarize exactly what changed and what remains. Current phase: [PHASE NUMBER AND NAME].
```

