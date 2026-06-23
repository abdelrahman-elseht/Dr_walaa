"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import type { Certificate } from "@/lib/types";
import { Icon } from "@/components/ui/Icon";

export function CertificateLightbox({ certificates, variant = "default" }: { certificates: Certificate[]; variant?: "about" | "default" }) {
  const [active, setActive] = useState<Certificate | null>(null);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActive(null);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <div className={variant === "about" ? "certificate-grid about-certificate-grid" : "certificate-grid"}>
        {certificates.map((certificate) => (
          <button
            className="certificate-card"
            key={certificate.title}
            type="button"
            onClick={() => setActive(certificate)}
          >
            <span className="certificate-image">
              <Image
                src={certificate.image?.url || "/placeholders/certificate-1.svg"}
                alt={certificate.altText}
                width={900}
                height={640}
                sizes={variant === "about" ? "(max-width: 760px) 100vw, 34vw" : "(max-width: 760px) 100vw, 25vw"}
              />
            </span>
            <span className="certificate-body">
              <span className="icon-wrap"><Icon name="award" /></span>
              <span className="certificate-text">
                <strong>{certificate.title}</strong>
                <span>{[certificate.issuingOrganization, certificate.issueYear].filter(Boolean).join(" - ")}</span>
              </span>
            </span>
          </button>
        ))}
      </div>

      {active ? (
        <div className="dialog-backdrop" role="dialog" aria-modal="true" aria-label={active.title} onClick={() => setActive(null)}>
          <div className="dialog-panel" onClick={(event) => event.stopPropagation()}>
            <div className="dialog-bar">
              <strong>{active.title}</strong>
              <button type="button" aria-label="إغلاق" className="dialog-close" onClick={() => setActive(null)}>
                <Icon name="x" />
              </button>
            </div>
            <div className="dialog-image-wrap">
              <Image src={active.image?.url || "/placeholders/certificate-1.svg"} alt={active.altText} width={1200} height={860} />
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
