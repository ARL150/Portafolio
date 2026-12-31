import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const alternates = { languages: { es: siteUrl, en: `${siteUrl}/en` } };
  const lastModified = new Date("2026-12-31");
  return [
    { url: siteUrl, lastModified, priority: 1, alternates },
    { url: `${siteUrl}/en`, lastModified, priority: 0.9, alternates },
  ];
}
