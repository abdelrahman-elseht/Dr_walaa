import "server-only";
import type {
  Article,
  Certificate,
  ClinicSettings,
  Doctor,
  Faq,
  HomePageData,
  Service,
  SiteSettings,
  Testimonial
} from "@/lib/types";
import {
  articlesFallback,
  certificatesFallback,
  clinicFallback,
  doctorFallback,
  fallbackHomeData,
  faqsFallback,
  servicesFallback,
  siteSettingsFallback,
  testimonialsFallback
} from "@/lib/fallback-data";
import { sanityClient } from "@/sanity/lib/client";
import {
  articleBySlugQuery,
  articlesQuery,
  certificatesQuery,
  clinicSettingsQuery,
  doctorQuery,
  faqsQuery,
  serviceBySlugQuery,
  servicesQuery,
  siteSettingsQuery,
  testimonialsQuery
} from "@/sanity/queries/home";

async function fetchOrFallback<T>(
  query: string,
  fallback: T,
  params?: Record<string, string>,
  tags?: string[]
): Promise<T> {
  try {
    const data = await sanityClient.fetch<T | null>(query, params || {}, {
      next: { revalidate: 300, tags }
    });
    if (Array.isArray(fallback)) {
      return (Array.isArray(data) && data.length ? data : fallback) as T;
    }
    return (data || fallback) as T;
  } catch {
    return fallback;
  }
}

export async function getSiteSettings(): Promise<SiteSettings> {
  return fetchOrFallback(siteSettingsQuery, siteSettingsFallback, undefined, ["settings"]);
}

export async function getDoctor(): Promise<Doctor> {
  return fetchOrFallback(doctorQuery, doctorFallback, undefined, ["doctor"]);
}

export async function getClinicSettings(): Promise<ClinicSettings> {
  return fetchOrFallback(clinicSettingsQuery, clinicFallback, undefined, ["clinic"]);
}

export async function getServices(): Promise<Service[]> {
  return fetchOrFallback(servicesQuery, servicesFallback, undefined, ["services"]);
}

export async function getCertificates(): Promise<Certificate[]> {
  return fetchOrFallback(certificatesQuery, certificatesFallback, undefined, ["certificates"]);
}

export async function getTestimonials(): Promise<Testimonial[]> {
  return fetchOrFallback(testimonialsQuery, testimonialsFallback, undefined, ["testimonials"]);
}

export async function getFaqs(): Promise<Faq[]> {
  return fetchOrFallback(faqsQuery, faqsFallback, undefined, ["faqs"]);
}

export async function getArticles(): Promise<Article[]> {
  return fetchOrFallback(articlesQuery, articlesFallback, undefined, ["articles"]);
}

export async function getHomePageData(): Promise<HomePageData> {
  const [site, doctor, clinic, services, certificates, testimonials, faqs, articles] =
    await Promise.all([
      getSiteSettings(),
      getDoctor(),
      getClinicSettings(),
      getServices(),
      getCertificates(),
      getTestimonials(),
      getFaqs(),
      getArticles()
    ]);

  return {
    ...fallbackHomeData,
    site,
    doctor,
    clinic,
    services,
    certificates,
    testimonials,
    faqs,
    articles
  };
}

export async function getServiceBySlug(slug: string): Promise<Service | null> {
  const fallback = servicesFallback.find((service) => service.slug === slug) || null;
  return fetchOrFallback(serviceBySlugQuery, fallback, { slug }, ["services"]);
}

export async function getArticleBySlug(slug: string): Promise<Article | null> {
  const fallback = articlesFallback.find((article) => article.slug === slug) || null;
  return fetchOrFallback(articleBySlugQuery, fallback, { slug }, ["articles"]);
}
