import type { MetadataRoute } from "next";
import { equipmentSlugs } from "@/content/types";
import { alternateLanguages, localeUrl, locales } from "@/lib/i18n";

export const dynamic = "force-static";

const paths = [
  "/",
  "/about",
  "/equipment",
  "/ai",
  "/services",
  "/ar-vr",
  "/contact",
  ...equipmentSlugs.map((slug) => `/equipment/${slug}`),
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return locales.flatMap((locale) =>
    paths.map((path) => ({
      // trailingSlash: true — URL 需與實際輸出的 /path/ 一致
      url: localeUrl(locale, path),
      lastModified,
      changeFrequency:
        path === "/" ? ("weekly" as const) : ("monthly" as const),
      priority: path === "/" ? 1 : path.startsWith("/equipment/") ? 0.7 : 0.8,
      alternates: { languages: alternateLanguages(path) },
    })),
  );
}
