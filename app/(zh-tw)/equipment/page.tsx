import type { Metadata } from "next";
import EquipmentPage from "@/components/pages/EquipmentPage";
import { getContent } from "@/content";
import { defaultLocale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/page-metadata";

const locale = defaultLocale;
const { ui } = getContent(locale);

export const metadata: Metadata = pageMetadata(locale, "/equipment", {
  title: ui.equipment.metaTitle,
  description: ui.equipment.metaDescription,
});

export default function Page() {
  return <EquipmentPage locale={locale} />;
}
