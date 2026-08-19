import type { Metadata } from "next";
import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import { getContent } from "@/content";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { inter, notoSansJP, notoSansSC, notoSansTC } from "@/lib/fonts";
import {
  alternateLanguages,
  fmt,
  htmlLang,
  localeFromSegment,
  localeSegment,
  localeUrl,
  locales,
  nonDefaultLocales,
  ogLocale,
  type Locale,
} from "@/lib/i18n";
import "../globals.css";

// 非預設語系（/zh-cn、/ja、/en）共用的 root layout
export const dynamicParams = false;

export function generateStaticParams() {
  return nonDefaultLocales.map((locale) => ({ lang: localeSegment[locale] }));
}

/** 各語系掛上的字型變數；en 保留繁中字型作為公司中文名的 CJK 回退 */
const fontClass: Record<Locale, string> = {
  "zh-TW": `${notoSansTC.variable} ${inter.variable}`,
  "zh-CN": `${notoSansSC.variable} ${inter.variable}`,
  ja: `${notoSansJP.variable} ${inter.variable}`,
  en: `${inter.variable} ${notoSansTC.variable}`,
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const locale = localeFromSegment(lang);
  if (!locale) return {};
  const { site, ui } = getContent(locale);
  return {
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
      alternateLocale: locales
        .filter((l) => l !== locale)
        .map((l) => ogLocale[l]),
      images: [{ url: "/media/m-og-01.webp", width: 1200, height: 630 }],
    },
  };
}

export default async function LangRootLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const locale = localeFromSegment(lang);
  if (!locale) notFound();

  const { site, nav, equipmentSegments, ui } = getContent(locale);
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

  return (
    <html
      lang={htmlLang[locale]}
      className={`${fontClass[locale]} h-full antialiased`}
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
