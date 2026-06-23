"use client";

import { Icon } from "@/components/ui/Icon";

export function LazyMap({
  address,
  googleMapsUrl,
  latitude,
  longitude
}: {
  address: string;
  googleMapsUrl: string;
  latitude: number;
  longitude: number;
}) {
  return (
    <a
      className="map-shell"
      href={googleMapsUrl}
      target="_blank"
      rel="noopener"
      aria-label="افتح موقع العيادة على خرائط جوجل"
      data-lat={latitude}
      data-lng={longitude}
    >
      <span className="map-roads" aria-hidden="true" />
      <span className="map-artery map-artery--one" aria-hidden="true" />
      <span className="map-artery map-artery--two" aria-hidden="true" />
      <span className="map-artery map-artery--three" aria-hidden="true" />
      <span className="map-open-link">افتح في خرائط جوجل</span>
      <span className="clinic-map-pin" aria-hidden="true">
        <Icon name="map" />
      </span>
      <span className="map-copy">
        <strong>{address}</strong>
        <span>اضغط لفتح الموقع على خرائط جوجل</span>
      </span>
      <span className="map-attribution" aria-hidden="true">معاينة الموقع</span>
    </a>
  );
}
