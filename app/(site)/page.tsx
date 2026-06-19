import { AboutSection } from "@/components/sections/AboutSection";
import { ContactCtaSection } from "@/components/sections/ContactCtaSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { HoursSection } from "@/components/sections/HoursSection";
import { LocationSection } from "@/components/sections/LocationSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { JsonLd } from "@/components/ui/JsonLd";
import { getHomePageData } from "@/lib/data";
import { clinicJsonLd, faqJsonLd, websiteJsonLd } from "@/lib/seo";

export default async function HomePage() {
  const data = await getHomePageData();
  const featuredCertificates = data.certificates.filter((item) => item.featured).slice(0, 4);
  const featuredServices = data.services.filter((item) => item.featured).slice(0, 6);
  const featuredTestimonials = data.testimonials.filter((item) => item.featured).slice(0, 3);

  return (
    <>
      <JsonLd data={websiteJsonLd(data.site)} />
      <JsonLd data={clinicJsonLd(data.site, data.doctor, data.clinic)} />
      <JsonLd data={faqJsonLd(data.faqs)} />
      <HeroSection doctor={data.doctor} clinic={data.clinic} />
      <AboutSection doctor={data.doctor} certificates={featuredCertificates.length ? featuredCertificates : data.certificates.slice(0, 4)} />
      <HoursSection clinic={data.clinic} />
      <ServicesSection services={featuredServices.length ? featuredServices : data.services} />
      <TestimonialsSection testimonials={featuredTestimonials.length ? featuredTestimonials : data.testimonials} />
      <LocationSection clinic={data.clinic} faqs={data.faqs} />
      <ContactCtaSection clinic={data.clinic} />
    </>
  );
}
