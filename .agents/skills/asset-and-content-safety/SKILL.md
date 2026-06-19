---
name: asset-and-content-safety
description: Use when handling doctor photos, certificate scans, testimonials, article text, placeholders, image optimization, or public medical content.
---

# Asset and Content Safety Skill

## Assets

For now, use placeholders or assets extracted from the supplied HTML. Do not assume ownership of external assets.

## Images

- Prefer Sanity image fields for CMS-managed images.
- Prefer `/public/placeholders` for local temporary placeholders.
- Use `next/image`.
- Add Arabic alt text.
- Avoid huge inline base64 strings in source code.
- Ensure LCP hero image is optimized.

## Certificate scans

Before publication, certificates should be reviewed for:
- personal IDs
- sensitive numbers
- irrelevant signatures/stamps if client wants redaction
- patient data accidentally present

Do not alter certificates in a way that misrepresents credentials.

## Testimonials

Rules:
- Curate in Sanity.
- Store source if known.
- Avoid medical details that expose patient privacy.
- Avoid guaranteed-outcome claims.
- Allow immediate unpublish.
- Google profile URL can be added later.

## Article content

- Placeholder articles are allowed but must be clearly educational.
- Do not present unapproved medical advice as final.
- Add reviewer and last reviewed fields.
- Add disclaimer:
  "المحتوى للتثقيف ولا يغني عن الكشف الطبي."

## Prices

- Support price visibility toggle.
- Support exact/from/range/hidden.
- Show price disclaimer when prices are visible:
  "قد تتغير الأسعار، يرجى التواصل مع العيادة للتأكيد."
