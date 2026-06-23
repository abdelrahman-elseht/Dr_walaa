import { groq } from "next-sanity";

export const imageFields = groq`
  "url": asset->url,
  "alt": coalesce(alt, ^.altText, title, ""),
  "lqip": asset->metadata.lqip
`;

export const siteSettingsQuery = groq`
  *[_type == "siteSettings" && _id == "siteSettings"][0]{
    siteName,
    defaultSeoTitle,
    defaultSeoDescription,
    keywords,
    primaryColor,
    secondaryColor,
    fontFamily,
    socialLinks,
    googleAnalyticsId
  }
`;

export const doctorQuery = groq`
  *[_type == "doctor" && _id == "doctor"][0]{
    name,
    title,
    shortBio,
    longBio,
    experienceYears,
    degree,
    credentials,
    specialtyKeywords,
    "photo": photo{${imageFields}},
    "heroImage": heroImage{${imageFields}},
    seo
  }
`;

export const clinicSettingsQuery = groq`
  *[_type == "clinicSettings" && _id == "clinicSettings"][0]{
    clinicName,
    phone,
    phoneHref,
    mobile,
    mobileHref,
    whatsapp,
    whatsappUrl,
    email,
    addressLines,
    city,
    governorate,
    country,
    googleMapsUrl,
    latitude,
    longitude,
    openingHours,
    emergencyDisclaimer,
    priceDisclaimer
  }
`;

export const servicesQuery = groq`
  *[_type == "service" && published == true] | order(order asc, title asc){
    title,
    "slug": slug.current,
    summary,
    body,
    iconKey,
    category,
    priceMode,
    price,
    priceFrom,
    priceTo,
    currency,
    priceNote,
    showPrice,
    featured,
    order,
    seo
  }
`;

export const certificatesQuery = groq`
  *[_type == "certificate" && published == true] | order(order asc, issueDate desc, title asc){
    title,
    issuingOrganization,
    issueYear,
    category,
    "image": image{${imageFields}},
    "pdfUrl": pdf.asset->url,
    altText,
    featured,
    order
  }
`;

export const testimonialsQuery = groq`
  *[_type == "testimonial" && published == true] | order(order asc, _createdAt desc){
    displayName,
    text,
    rating,
    source,
    sourceUrl,
    featured,
    order
  }
`;

export const faqsQuery = groq`
  *[_type == "faq" && published == true] | order(order asc, _createdAt asc){
    question,
    answer,
    category,
    order
  }
`;

export const articlesQuery = groq`
  *[_type == "article" && published == true] | order(order asc, publishedAt desc, title asc){
    title,
    "slug": slug.current,
    summary,
    body,
    "coverImage": coverImage{${imageFields}},
    category,
    author,
    reviewer,
    publishedAt,
    lastReviewedAt,
    sources,
    faq,
    order,
    seo
  }
`;

export const serviceBySlugQuery = groq`
  *[_type == "service" && published == true && slug.current == $slug][0]{
    title,
    "slug": slug.current,
    summary,
    body,
    iconKey,
    category,
    priceMode,
    price,
    priceFrom,
    priceTo,
    currency,
    priceNote,
    showPrice,
    featured,
    order,
    seo
  }
`;

export const articleBySlugQuery = groq`
  *[_type == "article" && published == true && slug.current == $slug][0]{
    title,
    "slug": slug.current,
    summary,
    body,
    "coverImage": coverImage{${imageFields}},
    category,
    author,
    reviewer,
    publishedAt,
    lastReviewedAt,
    sources,
    faq,
    order,
    seo
  }
`;
