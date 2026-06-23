import type { ClinicSettings } from "@/lib/types";
import { Icon } from "@/components/ui/Icon";

export function ContactCtaSection({ clinic }: { clinic: ClinicSettings }) {
  const address = [clinic.city, ...clinic.addressLines].filter(Boolean).join(" - ");

  return (
    <section className="section section--compact" id="contact">
      <div className="container">
        <div className="contact-cta">
          <div className="cta-copy">
            <span className="section-eyebrow">جاهز للحجز أو الاستفسار؟</span>
            <h2 className="section-title">تواصل مع العيادة مباشرة</h2>
            <p className="section-intro">
              الحجز والاستفسار متاحان مباشرة عبر الهاتف أو واتساب، مع توضيح العنوان ومواعيد الزيارة قبل التوجه للعيادة.
            </p>
            <div className="cta-actions">
              <a className="btn btn--primary" href={`tel:${clinic.mobileHref}`}>
                <Icon name="phone" />
                اتصل الآن
              </a>
              <a className="btn btn--secondary" href={clinic.whatsappUrl} target="_blank" rel="noopener">
                <Icon name="whatsapp" />
                واتساب
              </a>
            </div>
          </div>
          <aside className="cta-contact-card" aria-label="بيانات التواصل المختصرة">
            <div className="cta-card-header">
              <span className="cta-card-icon">
                <Icon name="phone" size={22} />
              </span>
              <div>
                <strong>{clinic.clinicName}</strong>
                <span>{clinic.city}</span>
              </div>
            </div>
            <div className="cta-contact-list">
              <a href={`tel:${clinic.phoneHref}`}>
                <Icon name="phone" size={18} />
                <span className="ltr">{clinic.phone}</span>
              </a>
              <a href={clinic.whatsappUrl} target="_blank" rel="noopener">
                <Icon name="whatsapp" size={18} />
                <span className="ltr">{clinic.whatsapp}</span>
              </a>
              <a href={clinic.googleMapsUrl} target="_blank" rel="noopener">
                <Icon name="map" size={18} />
                <span>{address}</span>
              </a>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
