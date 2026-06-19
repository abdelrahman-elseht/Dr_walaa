import type { ClinicSettings, Faq } from "@/lib/types";
import { LazyMap } from "@/components/client/LazyMap";
import { Icon } from "@/components/ui/Icon";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function LocationSection({ clinic, faqs }: { clinic: ClinicSettings; faqs: Faq[] }) {
  const address = `${clinic.city} - ${clinic.addressLines.join(" - ")}`;
  return (
    <section className="section" id="location">
      <div className="container">
        <SectionHeader eyebrow="موقع العيادة" title="في قلب المحلة الكبرى" intro="موقع واضح بالقرب من ميدان المحطة وبجوار بنزايون، مع حجز مباشر عبر الهاتف أو واتساب." />
        <div className="location-grid">
          <LazyMap address={address} googleMapsUrl={clinic.googleMapsUrl} latitude={clinic.latitude} longitude={clinic.longitude} />
          <aside className="location-info">
            <div className="location-line"><span><Icon name="map" size={18} /> العنوان</span><strong>{address}</strong></div>
            <div className="location-line"><span><Icon name="phone" size={18} /> التواصل</span><strong className="ltr">{clinic.phone} | {clinic.mobile}</strong></div>
            <div className="location-actions">
              <a className="btn btn--primary" href={`tel:${clinic.mobileHref}`}><Icon name="phone" /> اتصل الآن</a>
              <a className="btn btn--secondary" href={clinic.whatsappUrl} target="_blank" rel="noopener">واتساب</a>
              <a className="btn btn--secondary" href={clinic.googleMapsUrl} target="_blank" rel="noopener"><Icon name="map" /> الخريطة</a>
            </div>
          </aside>
        </div>
        <div className="faq-wrap" id="faq">
          <SectionHeader eyebrow="الأسئلة الشائعة" title="إجابات سريعة قبل زيارتك" />
          <div className="faq-grid">
            {faqs.map((faq, index) => (
              <details className="faq-item" key={faq.question} open={index === 0}>
                <summary><span className="faq-number">{String(index + 1).padStart(2, "0")}</span><span className="faq-question">{faq.question}</span><Icon name="chevron" className="faq-chevron" /></summary>
                <div className="faq-answer">{faq.answer}</div>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
