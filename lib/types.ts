import type { PortableTextBlock } from "next-sanity";

export type SeoFields = {
  title?: string;
  description?: string;
  keywords?: string[];
  ogImage?: string | null;
};

export type ImageAsset = {
  url?: string;
  alt?: string;
  lqip?: string;
};

export type SiteSettings = {
  siteName: string;
  defaultSeoTitle: string;
  defaultSeoDescription: string;
  keywords: string[];
  primaryColor: string;
  secondaryColor: string;
  fontFamily: string;
  socialLinks: { label: string; url: string }[];
  googleAnalyticsId?: string;
};

export type Doctor = {
  name: string;
  title: string;
  shortBio: string;
  longBio: string;
  experienceYears: number;
  degree: string;
  credentials: string[];
  specialtyKeywords: string[];
  photo?: ImageAsset;
  heroImage?: ImageAsset;
  seo?: SeoFields;
};

export type OpeningHour = {
  days: string;
  time: string;
  status: "open" | "closed";
};

export type ClinicSettings = {
  clinicName: string;
  phone: string;
  phoneHref: string;
  mobile: string;
  mobileHref: string;
  whatsapp: string;
  whatsappUrl: string;
  email?: string;
  addressLines: string[];
  city: string;
  governorate: string;
  country: string;
  googleMapsUrl: string;
  latitude: number;
  longitude: number;
  openingHours: OpeningHour[];
  emergencyDisclaimer: string;
  priceDisclaimer: string;
};

export type Service = {
  title: string;
  slug: string;
  summary: string;
  body: PortableTextBlock[] | string;
  iconKey: string;
  category: string;
  priceMode: "hidden" | "exact" | "from" | "range";
  price?: number;
  priceFrom?: number;
  priceTo?: number;
  currency: string;
  priceNote?: string;
  showPrice: boolean;
  featured: boolean;
  order: number;
  seo?: SeoFields;
};

export type Certificate = {
  title: string;
  issuingOrganization: string;
  issueYear?: string;
  category: string;
  image?: ImageAsset;
  pdfUrl?: string;
  altText: string;
  featured: boolean;
  order: number;
};

export type Testimonial = {
  displayName: string;
  text: string;
  rating: number;
  source: "manual" | "google" | "facebook" | "whatsapp";
  sourceUrl?: string;
  featured: boolean;
  order: number;
};

export type Faq = {
  question: string;
  answer: string;
  category: string;
  order: number;
};

export type Article = {
  title: string;
  slug: string;
  summary: string;
  body: PortableTextBlock[] | string;
  coverImage?: ImageAsset;
  category: string;
  author: string;
  reviewer: string;
  publishedAt: string;
  lastReviewedAt: string;
  sources: { title: string; url: string }[];
  faq: Faq[];
  order: number;
  seo?: SeoFields;
};

export type HomePageData = {
  site: SiteSettings;
  doctor: Doctor;
  clinic: ClinicSettings;
  services: Service[];
  certificates: Certificate[];
  testimonials: Testimonial[];
  faqs: Faq[];
  articles: Article[];
};
