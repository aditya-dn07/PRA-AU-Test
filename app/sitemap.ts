import type { MetadataRoute } from "next";

import { getAllBlogs } from "@/lib/blogs";
import { getAllSEOPageSlugs } from "@/lib/seo-pages";
import { getSitemapSettings } from "@/lib/sitemap-sanity";
import { client } from "@/sanity/lib/client";
import propertiesData from "@/data/properties.json";

export const dynamic = "force-dynamic";

function normalizeSiteBase(url: string): string {
  const trimmed = url.trim().replace(/\/+$/, "");
  return trimmed.replace(/^https:\/\/www\./i, "https://");
}

function resolveBaseUrl(sanityBase: string | null | undefined): string {
  const trimmed =
    typeof sanityBase === "string" && sanityBase.trim() !== ""
      ? normalizeSiteBase(sanityBase)
      : null;

  const fromEnv =
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/^https:\/\/www\./i, "https://")?.replace(
      /\/+$/,
      ""
    ) ??
    process.env.WEBSITE_URL?.replace(/\/+$/, "") ??
    (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : null);

  return normalizeSiteBase(
    trimmed ||
    fromEnv ||
    (process.env.NODE_ENV === "development"
      ? "http://localhost:3000"
      : "https://pradevelopments.com.au")
  );
}

function normalizeRoutePrefix(path: string | undefined, fallback: string): string {
  const raw = (path ?? fallback).trim() || fallback;
  const withSlash = raw.startsWith("/") ? raw : `/${raw}`;
  return withSlash.replace(/\/+$/, "") || fallback;
}

async function getAllPropertySlugs(): Promise<string[]> {
  try {
    const sanityProperties = await client.fetch<Array<{ slug: string }>>(
      `*[_type == "property" && defined(slug.current)]{
        "slug": slug.current
      }`,
      {},
      { next: { revalidate: 0 } }
    );

    if (sanityProperties && sanityProperties.length > 0) {
      const slugs = sanityProperties
        .map((p) => p.slug)
        .filter((slug): slug is string => typeof slug === "string" && slug.length > 0);
      return [...new Set(slugs)];
    }

    const jsonProperties =
      (propertiesData as { properties: Array<{ title: string }> }).properties || [];
    const slugs = jsonProperties.map((p) =>
      p.title.toLowerCase().replace(/\s+/g, "-").replace(/,/g, "")
    );
    return [...new Set(slugs)];
  } catch (error) {
    console.error("Error fetching property slugs:", error);
    const jsonProperties =
      (propertiesData as { properties: Array<{ title: string }> }).properties || [];
    const slugs = jsonProperties.map((p) =>
      p.title.toLowerCase().replace(/\s+/g, "-").replace(/,/g, "")
    );
    return [...new Set(slugs)];
  }
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const sitemapSettings = await getSitemapSettings();
  const baseUrl = resolveBaseUrl(sitemapSettings?.baseUrl);

  const nowIso = new Date().toISOString();

  // Static URLs come only from `staticPages` in Sanity (no hardcoded fallback).
  const staticPages = Array.isArray(sitemapSettings?.staticPages)
    ? sitemapSettings.staticPages.filter(
      (page: { enabled?: boolean }) => page.enabled !== false
    )
    : [];

  const staticRoutes: MetadataRoute.Sitemap = staticPages.map((page: Record<string, unknown>) => {
    const route = typeof page.url === "string" ? page.url : "";
    const priority =
      typeof page.priority === "number" ? page.priority : 0.7;
    const changeFrequency =
      (page.changeFrequency as MetadataRoute.Sitemap[number]["changeFrequency"]) ??
      "monthly";
    return {
      url: `${baseUrl}${route}`,
      lastModified: nowIso,
      changeFrequency,
      priority,
    };
  });

  const propertySlugs = await getAllPropertySlugs();
  const propertyBase = normalizeRoutePrefix(
    sitemapSettings?.propertyBasePath,
    "/properties"
  );
  const propertyPriority = sitemapSettings?.propertyPriority ?? 0.8;
  const propertyChangeFrequency =
    (sitemapSettings?.propertyChangeFrequency as MetadataRoute.Sitemap[number]["changeFrequency"]) ??
    "weekly";

  const propertyRoutes: MetadataRoute.Sitemap = propertySlugs.map((slug) => ({
    url: `${baseUrl}${propertyBase}/${slug}`,
    lastModified: nowIso,
    changeFrequency: propertyChangeFrequency,
    priority: propertyPriority,
  }));

  const blogs = await getAllBlogs();
  const blogBase = normalizeRoutePrefix(sitemapSettings?.blogBasePath, "/blogs");
  const blogPriority = sitemapSettings?.blogPriority ?? 0.7;
  const blogChangeFrequency =
    (sitemapSettings?.blogChangeFrequency as MetadataRoute.Sitemap[number]["changeFrequency"]) ??
    "monthly";

  const blogUrls = new Set<string>();
  const blogRoutes: MetadataRoute.Sitemap = blogs
    .filter((blog) => {
      const slug = typeof blog.slug === "string" ? blog.slug.trim() : "";
      if (!slug) return false;
      const url = `${baseUrl}${blogBase}/${slug}`;
      if (blogUrls.has(url)) return false;
      blogUrls.add(url);
      return true;
    })
    .map((blog) => {
      const slug = typeof blog.slug === "string" ? blog.slug.trim() : "";
      return {
        url: `${baseUrl}${blogBase}/${slug}`,
        lastModified: nowIso,
        changeFrequency: blogChangeFrequency,
        priority: blogPriority,
      };
    });

  const seoPriority = sitemapSettings?.seoPriority ?? 0.6;
  const seoChangeFrequency =
    (sitemapSettings?.seoChangeFrequency as MetadataRoute.Sitemap[number]["changeFrequency"]) ??
    "monthly";

  const staticPathnames = new Set(
    staticRoutes.map(
      (r) => r.url.replace(baseUrl, "").replace(/^\//, "") || "index"
    )
  );
  const seoPageSlugs = await getAllSEOPageSlugs();
  const seoUrls = new Set<string>();
  const seoPageRoutes: MetadataRoute.Sitemap = seoPageSlugs
    .filter((slug): slug is string => typeof slug === "string" && slug.length > 0)
    .filter((slug) => {
      if (staticPathnames.has(slug)) return false;
      const url = `${baseUrl}/${slug}`;
      if (seoUrls.has(url)) return false;
      seoUrls.add(url);
      return true;
    })
    .map((slug) => ({
      url: `${baseUrl}/${slug}`,
      lastModified: nowIso,
      changeFrequency: seoChangeFrequency,
      priority: seoPriority,
    }));

  const allEntries = [...staticRoutes, ...propertyRoutes, ...blogRoutes, ...seoPageRoutes];
  const seenUrls = new Set<string>();
  const deduped: MetadataRoute.Sitemap = [];
  for (const entry of allEntries) {
    const url = entry.url?.toString?.() ?? String(entry.url);
    if (!url || seenUrls.has(url)) continue;
    seenUrls.add(url);
    deduped.push(entry);
  }

  return deduped;
}
