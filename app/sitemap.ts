import { MetadataRoute } from "next";
import { getAllBlogs } from "@/lib/blogs";
import { getAllSEOPageSlugs } from "@/lib/seo-pages";
import { client } from "@/sanity/lib/client";
import propertiesData from "@/data/properties.json";

// Canonical non-www base; sitemap must list non-www URLs only (www traffic 301'd by middleware)
const baseUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/^https:\/\/www\./, "https://") ??
  "https://pradevelopments.com.au";

// Helper function to get all property slugs (deduplicated)
async function getAllPropertySlugs(): Promise<string[]> {
  try {
    // Try to fetch from Sanity first
    const sanityProperties = await client.fetch<Array<{ slug: string }>>(
      `*[_type == "property" && defined(slug.current)]{
        "slug": slug.current
      }`
    );

    if (sanityProperties && sanityProperties.length > 0) {
      const slugs = sanityProperties
        .map((p) => p.slug)
        .filter((slug): slug is string => typeof slug === "string" && slug.length > 0);
      return [...new Set(slugs)];
    }

    // Fallback to JSON if Sanity has no data
    const jsonProperties = (propertiesData as { properties: Array<{ title: string }> }).properties || [];
    const slugs = jsonProperties.map((p) =>
      p.title.toLowerCase().replace(/\s+/g, "-").replace(/,/g, "")
    );
    return [...new Set(slugs)];
  } catch (error) {
    console.error("Error fetching property slugs:", error);
    // Fallback to JSON on error
    const jsonProperties = (propertiesData as { properties: Array<{ title: string }> }).properties || [];
    const slugs = jsonProperties.map((p) =>
      p.title.toLowerCase().replace(/\s+/g, "-").replace(/,/g, "")
    );
    return [...new Set(slugs)];
  }
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // Static routes
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 1,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/properties`,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/portfolio`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/work-with-us`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/resources`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/how-we-build`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/sell-your-land`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/contact-us`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/blogs`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/media`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${baseUrl}/meet-the-team`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/warranties-guarantees`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
  ];

  // Dynamic routes - Properties (slugs already deduped in getAllPropertySlugs)
  const propertySlugs = await getAllPropertySlugs();
  const propertyRoutes: MetadataRoute.Sitemap = propertySlugs.map((slug) => ({
    url: `${baseUrl}/properties/${slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  // Dynamic routes - Blogs (deduplicate by normalized URL; normalize slug to avoid duplicates from Sanity)
  const blogs = await getAllBlogs();
  const blogUrls = new Set<string>();
  const blogRoutes: MetadataRoute.Sitemap = blogs
    .filter((blog) => {
      const slug = typeof blog.slug === "string" ? blog.slug.trim() : "";
      if (!slug) return false;
      const url = `${baseUrl}/blogs/${slug}`;
      if (blogUrls.has(url)) return false;
      blogUrls.add(url);
      return true;
    })
    .map((blog) => {
      const slug = typeof blog.slug === "string" ? blog.slug.trim() : "";
      return {
        url: `${baseUrl}/blogs/${slug}`,
        lastModified: new Date(),
        changeFrequency: "monthly" as const,
        priority: 0.7,
      };
    });

  // Dynamic routes - SEO Pages (deduplicate by slug, exclude static pathnames)
  const staticPathnames = new Set(
    staticRoutes.map((r) => r.url.replace(baseUrl, "").replace(/^\//, "") || "index")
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
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    }));

  // Final deduplication: ensure each URL appears exactly once in the sitemap
  const allEntries = [
    ...staticRoutes,
    ...propertyRoutes,
    ...blogRoutes,
    ...seoPageRoutes,
  ];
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

