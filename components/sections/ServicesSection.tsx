import Link from "next/link";
import type { Service } from "@/lib/types";
import { Icon } from "@/components/ui/Icon";
import { PriceDisplay } from "@/components/ui/PriceDisplay";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Stagger } from "@/components/client/Reveal";

export function ServicesSection({ services }: { services: Service[] }) {
  return (
    <section className="section section--soft" id="services">
      <div className="container">
        <SectionHeader eyebrow="خدمات العيادة" title="فحوصات تساعد على تشخيص أدق" intro="خدمات أساسية داخل العيادة لدعم التشخيص والمتابعة وتحسين التنفس." />
        <Stagger className="services-grid">
          {services.map((service) => (
            <article className="service-card" key={service.slug}>
              <span className="service-icon"><Icon name={service.iconKey === "heart-pulse" ? "heart-pulse" : service.iconKey === "lungs" ? "lungs" : "activity"} size={30} /></span>
              <h3>{service.title}</h3>
              <p>{service.summary}</p>
              <div className="service-meta"><span>{service.category}</span><PriceDisplay service={service} /></div>
              <Link href={`/services/${service.slug}`} className="service-link">تفاصيل الخدمة</Link>
            </article>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
