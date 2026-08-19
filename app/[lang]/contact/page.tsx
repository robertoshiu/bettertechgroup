import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ContactPage from "@/components/pages/ContactPage";
import { getContent } from "@/content";
import { fmt, localeFromSegment } from "@/lib/i18n";
import { pageMetadata } from "@/lib/page-metadata";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const locale = localeFromSegment((await params).lang);
  if (!locale) return {};
  const { site, ui } = getContent(locale);
  return pageMetadata(locale, "/contact", {
    title: ui.contact.metaTitle,
    description: fmt(ui.contact.metaDescription, { address: site.address }),
  });
}

export default async function Page({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const locale = localeFromSegment((await params).lang);
  if (!locale) notFound();
  return <ContactPage locale={locale} />;
}
