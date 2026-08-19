import type { Metadata } from "next";
import ContactPage from "@/components/pages/ContactPage";
import { getContent } from "@/content";
import { defaultLocale, fmt } from "@/lib/i18n";
import { pageMetadata } from "@/lib/page-metadata";

const locale = defaultLocale;
const { site, ui } = getContent(locale);

export const metadata: Metadata = pageMetadata(locale, "/contact", {
  title: ui.contact.metaTitle,
  description: fmt(ui.contact.metaDescription, { address: site.address }),
});

export default function Page() {
  return <ContactPage locale={locale} />;
}
