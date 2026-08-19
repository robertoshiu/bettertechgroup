import type { Metadata } from "next";
import { alternateLanguages, localeUrl, type Locale } from "./i18n";

interface PageMetadataOptions {
  /** 省略時沿用 root layout 的 title.default（首頁使用） */
  title?: string;
  description: string;
}

/**
 * 各頁 metadata 的共用組裝：標題、描述、canonical 與 hreflang。
 * openGraph 由各語系 root layout 提供（含 og:locale），子頁不覆寫以免蓋掉 og:image。
 */
export function pageMetadata(
  locale: Locale,
  path: string,
  { title, description }: PageMetadataOptions,
): Metadata {
  return {
    ...(title === undefined ? {} : { title }),
    description,
    alternates: {
      canonical: localeUrl(locale, path),
      languages: alternateLanguages(path),
    },
  };
}
