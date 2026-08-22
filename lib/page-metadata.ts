import type { Metadata } from "next";
import { getContent } from "@/content";
import { alternateLanguages, fmt, localeUrl, ogLocale, type Locale } from "./i18n";

interface PageMetadataOptions {
  /** 省略時沿用 root layout 的 title.default（首頁使用） */
  title?: string;
  description: string;
}

/**
 * 各頁 metadata 的共用組裝：標題、描述、canonical、hreflang 與 openGraph。
 * Next.js 的 metadata 合併規則：頁面層級的 openGraph 會整個取代 root layout
 * 的 openGraph（而非逐欄位合併），因此這裡需帶齊全部欄位（含 image），
 * 否則子頁會遺失 og:image。
 */
export function pageMetadata(
  locale: Locale,
  path: string,
  { title, description }: PageMetadataOptions,
): Metadata {
  const url = localeUrl(locale, path);
  const { site, ui } = getContent(locale);
  const ogTitle =
    title ?? fmt(ui.meta.ogTitle, { nameZh: site.nameZh, brand: site.brand });
  return {
    ...(title === undefined ? {} : { title }),
    description,
    alternates: {
      canonical: url,
      languages: alternateLanguages(path),
    },
    openGraph: {
      title: ogTitle,
      description,
      url,
      type: "website",
      locale: ogLocale[locale],
      images: [{ url: "/media/m-og-01.webp", width: 1200, height: 630 }],
    },
  };
}
