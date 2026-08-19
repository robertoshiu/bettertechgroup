import type { Metadata } from "next";
import AiPage from "@/components/pages/AiPage";
import { getContent } from "@/content";
import { defaultLocale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/page-metadata";

const locale = defaultLocale;
const { ui } = getContent(locale);

export const metadata: Metadata = pageMetadata(locale, "/ai", {
  title: ui.ai.metaTitle,
  description: ui.ai.metaDescription,
});

export default function Page() {
  return <AiPage locale={locale} />;
}
