import { MetadataRoute } from "next";
import { getSiteSettings } from "@/lib/site-settings";
import { SITE_URL } from "@/lib/seo-defaults";

export const dynamic = "force-dynamic";

export default async function robots(): Promise<MetadataRoute.Robots> {
  const siteSettings = await getSiteSettings();
  const isIndexable = true; // Force allowing search engine indexing

  if (!isIndexable) {
    return {
      rules: [{ userAgent: "*", disallow: "/" }],
    };
  }

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: [
          "/studio/",
          "/api/",
          "/admin/",
          "/_next/",
          "/static/",
        ],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}

