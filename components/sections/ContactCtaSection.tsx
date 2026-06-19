import type { ClinicSettings } from "@/lib/types";
import { Icon } from "@/components/ui/Icon";

export function ContactCtaSection({ clinic }: { clinic: ClinicSettings }) {
  return (
    <section className="section section--compact" id="contact">
      <div className="container">
        <div className="contact-cta">
          <div aria-hidden="true" className="cta-art"><div className="phone-art"><Icon name="phone" size={54} /></div></div>
          <div className="cta-copy">
            <span className="section-eyebrow">جاهز للحجز أو الاستفسار؟</span>
            <h2 className="section-title">تواصل مع العيادة مباشرة</h2>
            <p className="section-intro">الحجز في MVP عبر الهاتف أو واتساب فقط.</p>
            <div className="cta-actions">
              <a className="btn btn--primary" href={`tel:${clinic.mobileHref}`}><Icon name="phone" /> اتصل الآن</a>
              <a className="btn btn--secondary" href={clinic.whatsappUrl} target="_blank" rel="noopener">واتساب</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
