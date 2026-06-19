import type { Metadata } from "next";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { getServices, getSiteSettings } from "@/lib/data";
import { buildMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSiteSettings();
  return buildMetadata(site, {
    title: "خدمات عيادة د/ ولاء زين العابدين في المحلة الكبرى",
    description: "خدمات عيادة الصدر والحساسية والتنفس في المحلة الكبرى، وتشمل قياس وظائف الرئة وجلسات الاستنشاق."
  }, "/services");
}

export default async function ServicesPage() {
  const services = await getServices();
  return <ServicesSection services={services} />;
}
