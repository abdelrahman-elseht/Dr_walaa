import type { ClinicSettings } from "@/lib/types";
import { Icon } from "@/components/ui/Icon";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function HoursSection({ clinic }: { clinic: ClinicSettings }) {
  return (
    <section className="section section--compact" id="hours">
      <div className="container">
        <SectionHeader eyebrow="مواعيد العيادة" title="مواعيد واضحة وحجز مباشر" intro="للحجز والاستفسار، تواصل معنا هاتفياً أو عبر واتساب قبل الحضور." />
        <div className="hours-panel">
          <div className="hours-summary">
            <div className="clock-art"><Icon name="clock" size={42} /></div>
            <strong>الحجز عبر الهاتف أو واتساب</strong>
            <p>{clinic.emergencyDisclaimer}</p>
          </div>
          <div className="hours-list">
            {clinic.openingHours.map((row) => (
              <div className="hours-row" key={row.days}>
                <strong><Icon name="calendar-clock" size={18} /> {row.days}</strong>
                <span className="hours-time">{row.time}</span>
                <span className={row.status === "open" ? "status" : "status status--closed"}>{row.status === "open" ? "متاح" : "مغلق"}</span>
              </div>
            ))}
            <a className="btn btn--primary hours-cta" href={`tel:${clinic.mobileHref}`}><Icon name="phone" /> احجز الآن</a>
          </div>
        </div>
      </div>
    </section>
  );
}
