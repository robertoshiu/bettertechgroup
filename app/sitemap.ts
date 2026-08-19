import type { MetadataRoute } from "next";
import { equipmentSegments } from "@/content/equipment";

const BASE = "https://robertoshiu.github.io/bettertechgroup";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["", "/about", "/equipment", "/ai", "/services", "/contact"];
  const equipmentRoutes = equipmentSegments.map((s) => `/equipment/${s.slug}`);
  return [...staticRoutes, ...equipmentRoutes].map((path) => ({
    url: `${BASE}${path}`,
    lastModified: new Date(),
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : path.startsWith("/equipment/") ? 0.7 : 0.8,
  }));
}
