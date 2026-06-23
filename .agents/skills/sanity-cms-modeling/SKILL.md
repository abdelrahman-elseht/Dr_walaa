---

name: sanity-cms-modeling
description: "Use when creating or editing Sanity schemas, Studio structure, GROQ queries, previews, validation, migrations, and CMS fields for the Arabic clinic website template."
------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

# Sanity CMS Modeling Skill

## Goal

Build an Arabic-first Sanity CMS for a clinic website. A non-technical doctor/admin must be able to edit public content safely without breaking layout, duplicating global data, or exposing private patient information.

## Core rules

* Studio is embedded at `/studio`.
* Use Arabic titles, descriptions, validation messages, previews, and navigation labels.
* Make the Studio RTL-friendly and understandable for Arabic editors.
* Keep forms simple, grouped, and explained.
* Preserve existing Sanity data when schemas change.
* Do not expose raw HTML, raw JS, arbitrary CSS, raw JSON, or uncontrolled embeds.
* Do not store patient records, medical history, private IDs, prescriptions, scans, lab results, payment data, or sensitive attachments.

## Singleton rules

These must be true singletons:

* `siteSettings`
* `doctor`
* `clinicSettings`

Rules:

* Stable document IDs must exactly match the type names.
* Clicking each singleton must open the existing document directly.
* Hide singleton types from the create/new-document menu.
* Do not allow duplicate settings/profile documents.
* Never solve global editing by creating another document.
* If old field names exist, migrate or preserve compatibility.

Required pattern:

```ts
S.listItem()
  .title('إعدادات الموقع')
  .id('siteSettings')
  .child(
    S.document()
      .schemaType('siteSettings')
      .documentId('siteSettings')
  )
```

Repeat the same pattern for `doctor` and `clinicSettings`.

## Studio structure

Use friendly Arabic navigation:

```txt
محتوى العيادة
├─ إعدادات الموقع
├─ بيانات الطبيب
├─ بيانات العيادة
├─ الخدمات
├─ الشهادات
├─ آراء المرضى
├─ الأسئلة الشائعة
└─ المقالات
```

Singletons go first. Repeatable content goes after them.

## UX requirements

* Group forms into sections such as:

  * `المعلومات الأساسية`
  * `الظهور في الموقع`
  * `الصور`
  * `تحسين محركات البحث`
  * `بيانات التواصل`
  * `الإعدادات المتقدمة`
* Add helper text for SEO, images, prices, visibility, ordering, and optional fields.
* Add useful previews for all document types.
* Make published/unpublished state clear.
* Image fields should use hotspot where useful and include Arabic guidance for dimensions and alt text.
* SEO fields should explain fallback behavior and recommended title/description lengths.
* Use Arabic validation errors and warnings.

## Icon and control usability

* Avoid tiny unlabeled icon-only controls where possible.
* Important actions need Arabic labels, tooltips, or accessible labels.
* Improve click targets, contrast, and clarity for create, upload, select image, add item, field actions, publish status, and navigation controls.
* Mirror directional icons for RTL where appropriate.
* Do not rely on icons alone to explain actions.

## Document types

### `siteSettings` singleton

Fields:

* `siteName`
* `defaultSeoTitle`
* `defaultSeoDescription`
* `keywords`
* `ogImage`
* `logo`
* `primaryColor`
* `secondaryColor`
* `fontFamily` from whitelist
* `socialLinks`
* optional analytics IDs only, no secrets

### `doctor` singleton

Fields:

* `name`
* `title`
* `shortBio`
* `longBio`
* `experienceYears`
* `degree`
* `credentials`
* `photo`
* `heroImage`
* `specialtyKeywords`
* `seo`

### `clinicSettings` singleton

Fields:

* `clinicName`
* `phone`
* `mobile`
* `whatsapp`
* optional `email`
* `addressLines`
* `city`
* `governorate`
* `country`
* `googleMapsUrl`
* `latitude`
* `longitude`
* `openingHours`
* `emergencyDisclaimer`
* `priceDisclaimer`

### Repeatable documents

`service`, `certificate`, `testimonial`, `faq`, and `article` must include:

* Arabic labels and descriptions
* required validation for public fields
* `published`
* `featured` where relevant
* `order` where manual sorting is needed
* useful previews
* SEO where relevant

Specific requirements:

* `service` supports `priceMode`: `hidden`, `exact`, `from`, `range`; validate matching price fields.
* `certificate` supports image/PDF, alt text, issue date/year, featured, order, published.
* `testimonial` must warn editors not to include private medical details.
* `faq` has question, answer, category, order, published.
* `article` has title, slug, summary, body, cover image, author/reviewer, dates, sources, related services, FAQ, published, SEO. Articles are public education only, not patient-specific advice.

## Validation rules

Blocking errors for:

* required public fields
* invalid URLs
* invalid email
* invalid price ranges
* missing slug on published pages
* missing title/name on public pages

Warnings for:

* long SEO title
* long SEO description
* missing optional SEO when fallback exists
* missing alt text for decorative images
* articles without sources
* testimonials with private medical details

## Query rules

* Keep GROQ queries in `sanity/queries`.
* Fetch singletons by stable `_id`.
* Return only fields needed by each page.
* Filter repeatable public content with `published == true`.
* Sort by `order asc`, then date or title.
* Do not fetch drafts on the public website.
* Keep frontend types aligned with query results.

Examples:

```groq
*[_type == "siteSettings" && _id == "siteSettings"][0]
```

```groq
*[_type == "service" && published == true] | order(order asc, title asc)
```

## Fallback rules

If Sanity is unavailable, misconfigured, or empty, use typed Arabic fallback content from `lib/fallback-data.ts`.

The frontend must not crash when optional CMS fields are empty.

## Acceptance checklist

Implementation is acceptable only if:

* `siteSettings`, `doctor`, and `clinicSettings` are true editable singletons.
* Editors cannot create duplicate singleton documents.
* Existing CMS data still appears after schema changes.
* Arabic labels, descriptions, validation, previews, and helper text are used.
* Forms are grouped and understandable for non-technical users.
* Small icons/controls are clear, labeled, accessible, and RTL-friendly.
* Repeatable public content uses `published`, `featured` where relevant, and `order`.
* GROQ queries filter unpublished content.
* Public pages render from Sanity or typed fallback data.
* No raw HTML/JS or private patient data is stored.
