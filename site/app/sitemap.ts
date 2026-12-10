import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { pages } from "@/lib/pages";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return pages.map((p) => ({ url: `${site.url}${p.path === "/" ? "" : p.path}`, lastModified: now, changeFrequency: "monthly", priority: p.path === "/" ? 1 : 0.7 }));
}
