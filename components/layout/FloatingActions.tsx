import type { ClinicSettings } from "@/lib/types";
import { Icon } from "@/components/ui/Icon";

export function FloatingActions({ clinic }: { clinic: ClinicSettings }) {
  return (
    <div aria-label="تواصل سريع" className="floating-actions">
      <a
        aria-label="التواصل عبر واتساب"
        className="float-whatsapp"
        href={clinic.whatsappUrl}
        rel="noopener"
        target="_blank"
      >
        <Icon name="message" size={28} />
      </a>
      <a aria-label="الاتصال بالعيادة" className="float-phone" href={`tel:${clinic.mobileHref}`}>
        <Icon name="phone" size={28} />
      </a>
    </div>
  );
}
