import type { Locale } from "@/lib/i18n";
import en from "./locales/en";
import ja from "./locales/ja";
import zhCN from "./locales/zh-cn";
import zhTW from "./locales/zh-tw";
import type { Content } from "./types";

const contents: Record<Locale, Content> = {
  "zh-TW": zhTW,
  "zh-CN": zhCN,
  ja,
  en,
};

/** 取得指定語系的完整內容 */
export function getContent(locale: Locale): Content {
  return contents[locale];
}
