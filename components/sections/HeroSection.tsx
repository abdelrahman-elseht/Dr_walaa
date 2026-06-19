import type { ClinicSettings, Doctor } from "@/lib/types";
import { Icon } from "@/components/ui/Icon";
import { OptimizedImage } from "@/components/ui/OptimizedImage";
import { Reveal } from "@/components/client/Reveal";

export function HeroSection({ doctor, clinic }: { doctor: Doctor; clinic: ClinicSettings }) {
  return (
    <section className="hero" id="home">
      <div className="container hero-grid">
        <Reveal className="hero-copy">
          <span className="hero-kicker"><Icon name="shield" size={18} /> رعاية متخصصة في أمراض الصدر</span>
          <h1 className="hero-title">تنفّس أفضل <span>لحياة أفضل</span></h1>
          <p className="hero-text">{doctor.shortBio}</p>
          <div className="hero-location"><Icon name="map" /> {clinic.city} - {clinic.addressLines.slice(0, 3).join(" - ")}</div>
          <div className="hero-actions">
            <a className="btn btn--primary" href={`tel:${clinic.mobileHref}`}><Icon name="phone" /> اتصل الآن</a>
            <a className="btn btn--secondary" href={clinic.whatsappUrl} rel="noopener" target="_blank">واتساب</a>
          </div>
          <div aria-label="معلومات مختصرة" className="hero-trust">
            <span className="chip">
              <Icon name="award" size={18} />
              <span className="chip-text"><strong>+{doctor.experienceYears} سنة</strong><span>خبرة عملية</span></span>
            </span>
            <span className="chip">
              <Icon name="graduation" size={18} />
              <span className="chip-text"><strong>{doctor.degree}</strong><span>تأهيل أكاديمي</span></span>
            </span>
            <span className="chip">
              <Icon name="lungs" size={18} />
              <span className="chip-text"><strong>صدر وحساسية</strong><span>رعاية تنفسية</span></span>
            </span>
          </div>
        </Reveal>
        <Reveal className="hero-visual">
          <div className="hero-photo">
            <OptimizedImage image={doctor.heroImage} alt="طبيبة صدر تحمل جهازاً لوحياً دون إظهار الوجه" fill priority sizes="(max-width: 900px) 90vw, 45vw" />
          </div>
          <div className="hero-badge">
            <strong>{doctor.name}</strong>
            <span>{doctor.title}</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
