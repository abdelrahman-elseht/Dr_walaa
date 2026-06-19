import Link from "next/link";
import type { ClinicSettings, SiteSettings } from "@/lib/types";
import { Icon } from "@/components/ui/Icon";
import { MobileMenu } from "@/components/client/MobileMenu";

const links = [
  { href: "/#home", label: "الرئيسية" },
  { href: "/#about", label: "عن الدكتورة" },
  { href: "/#hours", label: "المواعيد" },
  { href: "/services", label: "الخدمات" },
  { href: "/certificates", label: "الشهادات" },
  { href: "/articles", label: "المقالات" },
  { href: "/#location", label: "الموقع" }
];

export function Header({ site, clinic }: { site: SiteSettings; clinic: ClinicSettings }) {
  return (
    <header className="site-header" id="top">
      <div className="container header-inner">
        <Link aria-label="العودة إلى الصفحة الرئيسية" className="brand" href="/#home">
          <span className="brand-mark">و</span>
          <span className="brand-text">
            <strong>{site.siteName}</strong>
            <span>صدر وحساسية وتنفس</span>
          </span>
        </Link>
        <nav aria-label="التنقل الرئيسي" className="main-nav">
          {links.map((link) => (
            <Link key={link.href} href={link.href}>
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="header-actions">
          <a className="btn btn--primary btn--nav" href={`tel:${clinic.mobileHref}`}>
            <Icon name="phone" size={18} />
            احجز الآن
          </a>
          <MobileMenu links={links} />
        </div>
      </div>
    </header>
  );
}
