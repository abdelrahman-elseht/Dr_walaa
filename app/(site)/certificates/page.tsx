import type { Metadata } from "next";
import { CertificateLightbox } from "@/components/client/CertificateLightbox";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { getCertificates, getSiteSettings } from "@/lib/data";
import { buildMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSiteSettings();
  return buildMetadata(site, {
    title: "شهادات واعتمادات د/ ولاء زين العابدين",
    description: "معرض شهادات واعتمادات د/ ولاء زين العابدين، قابل للإدارة من Sanity CMS."
  }, "/certificates");
}

export default async function CertificatesPage() {
  const certificates = await getCertificates();
  return (
    <section className="section page-section">
      <div className="container">
        <SectionHeader eyebrow="الشهادات" title="معرض الشهادات والاعتمادات" intro="صفحة بسيطة CMS-managed تسمح بإضافة عدد غير محدود من الشهادات." />
        <CertificateLightbox certificates={certificates} />
      </div>
    </section>
  );
}
