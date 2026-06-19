import type { Service } from "@/lib/types";

export function PriceDisplay({ service }: { service: Service }) {
  if (!service.showPrice || service.priceMode === "hidden") {
    return <span className="price-note">السعر يحدد بعد التواصل مع العيادة</span>;
  }

  if (service.priceMode === "exact" && service.price) {
    return <span className="price">{service.price} {service.currency}</span>;
  }

  if (service.priceMode === "from" && service.priceFrom) {
    return <span className="price">من {service.priceFrom} {service.currency}</span>;
  }

  if (service.priceMode === "range" && service.priceFrom && service.priceTo) {
    return <span className="price">{service.priceFrom} - {service.priceTo} {service.currency}</span>;
  }

  return service.priceNote ? <span className="price-note">{service.priceNote}</span> : null;
}
