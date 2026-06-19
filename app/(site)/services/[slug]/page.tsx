import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PortableText } from "@portabletext/react";
import { Icon } from "@/components/ui/Icon";
import { JsonLd } from "@/components/ui/JsonLd";
import { PriceDisplay } from "@/components/ui/PriceDisplay";
import { getServiceBySlug, getServices, getSiteSettings } from "@/lib/data";
import { breadcrumbJsonLd, buildMetadata, serviceSeo } from "@/lib/seo";

export async function generateStaticParams() {
  const services = await getServices();
  return services.map((service) => ({ slug: service.slug }));
}

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const [site, service] = await Promise.all([getSiteSettings(), getServiceBySlug(slug)]);
  if (!service) return buildMetadata(site, undefined, "/services");
  return buildMetadata(site, serviceSeo(service), `/services/${service.slug}`);
}

export default async function ServiceDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const service = await getServiceBySlug(slug);
  if (!service) notFound();

  return (
    <section className="section page-section">
      <div className="container narrow">
        <JsonLd data={breadcrumbJsonLd([{ name: "الرئيسية", path: "/" }, { name: "الخدمات", path: "/services" }, { name: service.title, path: `/services/${service.slug}` }])} />
        <div className="detail-hero">
          <span className="service-icon"><Icon name={service.iconKey === "lungs" ? "lungs" : service.iconKey === "heart-pulse" ? "heart-pulse" : "activity"} /></span>
          <span className="section-eyebrow">{service.category}</span>
          <h1 className="section-title">{service.title}</h1>
          <p className="section-intro">{service.summary}</p>
          <PriceDisplay service={service} />
        </div>
        <article className="prose detail-body">
          {Array.isArray(service.body) ? <PortableText value={service.body} /> : <p>{service.body}</p>}
        </article>
      </div>
    </section>
  );
}
