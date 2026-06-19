import type { Metadata } from "next";
import { getSiteSettings } from "@/lib/data";
import { buildMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSiteSettings();
  return buildMetadata(site, { title: "سياسة الخصوصية", description: "سياسة الخصوصية الخاصة بموقع العيادة." }, "/privacy");
}

export default function PrivacyPage() {
  return (
    <section className="section page-section">
      <div className="container narrow prose">
        <h1>سياسة الخصوصية</h1>
        <p>لا يجمع الموقع سجلات طبية أو بيانات صحية حساسة. يتم استخدام روابط الهاتف وواتساب للحجز المباشر خارج الموقع.</p>
        <p>قد تستخدم العيادة أدوات قياس زيارات اختيارية مثل Google Analytics بعد تفعيلها، دون إرسال محتوى صحي أو بيانات مرضية.</p>
        <p>أي بيانات يتم إدخالها داخل Sanity CMS تكون لإدارة محتوى الموقع العام فقط، وليست مخصصة لسجلات المرضى.</p>
      </div>
    </section>
  );
}
