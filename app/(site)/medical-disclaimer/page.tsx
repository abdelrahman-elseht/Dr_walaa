import type { Metadata } from "next";
import { getSiteSettings } from "@/lib/data";
import { buildMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSiteSettings();
  return buildMetadata(site, { title: "إخلاء المسؤولية الطبية", description: "تنبيه طبي مهم بخصوص محتوى الموقع." }, "/medical-disclaimer");
}

export default function MedicalDisclaimerPage() {
  return (
    <section className="section page-section">
      <div className="container narrow prose">
        <h1>إخلاء المسؤولية الطبية</h1>
        <p>محتوى الموقع للتعريف بالعيادة والتثقيف الصحي العام، ولا يغني عن الكشف أو استشارة الطبيب.</p>
        <p>يتم تحديد التشخيص والعلاج بعد الفحص الطبي وتقييم التاريخ المرضي ونتائج الفحوصات المناسبة.</p>
        <p>في حالات الطوارئ أو ضيق التنفس الشديد، يرجى التوجه فوراً إلى أقرب قسم طوارئ أو الاتصال بالإسعاف.</p>
      </div>
    </section>
  );
}
