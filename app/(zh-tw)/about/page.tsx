import type { Metadata } from "next";
import AboutPage from "@/components/pages/AboutPage";
import { getContent } from "@/content";
import { defaultLocale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/page-metadata";

const locale = defaultLocale;
const { ui } = getContent(locale);

export const metadata: Metadata = pageMetadata(locale, "/about", {
  title: ui.about.metaTitle,
  description: ui.about.metaDescription,
});

export default function Page() {
  return <AboutPage locale={locale} />;
}
