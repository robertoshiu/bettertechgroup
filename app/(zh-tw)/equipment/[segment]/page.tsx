import type { Metadata } from "next";
import EquipmentSegmentPage from "@/components/pages/EquipmentSegmentPage";
import { getContent } from "@/content";
import { equipmentSlugs } from "@/content/types";
import { defaultLocale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/page-metadata";

const locale = defaultLocale;

export function generateStaticParams() {
  return equipmentSlugs.map((segment) => ({ segment }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ segment: string }>;
}): Promise<Metadata> {
  const { segment } = await params;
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
  params: Promise<{ segment: string }>;
}) {
  const { segment } = await params;
  return <EquipmentSegmentPage locale={locale} slug={segment} />;
}
