import { siteMeta } from "@/content/site";

export const locales = ["zh-TW", "zh-CN", "ja", "en"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "zh-TW";

/** 非預設語系的 URL 前綴片段；預設語系直接掛在根目錄，故為空字串 */
export const localeSegment: Record<Locale, string> = {
  "zh-TW": "",
  "zh-CN": "zh-cn",
  ja: "ja",
  en: "en",
};

/** <html lang> 值 */
export const htmlLang: Record<Locale, string> = {
  "zh-TW": "zh-Hant",
  "zh-CN": "zh-Hans",
  ja: "ja",
  en: "en",
};

/** Open Graph og:locale 值 */
export const ogLocale: Record<Locale, string> = {
  "zh-TW": "zh_TW",
  "zh-CN": "zh_CN",
  ja: "ja_JP",
  en: "en_US",
};

/** 語言切換器標籤：各語言一律以該語言自稱，不隨介面語系改變 */
export const localeLabel: Record<Locale, string> = {
  "zh-TW": "繁體中文",
  "zh-CN": "简体中文",
  ja: "日本語",
  en: "English",
};

export const nonDefaultLocales: Locale[] = locales.filter(
  (l) => l !== defaultLocale,
);

/** "zh-cn" → "zh-CN"；非預設語系以外（含空字串）皆回傳 undefined */
export function localeFromSegment(seg: string): Locale | undefined {
  return nonDefaultLocales.find((l) => localeSegment[l] === seg);
}

/**
 * 組出站內連結（不含 basePath，交由 next/link 處理）。
 * localePath("en", "/about") → "/en/about"；localePath("zh-TW", "/about") → "/about"；
 * localePath("en", "/") → "/en"；localePath("zh-TW", "/") → "/"
 */
export function localePath(locale: Locale, path: string): string {
  const seg = localeSegment[locale];
  const rest = path === "/" ? "" : path.replace(/\/$/, "");
  const joined = `${seg ? `/${seg}` : ""}${rest}`;
  return joined === "" ? "/" : joined;
}

/** 語系頁面的絕對網址（含 basePath 與尾斜線，與 trailingSlash: true 的實際輸出一致） */
export function localeUrl(locale: Locale, path: string): string {
  const p = localePath(locale, path);
  return `${siteMeta.url}${p === "/" ? "/" : `${p}/`}`;
}

/** hreflang 對照表：{ "zh-Hant": url, "zh-Hans": url, ja: url, en: url, "x-default": url } */
export function alternateLanguages(path: string): Record<string, string> {
  const languages: Record<string, string> = {};
  for (const locale of locales) {
    languages[htmlLang[locale]] = localeUrl(locale, path);
  }
  languages["x-default"] = localeUrl(defaultLocale, path);
  return languages;
}

/**
 * 拆解 usePathname() 回傳的路徑（不含 basePath）為語系與語系無關路徑。
 * "/en/about/" → { locale: "en", path: "/about/" }；"/about/" → { locale: "zh-TW", path: "/about/" }
 */
export function splitLocale(pathname: string): { locale: Locale; path: string } {
  const seg = pathname.split("/")[1] ?? "";
  const locale = localeFromSegment(seg);
  if (!locale) return { locale: defaultLocale, path: pathname };
  return { locale, path: pathname.slice(seg.length + 1) || "/" };
}

/** 以 {key} 佔位符填入變數：fmt("{n} 筆", { n: 3 }) → "3 筆" */
export function fmt(
  template: string,
  vars: Record<string, string | number>,
): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in vars ? String(vars[key]) : match,
  );
}
