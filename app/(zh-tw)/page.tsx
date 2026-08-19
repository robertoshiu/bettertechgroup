import type { Metadata } from "next";
import HomePage from "@/components/pages/HomePage";
import { getContent } from "@/content";
import { defaultLocale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/page-metadata";

const locale = defaultLocale;
const { site } = getContent(locale);

// 首頁不覆寫 title，沿用 root layout 的 title.default
export const metadata: Metadata = pageMetadata(locale, "/", {
  description: site.description,
});

export default function Page() {
  return <HomePage locale={locale} />;
}
