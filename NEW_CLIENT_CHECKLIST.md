# New Clinic Client Checklist

1. Clone this template into a new private repository for the clinic.
2. Install dependencies with `npm install`.
3. Create a dedicated Sanity project and production dataset.
4. Configure `.env.local` from `.env.example`.
5. Create a dedicated Vercel project and add the same environment variables.
6. Create a dedicated Sentry project and set `SENTRY_DSN`, `SENTRY_ORG`, and `SENTRY_PROJECT`.
7. Optional: set `NEXT_PUBLIC_GA_ID` for Google Analytics.
8. Open `/studio`, create the singleton documents, and replace fallback content.
9. Upload final logo, hero image, certificates, and any approved doctor photos.
10. Configure a Sanity webhook to POST to `/api/revalidate` with `x-sanity-secret: <SANITY_REVALIDATE_SECRET>`.
11. Connect the production domain in Vercel.
12. Run `npm run lint`, `npm run typecheck`, `npm run build`, and `npm run test:e2e`.
13. Verify homepage, `/certificates`, `/services`, `/articles`, `/studio`, sitemap, robots, phone, WhatsApp, and map links on the deployed domain.
14. Confirm `/api/revalidate` rejects missing/invalid secrets and accepts the configured Sanity webhook secret.
15. Review `npm audit` before launch; treat Sanity/Sentry major upgrades as a planned migration when required.
16. Submit the sitemap to Google Search Console.
