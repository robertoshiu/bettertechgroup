import type { Metadata } from "next";
import ServicesPage from "@/components/pages/ServicesPage";
import { getContent } from "@/content";
import { defaultLocale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/page-metadata";

const locale = defaultLocale;
const { ui } = getContent(locale);

export const metadata: Metadata = pageMetadata(locale, "/services", {
  title: ui.services.metaTitle,
  description: ui.services.metaDescription,
});

export default function Page() {
  return <ServicesPage locale={locale} />;
}
