import { article } from "@/sanity/schemas/article";
import { certificate } from "@/sanity/schemas/certificate";
import { clinicSettings } from "@/sanity/schemas/clinicSettings";
import { doctor } from "@/sanity/schemas/doctor";
import { faq } from "@/sanity/schemas/faq";
import { portableBody, seo } from "@/sanity/schemas/objects";
import { service } from "@/sanity/schemas/service";
import { siteSettings } from "@/sanity/schemas/siteSettings";
import { testimonial } from "@/sanity/schemas/testimonial";

export const schemaTypes = [
  seo,
  portableBody,
  siteSettings,
  doctor,
  clinicSettings,
  service,
  certificate,
  testimonial,
  faq,
  article
];
