import { MetadataRoute } from "next";
import { getSiteSettings } from "@/lib/site-settings";

export const dynamic = "force-dynamic";

// Canonical non-www base URL (strip www if env is set to www)
const baseUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://pradevelopments.com.au"
).replace(/^https:\/\/www\./, "https://");

export default async function robots(): Promise<MetadataRoute.Robots> {
  const siteSettings = await getSiteSettings();
  const isIndexable =
    siteSettings?.searchEngineVisibility?.includes("index") ?? false;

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
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}

