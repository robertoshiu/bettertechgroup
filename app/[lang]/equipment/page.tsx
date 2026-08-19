import type { Metadata } from "next";
import { notFound } from "next/navigation";
import EquipmentPage from "@/components/pages/EquipmentPage";
import { getContent } from "@/content";
import { localeFromSegment } from "@/lib/i18n";
import { pageMetadata } from "@/lib/page-metadata";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const locale = localeFromSegment((await params).lang);
  if (!locale) return {};
  const { ui } = getContent(locale);
  return pageMetadata(locale, "/equipment", {
    title: ui.equipment.metaTitle,
    description: ui.equipment.metaDescription,
  });
}

export default async function Page({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const locale = localeFromSegment((await params).lang);
  if (!locale) notFound();
  return <EquipmentPage locale={locale} />;
}
