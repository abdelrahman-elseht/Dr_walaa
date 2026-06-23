import type { ClinicSettings, Faq } from "@/lib/types";
import { LazyMap } from "@/components/client/LazyMap";
import { Icon } from "@/components/ui/Icon";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function LocationSection({ clinic, faqs }: { clinic: ClinicSettings; faqs: Faq[] }) {
  const address = `${clinic.city} - ${clinic.addressLines.join(" - ")}`;
  const hoursText = clinic.openingHours.map((row) => `${row.days}: ${row.time}`).join(" | ");

  return (
    <section className="section" id="location">
      <div className="container">
        <SectionHeader eyebrow="موقع العيادة" title="في قلب المحلة الكبرى" intro="موقع واضح بالقرب من ميدان المحطة وبجوار بنزايون، مع حجز مباشر عبر الهاتف أو واتساب." />
        <div className="location-grid">
          <LazyMap address={address} googleMapsUrl={clinic.googleMapsUrl} latitude={clinic.latitude} longitude={clinic.longitude} />
          <aside className="location-info location-info--compact">
            <div className="location-line">
              <span className="location-label"><Icon name="map" size={18} /> العنوان</span>
              <span className="location-value">{address}</span>
            </div>
            <div className="location-line">
              <span className="location-label"><Icon name="phone" size={18} /> التواصل</span>
              <span className="location-value location-phones">
                <a className="ltr" href={`tel:${clinic.phoneHref}`}>{clinic.phone}</a>
                <span className="sep">|</span>
                <a className="ltr" href={`tel:${clinic.mobileHref}`}>{clinic.mobile}</a>
              </span>
            </div>
            <div className="location-line">
              <span className="location-label"><Icon name="clock" size={18} /> العمل</span>
              <span className="location-value">{hoursText}</span>
            </div>
            <div className="location-actions">
              <a className="btn btn--primary" href={`tel:${clinic.mobileHref}`}><Icon name="phone" /> اتصل الآن</a>
              <a className="btn btn--secondary" href={clinic.whatsappUrl} target="_blank" rel="noopener"><Icon name="message" /> واتساب</a>
              <a className="btn btn--secondary" href={clinic.googleMapsUrl} target="_blank" rel="noopener"><Icon name="map" /> افتح الخريطة</a>
            </div>
          </aside>
        </div>
        <div className="faq-wrap" id="faq">
          <SectionHeader eyebrow="الأسئلة الشائعة" title="إجابات سريعة قبل زيارتك" className="faq-head" />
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
