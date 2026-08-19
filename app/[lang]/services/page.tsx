import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ServicesPage from "@/components/pages/ServicesPage";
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
  return pageMetadata(locale, "/services", {
    title: ui.services.metaTitle,
    description: ui.services.metaDescription,
  });
}

export default async function Page({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const locale = localeFromSegment((await params).lang);
  if (!locale) notFound();
  return <ServicesPage locale={locale} />;
}
