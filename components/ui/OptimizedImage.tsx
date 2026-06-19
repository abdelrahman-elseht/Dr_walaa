import Image from "next/image";
import type { ImageAsset } from "@/lib/types";

export function OptimizedImage({
  image,
  alt,
  fill,
  width,
  height,
  className,
  priority = false,
  sizes
}: {
  image?: ImageAsset;
  alt: string;
  fill?: boolean;
  width?: number;
  height?: number;
  className?: string;
  priority?: boolean;
  sizes?: string;
}) {
  const src = image?.url || "/placeholders/doctor-placeholder.svg";
  const resolvedAlt = image?.alt || alt;
  return (
    <Image
      src={src}
      alt={resolvedAlt}
      fill={fill}
      width={fill ? undefined : width || 900}
      height={fill ? undefined : height || 640}
      className={className}
      priority={priority}
      sizes={sizes}
    />
  );
}
