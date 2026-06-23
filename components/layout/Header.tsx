import Image from "next/image";
import Link from "next/link";
import logoImage from "@/assets/logo.svg";
import type { ClinicSettings, SiteSettings } from "@/lib/types";
import { Icon } from "@/components/ui/Icon";
import { MobileMenu } from "@/components/client/MobileMenu";

const links = [
  { href: "/#home", label: "الرئيسية", active: true },
  { href: "/#about", label: "عن الدكتور" },
  { href: "/#hours", label: "مواعيد العيادة" },
  { href: "/services", label: "الخدمات" },
  { href: "/certificates", label: "الشهادات" },
  { href: "/#testimonials", label: "آراء المرضى" },
  { href: "/#location", label: "الموقع والأسئلة" }
];

export function Header({ site, clinic }: { site: SiteSettings; clinic: ClinicSettings }) {
  return (
    <header className="site-header" id="top">
      <div className="container header-inner">
        <Link aria-label="العودة إلى الصفحة الرئيسية" className="brand" href="/#home">
          <span className="brand-mark" aria-hidden="true">
            <Image src={logoImage} alt="" width={52} height={36} priority />
          </span>
          <span className="brand-text">
            <strong>{site.siteName}</strong>
            <span>صدر وحساسية وتنفس</span>
          </span>
        </Link>
        <nav aria-label="التنقل الرئيسي" className="main-nav">
          {links.map((link) => (
            <Link key={link.href} href={link.href} aria-current={link.active ? "page" : undefined}>
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="header-actions">
          <a className="btn btn--primary btn--nav" href={`tel:${clinic.mobileHref}`}>
            <Icon name="phone" size={18} />
            احجز موعدك
          </a>
          <MobileMenu links={links} phoneHref={clinic.mobileHref} />
        </div>
      </div>
    </header>
  );
}
