import type { Metadata } from "next";
import { notFound } from "next/navigation";
import HomePage from "@/components/pages/HomePage";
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
  // 首頁不覆寫 title，沿用 root layout 的 title.default
  return pageMetadata(locale, "/", {
    description: getContent(locale).site.description,
  });
}

export default async function Page({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const locale = localeFromSegment((await params).lang);
  if (!locale) notFound();
  return <HomePage locale={locale} />;
}
