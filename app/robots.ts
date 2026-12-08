import type { MetadataRoute } from "next";
import { DATA } from "@/lib/data/resume";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: "/blog",
    },
    sitemap: `${DATA.url}/sitemap.xml`,
    host: DATA.url,
  };
}
