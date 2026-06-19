# Project Memory — Dr. Walaa Clinic Template

## Project identity

Build a production-ready, reusable Arabic medical clinic website template.

Initial client:
- Doctor: د/ ولاء زين العابدين
- Specialty: استشاري أول أمراض الصدر والحساسية والجهاز التنفسي
- City: المحلة الكبرى
- Main action: phone + WhatsApp booking, no on-site booking system in MVP
- CMS: Sanity
- Deployment: Vercel
- Monitoring: Sentry production setup
- Analytics: template-ready optional Google Analytics package

## Locked decisions

1. Architecture: hybrid CMS-driven.
   - Layout/components controlled in code.
   - Public content controlled in Sanity.

2. Certificates:
   - `/certificates` page.
   - Simple gallery.
   - Doctor can add any number of certificates via CMS.
   - Homepage preview uses featured certificates.
   - Button text: `شاهد جميع الشهادات`.

3. Testimonials:
   - Hybrid.
   - Curated CMS testimonials plus Google Reviews/Profile link later.
   - Google Business URL can be supplied later.

4. CMS user:
   - Doctor/non-technical user.
   - Studio should be simple, Arabic labels/descriptions preferred.

5. Editable CMS content:
   - doctor bio
   - services
   - prices
   - certificates
   - testimonials
   - FAQ
   - opening hours
   - contact info
   - location
   - hero text
   - SEO titles/descriptions
   - articles/blog

6. Language:
   - Arabic content/site.
   - Rich Arabic local SEO.
   - Latin URL slugs by default.

7. Performance:
   - Ultra-fast and SEO-first.
   - Lighthouse 95+ target.
   - Lazy-load heavy JS such as maps.

8. Motion:
   - Use Motion One / `motion`.
   - Premium but controlled reveal/fade/scale/stagger animations.
   - No heavy parallax, bounces, or continuous distracting loops.

9. Reusable template:
   - Private GitHub template repository.
   - Each client has separate Vercel, Sanity, Sentry, environment variables, and domain.
   - Branding differs per client: colors, fonts, logo, content, imagery.

10. Current assets:
   - Use HTML embedded/placeholder assets for now.
   - Keep anonymous stock-style hero image for now.
   - Replace later via Sanity or `/public`.

## Known client values from design

These can be changed through CMS:
- Doctor name: د/ ولاء زين العابدين
- Title: استشاري أول أمراض الصدر والحساسية والجهاز التنفسي
- Experience: +15 years
- Degree: Doctorate from Cairo University
- Telephone: 040 / 2217071
- Mobile/WhatsApp: 0111 315 2400
- Address: ميدان المحطة، بجوار بنزايون، برج الأطباء، الدور الخامس
- Coordinates: 30.9698728, 31.1674042
- Saturday hours: 1:00 PM–4:00 PM
- Sunday–Wednesday: 5:00 PM–9:00 PM
- Thursday and Friday: Closed

## Repository

GitHub target provided by user:
`https://github.com/abdelrahman-elseht/Dr_walaa.git`

Sanity command/project supplied:
`npm create sanity@latest -- --project r6a56djl --dataset production --template clean --typescript --output-path studio-dr.walaa-clinic`

## Source design

The user will provide the full HTML file. Store it as:
`source/full-design.html`

Treat it as the visual reference. Convert it into componentized Next.js code without copying enormous base64 blobs into components.
