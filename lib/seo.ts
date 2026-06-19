import type { Metadata } from "next";
import type { Article, ClinicSettings, Doctor, Faq, SeoFields, Service, SiteSettings } from "@/lib/types";

export function siteBaseUrl() {
  return new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://example.com");
}

export function siteUrl(path = "") {
  return new URL(path, siteBaseUrl()).toString();
}

export function buildMetadata(
  site: SiteSettings,
  seo?: SeoFields,
  path = "/",
  image = "/og/default.svg"
): Metadata {
  const title = seo?.title || site.defaultSeoTitle;
  const description = seo?.description || site.defaultSeoDescription;
  const canonical = siteUrl(path);

  return {
    metadataBase: siteBaseUrl(),
    title,
    description,
    keywords: seo?.keywords || site.keywords,
    alternates: { canonical },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: site.siteName,
      locale: "ar_EG",
      type: "website",
      images: [{ url: image, width: 1200, height: 630, alt: site.siteName }]
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image]
    }
  };
}

export function clinicJsonLd(site: SiteSettings, doctor: Doctor, clinic: ClinicSettings) {
  return {
    "@context": "https://schema.org",
    "@type": "Physician",
    name: doctor.name,
    medicalSpecialty: ["Pulmonary", "RespiratoryTherapy", "Allergy"],
    description: doctor.shortBio,
    url: siteUrl(),
    telephone: clinic.mobileHref,
    address: {
      "@type": "PostalAddress",
      streetAddress: clinic.addressLines.join(" - "),
      addressLocality: clinic.city,
      addressRegion: clinic.governorate,
      addressCountry: clinic.country
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: clinic.latitude,
      longitude: clinic.longitude
    },
    priceRange: "اتصل بالعيادة",
    sameAs: site.socialLinks.map((link) => link.url)
  };
}

export function websiteJsonLd(site: SiteSettings) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: site.siteName,
    url: siteUrl(),
    inLanguage: "ar-EG"
  };
}

export function faqJsonLd(faqs: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer
      }
    }))
  };
}

export function articleJsonLd(article: Article, site: SiteSettings) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.summary,
    author: { "@type": "Organization", name: article.author || site.siteName },
    reviewedBy: article.reviewer ? { "@type": "Person", name: article.reviewer } : undefined,
    datePublished: article.publishedAt,
    dateModified: article.lastReviewedAt,
    inLanguage: "ar-EG"
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: siteUrl(item.path)
    }))
  };
}

export function serviceSeo(service: Service): SeoFields {
  return {
    title: service.seo?.title || `${service.title} | عيادة د/ ولاء زين العابدين`,
    description: service.seo?.description || service.summary,
    keywords: service.seo?.keywords
  };
}
