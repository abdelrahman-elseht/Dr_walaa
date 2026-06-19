import Link from "next/link";
import type { ClinicSettings, SiteSettings } from "@/lib/types";
import { Icon } from "@/components/ui/Icon";

export function Footer({ site, clinic }: { site: SiteSettings; clinic: ClinicSettings }) {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <div className="footer-about">
          <div className="footer-brand">
            <span className="brand-mark">و</span>
            <strong>{site.siteName}</strong>
          </div>
          <p>{site.defaultSeoDescription}</p>
        </div>
        <div className="footer-col">
          <strong>روابط سريعة</strong>
          <div className="footer-links">
            <Link href="/#home">الرئيسية</Link>
            <Link href="/#about">عن الدكتورة</Link>
            <Link href="/services">الخدمات</Link>
            <Link href="/certificates">الشهادات</Link>
            <Link href="/articles">المقالات</Link>
          </div>
        </div>
        <div className="footer-col">
          <strong>معلومات مهمة</strong>
          <div className="footer-links">
            <Link href="/privacy">الخصوصية</Link>
            <Link href="/medical-disclaimer">إخلاء المسؤولية الطبية</Link>
            <Link href="/#faq">الأسئلة الشائعة</Link>
          </div>
        </div>
        <div className="footer-col">
          <strong>التواصل</strong>
          <div className="footer-contact">
            <span><Icon name="map" size={18} /> {clinic.city} - {clinic.addressLines.join(" - ")}</span>
            <a href={`tel:${clinic.phoneHref}`}><Icon name="phone" size={18} /> <span className="ltr">{clinic.phone}</span></a>
            <a href={`tel:${clinic.mobileHref}`}><Icon name="phone" size={18} /> <span className="ltr">{clinic.mobile}</span></a>
          </div>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {year} {site.siteName}. جميع الحقوق محفوظة.</span>
        <div className="footer-bottom-links">
          <a href="#top">العودة للأعلى</a>
          <Link href="/#contact">تواصل معنا</Link>
        </div>
      </div>
    </footer>
  );
}
