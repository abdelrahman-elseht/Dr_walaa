import Image from "next/image";
import Link from "next/link";
import logoImage from "@/assets/logo.svg";
import type { ClinicSettings, SiteSettings } from "@/lib/types";
import { Icon } from "@/components/ui/Icon";

const quickLinks = [
  { href: "/#home", label: "الرئيسية" },
  { href: "/#about", label: "عن الدكتور" },
  { href: "/services", label: "الخدمات" },
  { href: "/certificates", label: "الشهادات" },
  { href: "/#faq", label: "الأسئلة الشائعة" }
];

const serviceLinks = [
  { href: "/services/ecg", label: "رسم قلب" },
  { href: "/services/nebulizer-sessions", label: "جلسات استنشاق" },
  { href: "/services/spirometry", label: "قياس وظائف الرئة" },
  { href: "/#hours", label: "مواعيد العيادة" }
];

function getSocialUrl(site: SiteSettings, key: "facebook" | "instagram") {
  const match = site.socialLinks.find((link) => {
    const value = `${link.label} ${link.url}`.toLowerCase();
    return key === "facebook"
      ? value.includes("facebook") || value.includes("fb.com") || value.includes("فيس")
      : value.includes("instagram") || value.includes("insta") || value.includes("انست") || value.includes("إنست");
  });

  return match?.url;
}

export function Footer({ site, clinic }: { site: SiteSettings; clinic: ClinicSettings }) {
  const year = new Date().getFullYear();
  const facebookUrl = getSocialUrl(site, "facebook");
  const instagramUrl = getSocialUrl(site, "instagram");
  const socialLinks = [
    { href: facebookUrl, label: "فيسبوك", icon: "facebook" as const },
    { href: instagramUrl, label: "إنستجرام", icon: "instagram" as const },
    { href: clinic.whatsappUrl, label: "واتساب", icon: "whatsapp" as const }
  ];
  const openDays = clinic.openingHours
    .filter((hour) => hour.status !== "closed")
    .map((hour) => hour.days)
    .join("، ");
  const closedDays = clinic.openingHours
    .filter((hour) => hour.status === "closed")
    .map((hour) => hour.days)
    .join("، ");

  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <div className="footer-about">
          <div className="footer-brand">
            <Image src={logoImage} alt="" width={58} height={58} />
            <div>
              <strong>{site.siteName}</strong>
              <span>استشاري أول أمراض الصدر والحساسية والجهاز التنفسي</span>
            </div>
          </div>
          <p>{site.defaultSeoDescription}</p>
          <div className="footer-social" aria-label="روابط التواصل الاجتماعي">
            {socialLinks.map((link) => (
              link.href ? (
                <a
                  key={link.label}
                  className="footer-social-link"
                  href={link.href}
                  target="_blank"
                  rel="noopener"
                  aria-label={link.label}
                >
                  <Icon name={link.icon} size={19} />
                </a>
              ) : (
                <span
                  key={link.label}
                  className="footer-social-link is-disabled"
                  aria-label={`${link.label} غير متاح حالياً`}
                >
                  <Icon name={link.icon} size={19} />
                </span>
              )
            ))}
          </div>
        </div>
        <div className="footer-col">
          <h3>روابط سريعة</h3>
          <div className="footer-links">
            {quickLinks.map((link) => (
              <Link key={link.href} href={link.href}>
                {link.label}
              </Link>
            ))}
          </div>
        </div>
        <div className="footer-col">
          <h3>خدمات العيادة</h3>
          <div className="footer-links">
            {serviceLinks.map((link) => (
              <Link key={link.href} href={link.href}>
                {link.label}
              </Link>
            ))}
          </div>
        </div>
        <div className="footer-col">
          <h3>معلومات التواصل</h3>
          <div className="footer-contact">
            <div>
              <span className="footer-contact-icon">
                <Icon name="map" size={17} />
              </span>
              <span>{clinic.city} - {clinic.addressLines.join(" - ")}</span>
            </div>
            <a href={`tel:${clinic.phoneHref}`}>
              <span className="footer-contact-icon">
                <Icon name="phone" size={17} />
              </span>
              <span className="ltr">{clinic.phone}</span>
            </a>
            <a href={`tel:${clinic.mobileHref}`}>
              <span className="footer-contact-icon">
                <Icon name="phone" size={17} />
              </span>
              <span className="ltr">{clinic.mobile}</span>
            </a>
            <a href={clinic.whatsappUrl} target="_blank" rel="noopener">
              <span className="footer-contact-icon">
                <Icon name="whatsapp" size={17} />
              </span>
              <span className="ltr">{clinic.whatsapp}</span>
            </a>
            {(openDays || closedDays) && (
              <div>
                <span className="footer-contact-icon">
                  <Icon name="clock" size={17} />
                </span>
                <span>
                  {openDays || "مواعيد العيادة"}
                  {closedDays ? (
                    <>
                      <br />
                      {closedDays}: مغلق
                    </>
                  ) : null}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {year} {site.siteName}. جميع الحقوق محفوظة.</span>
        <div className="footer-bottom-links">
          <a href="#top">العودة للأعلى</a>
          <Link href="/#contact">تواصل معنا</Link>
          <Link href="/privacy">الخصوصية</Link>
        </div>
      </div>
    </footer>
  );
}
