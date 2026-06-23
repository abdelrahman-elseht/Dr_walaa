import type { Metadata } from "next";
import { Readex_Pro } from "next/font/google";
import "@/styles/globals.css";
import "@/styles/site.css";
import { Analytics } from "@/components/client/Analytics";
import { FloatingActions } from "@/components/layout/FloatingActions";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { MobileActionBar } from "@/components/layout/MobileActionBar";
import { getClinicSettings, getSiteSettings } from "@/lib/data";
import { buildMetadata } from "@/lib/seo";

const readex = Readex_Pro({
  subsets: ["arabic", "latin"],
  display: "swap",
  variable: "--font-readex"
});

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSiteSettings();
  return buildMetadata(site);
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const [site, clinic] = await Promise.all([getSiteSettings(), getClinicSettings()]);
  return (
    <html lang="ar" dir="rtl" className={readex.variable}>
      <body>
        <a className="skip-link" href="#main">تخطَّ إلى المحتوى</a>
        <Header site={site} clinic={clinic} />
        <main id="main">{children}</main>
        <Footer site={site} clinic={clinic} />
        <FloatingActions clinic={clinic} />
        <MobileActionBar clinic={clinic} />
        <Analytics gaId={site.googleAnalyticsId || process.env.NEXT_PUBLIC_GA_ID} />
      </body>
    </html>
  );
}
