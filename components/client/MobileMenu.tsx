"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Icon } from "@/components/ui/Icon";

export function MobileMenu({
  links,
  phoneHref
}: {
  links: { href: string; label: string; active?: boolean }[];
  phoneHref: string;
}) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <button
        className="menu-toggle"
        type="button"
        aria-label={open ? "إغلاق القائمة" : "فتح القائمة"}
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        <Icon name={open ? "x" : "menu"} />
      </button>
      <nav className={open ? "mobile-nav is-open" : "mobile-nav"} aria-label="التنقل على الهاتف">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            aria-current={link.active ? "page" : undefined}
            onClick={() => setOpen(false)}
          >
            {link.label}
          </Link>
        ))}
        <a
          className="btn btn--primary mobile-nav-cta"
          href={`tel:${phoneHref}`}
          onClick={() => setOpen(false)}
        >
          <Icon name="phone" size={18} />
          احجز موعدك
        </a>
      </nav>
    </>
  );
}
