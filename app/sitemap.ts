import { MetadataRoute } from "next";
import { getAllBlogs } from "@/lib/blogs";
import { getAllSEOPageSlugs } from "@/lib/seo-pages";
import { client } from "@/sanity/lib/client";
import propertiesData from "@/data/properties.json";

const baseUrl = "https://pradevelopments.com.au";

// Helper function to get all property slugs
async function getAllPropertySlugs(): Promise<string[]> {
  try {
    // Try to fetch from Sanity first
    const sanityProperties = await client.fetch<Array<{ slug: string }>>(
      `*[_type == "property" && defined(slug.current)]{
        "slug": slug.current
      }`
    );
    
    if (sanityProperties && sanityProperties.length > 0) {
      return sanityProperties
        .map((p) => p.slug)
        .filter((slug): slug is string => typeof slug === "string" && slug.length > 0);
    }
    
    // Fallback to JSON if Sanity has no data
    const jsonProperties = (propertiesData as { properties: Array<{ title: string }> }).properties || [];
    return jsonProperties.map((p) => 
      p.title.toLowerCase().replace(/\s+/g, "-").replace(/,/g, "")
    );
  } catch (error) {
    console.error("Error fetching property slugs:", error);
    // Fallback to JSON on error
    const jsonProperties = (propertiesData as { properties: Array<{ title: string }> }).properties || [];
    return jsonProperties.map((p) => 
      p.title.toLowerCase().replace(/\s+/g, "-").replace(/,/g, "")
    );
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
    {
      url: `${baseUrl}/2-bedroom-houses-in-christchurch`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/investment-properties-in-christchurch`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/new-build-homes-in-christchurch`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/new-developments-in-christchurch`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/off-the-plan-properties-in-christchurch`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/townhouses-in-christchurch`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
  ];

  // Dynamic routes - Properties
  const propertySlugs = await getAllPropertySlugs();
  const propertyRoutes: MetadataRoute.Sitemap = propertySlugs.map((slug) => ({
    url: `${baseUrl}/properties/${slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  // Dynamic routes - Blogs
  const blogs = await getAllBlogs();
  const blogRoutes: MetadataRoute.Sitemap = blogs.map((blog) => ({
    url: `${baseUrl}/blogs/${blog.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  // Dynamic routes - SEO Pages
  const seoPageSlugs = await getAllSEOPageSlugs();
  const seoPageRoutes: MetadataRoute.Sitemap = seoPageSlugs.map((slug) => ({
    url: `${baseUrl}/${slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...staticRoutes, ...propertyRoutes, ...blogRoutes, ...seoPageRoutes];
}

