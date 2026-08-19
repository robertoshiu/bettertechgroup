import type { Metadata } from "next";
import type { ReactNode } from "react";
import { getContent } from "@/content";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { inter, notoSansTC } from "@/lib/fonts";
import {
  alternateLanguages,
  defaultLocale,
  fmt,
  htmlLang,
  localeUrl,
  nonDefaultLocales,
  ogLocale,
} from "@/lib/i18n";
import "../globals.css";

// 預設語系（繁體中文）掛在網站根目錄，路由群組不影響 URL
const locale = defaultLocale;
const { site, nav, equipmentSegments, ui } = getContent(locale);

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: fmt(ui.meta.titleDefault, {
      nameZh: site.nameZh,
      brand: site.brand,
      tagline: site.tagline,
    }),
    template: ui.meta.titleTemplate,
  },
  description: site.description,
  alternates: {
    canonical: localeUrl(locale, "/"),
    languages: alternateLanguages("/"),
  },
  openGraph: {
    title: fmt(ui.meta.ogTitle, { nameZh: site.nameZh, brand: site.brand }),
    description: site.description,
    type: "website",
    locale: ogLocale[locale],
    alternateLocale: nonDefaultLocales.map((l) => ogLocale[l]),
    images: [{ url: "/media/m-og-01.webp", width: 1200, height: 630 }],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.nameZh,
  alternateName: site.nameEn,
  url: localeUrl(locale, "/"),
  logo: `${site.url}/brand/logo-512.png`,
  email: site.email,
  telephone: site.phone,
  address: { "@type": "PostalAddress", ...site.addressParts },
};

export default function ZhTwRootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html
      lang={htmlLang[locale]}
      className={`${notoSansTC.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-ink font-sans text-body">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Navbar
          locale={locale}
          nav={nav}
          segments={equipmentSegments}
          site={site}
          ui={ui.nav}
        />
        <main className="flex-1">{children}</main>
        <Footer locale={locale} nav={nav} site={site} ui={ui.footer} />
      </body>
    </html>
  );
}
