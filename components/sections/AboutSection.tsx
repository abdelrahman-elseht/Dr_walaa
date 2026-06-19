import Link from "next/link";
import type { Certificate, Doctor } from "@/lib/types";
import { CertificateLightbox } from "@/components/client/CertificateLightbox";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function AboutSection({ doctor, certificates }: { doctor: Doctor; certificates: Certificate[] }) {
  return (
    <section className="section section--soft" id="about">
      <div className="container">
        <div className="about-card about-card--merged">
          <div className="about-copy about-copy--centered">
            <SectionHeader eyebrow="عن الدكتورة" title={doctor.name} intro={doctor.title} />
          </div>
          <div className="about-body">
            <p>{doctor.longBio}</p>
            <ul>
              {doctor.credentials.map((credential) => (
                <li key={credential}>{credential}</li>
              ))}
            </ul>
          </div>
          <CertificateLightbox certificates={certificates.slice(0, 4)} variant="about" />
          <div className="certificates-cta-wrap">
            <Link className="btn btn--secondary certificates-all-btn" href="/certificates">
              شاهد جميع الشهادات
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
