import Image from "next/image";
import doctorHeroImage from "@/assets/doctor_image.png";
import type { ClinicSettings, Doctor } from "@/lib/types";
import { Icon } from "@/components/ui/Icon";
import { OptimizedImage } from "@/components/ui/OptimizedImage";
import { Reveal } from "@/components/client/Reveal";

export function HeroSection({ doctor, clinic }: { doctor: Doctor; clinic: ClinicSettings }) {
  const hasCmsHeroImage = Boolean(
    doctor.heroImage?.url && !doctor.heroImage.url.startsWith("/placeholders/")
  );
  const heroAlt =
    doctor.heroImage?.alt || "طبيب صدر يحمل جهازاً لوحياً داخل عيادة تنفسية دون إظهار الوجه";

  return (
    <section className="hero" id="home">
      <div className="container hero-grid">
        <Reveal className="hero-copy">
          <span className="hero-kicker">
            <Icon name="lungs" size={18} />
            رعاية متخصصة لصحة الجهاز التنفسي
          </span>
          <h1 className="hero-title">
            تنفس أفضل
            <span>لحياة أفضل</span>
          </h1>
          <p className="hero-text">
            تشخيص دقيق وعلاج فعال لأمراض الصدر والحساسية والجهاز التنفسي، مع متابعة تهتم براحتك
            وجودة حياتك.
          </p>
          <div className="hero-location">
            <Icon name="map" className="hero-location-icon" />
            <span>
              المحلة الكبرى - ميدان المحطة، بجوار بنزايون
              <a
                href={clinic.googleMapsUrl}
                target="_blank"
                rel="noopener"
                aria-label="افتح موقع العيادة في خرائط جوجل"
              >
                افتح في خرائط جوجل
              </a>
            </span>
          </div>
          <div className="hero-actions">
            <a className="btn btn--primary" href={`tel:${clinic.mobileHref}`}>
              <Icon name="phone" />
              احجز عبر الهاتف
            </a>
            <a
              className="btn btn--secondary"
              href={clinic.whatsappUrl}
              rel="noopener"
              target="_blank"
            >
              <Icon name="message" />
              تواصل عبر واتساب
            </a>
          </div>
          <div aria-label="معلومات مختصرة" className="hero-trust">
            <span className="chip hero-experience-chip">
              <Icon name="award" size={18} />
              <span className="chip-text">
                <strong>+{doctor.experienceYears}</strong>
                <span>عام خبرة</span>
              </span>
            </span>
            <span className="chip">
              <Icon name="shield" size={18} />
              <span className="chip-text">
                <strong>استشاري أول</strong>
                <span>أمراض الصدر</span>
              </span>
            </span>
            <span className="chip">
              <Icon name="graduation" size={18} />
              <span className="chip-text">
                <strong>دكتوراه</strong>
                <span>جامعة القاهرة</span>
              </span>
            </span>
            <span className="chip">
              <Icon name="calendar-clock" size={18} />
              <span className="chip-text">
                <strong>السبت-الأربعاء</strong>
                <span>مواعيد العيادة</span>
              </span>
            </span>
          </div>
        </Reveal>
        <Reveal className="hero-visual">
          <div className="hero-photo">
            {hasCmsHeroImage ? (
              <OptimizedImage
                image={doctor.heroImage}
                alt={heroAlt}
                fill
                priority
                sizes="(max-width: 900px) 90vw, 45vw"
              />
            ) : (
              <Image
                src={doctorHeroImage}
                alt={heroAlt}
                fill
                priority
                sizes="(max-width: 900px) 90vw, 45vw"
              />
            )}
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
