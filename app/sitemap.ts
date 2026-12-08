import type { MetadataRoute } from "next";
import { DATA } from "@/lib/data/resume";
import { CERTIFICATES_DATA } from "@/lib/data/certificates";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = DATA.url;
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/`, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${baseUrl}/work`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/about`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/contact`, lastModified: now, changeFrequency: "yearly", priority: 0.6 },
  ];

  const projectRoutes: MetadataRoute.Sitemap = DATA.projects.map((p) => ({
    url: `${baseUrl}/projects/${p.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const experienceRoutes: MetadataRoute.Sitemap = DATA.work.map((w) => ({
    url: `${baseUrl}/experience/${w.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const awardRoutes: MetadataRoute.Sitemap = CERTIFICATES_DATA.map((c) => ({
    url: `${baseUrl}/awards/${c.slug}`,
    lastModified: now,
    changeFrequency: "yearly",
    priority: 0.6,
  }));

  return [...staticRoutes, ...projectRoutes, ...experienceRoutes, ...awardRoutes];
}
