import type { Metadata } from "next";
import { notFound } from "next/navigation";
import EquipmentSegmentPage from "@/components/pages/EquipmentSegmentPage";
import { getContent } from "@/content";
import { equipmentSlugs } from "@/content/types";
import { localeFromSegment, localeSegment, nonDefaultLocales } from "@/lib/i18n";
import { pageMetadata } from "@/lib/page-metadata";

export function generateStaticParams() {
  return nonDefaultLocales.flatMap((locale) =>
    equipmentSlugs.map((segment) => ({
      lang: localeSegment[locale],
      segment,
    })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; segment: string }>;
}): Promise<Metadata> {
  const { lang, segment } = await params;
  const locale = localeFromSegment(lang);
  if (!locale) return {};
  const seg = getContent(locale).equipmentSegments.find(
    (s) => s.slug === segment,
  );
  if (!seg) return {};
  return pageMetadata(locale, `/equipment/${segment}`, {
    title: `${seg.nameZh} ${seg.nameEn}`,
    description: `${seg.tagline} ${seg.description}`,
  });
}

export default async function Page({
  params,
}: {
  params: Promise<{ lang: string; segment: string }>;
}) {
  const { lang, segment } = await params;
  const locale = localeFromSegment(lang);
  if (!locale) notFound();
  return <EquipmentSegmentPage locale={locale} slug={segment} />;
}
