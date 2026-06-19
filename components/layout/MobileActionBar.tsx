import type { ClinicSettings } from "@/lib/types";
import { Icon } from "@/components/ui/Icon";

export function MobileActionBar({ clinic }: { clinic: ClinicSettings }) {
  return (
    <div aria-label="خيارات التواصل على الهاتف" className="mobile-action-bar">
      <a className="btn btn--primary" href={`tel:${clinic.mobileHref}`}>
        <Icon name="phone" size={18} />
        اتصال
      </a>
      <a className="btn btn--secondary" href={clinic.whatsappUrl} rel="noopener" target="_blank">
        واتساب
      </a>
    </div>
  );
}
