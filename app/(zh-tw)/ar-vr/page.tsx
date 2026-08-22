import type { Metadata } from "next";
import ArVrPage from "@/components/pages/ArVrPage";
import { getContent } from "@/content";
import { defaultLocale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/page-metadata";

const locale = defaultLocale;
const { ui } = getContent(locale);

export const metadata: Metadata = pageMetadata(locale, "/ar-vr", {
  title: ui.arvr.meta.title,
  description: ui.arvr.meta.description,
});

export default function Page() {
  return <ArVrPage locale={locale} />;
}
