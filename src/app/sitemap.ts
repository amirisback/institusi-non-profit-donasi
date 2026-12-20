import type { MetadataRoute } from "next";
import { seoConfig } from "@/lib/seo";
import programsData from "@/data/programs.json";

const staticRoutes = [
  "",
  "/profil",
  "/donasi",
  "/transparansi",
  "/pengumuman",
  "/pendaftaran",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const staticEntries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${seoConfig.siteUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" || route === "/donasi" ? "daily" : "weekly",
    priority: route === "" ? 1 : route === "/donasi" ? 0.9 : 0.8,
  }));

  const programEntries: MetadataRoute.Sitemap = programsData.map((program) => ({
    url: `${seoConfig.siteUrl}/program/${program.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: 0.85,
  }));

  return [...staticEntries, ...programEntries];
}
