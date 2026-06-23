import Link from "next/link";
import type { Certificate, Doctor } from "@/lib/types";
import { CertificateLightbox } from "@/components/client/CertificateLightbox";
import { Icon } from "@/components/ui/Icon";

export function AboutSection({ doctor, certificates }: { doctor: Doctor; certificates: Certificate[] }) {
  const aboutParagraphs = doctor.longBio
    .split(/\n+/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);

  return (
    <section className="section section--soft" id="about">
      <div className="container">
        <div className="about-card about-card--merged">
          <div className="about-copy about-copy--centered">
            <span className="section-eyebrow">عن الدكتور</span>
            <h2 className="section-title">{doctor.name}</h2>
            <p className="about-role">{doctor.title}</p>
            <div className="about-body">
              {aboutParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
          <CertificateLightbox certificates={certificates.slice(0, 4)} variant="about" />
          <div className="certificates-cta-wrap">
            <Link className="btn btn--secondary certificates-all-btn" href="/certificates">
              <Icon name="award" size={20} />
              جميع الشهادات
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
