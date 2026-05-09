import { client } from "@/sanity/lib/client";

const fetchOpts = { next: { revalidate: 0 } } as const;

export type SitemapSettingsDoc = {
  _id?: string;
  baseUrl?: string;
  staticPages?: Array<{
    url?: string;
    priority?: number;
    changeFrequency?: string;
    lastModified?: string;
    enabled?: boolean;
  }>;
  propertyBasePath?: string;
  propertyPriority?: number;
  propertyChangeFrequency?: string;
  blogBasePath?: string;
  blogPriority?: number;
  blogChangeFrequency?: string;
  seoPriority?: number;
  seoChangeFrequency?: string;
} | null;

export async function getSitemapSettings(): Promise<SitemapSettingsDoc> {
  try {
    const query = `*[_type == "sitemapSettings"][0] {
      _id,
      baseUrl,
      staticPages[] {
        url,
        priority,
        changeFrequency,
        lastModified,
        enabled
      },
      propertyBasePath,
      propertyPriority,
      propertyChangeFrequency,
      blogBasePath,
      blogPriority,
      blogChangeFrequency,
      seoPriority,
      seoChangeFrequency
    }`;
    const data = await client.fetch<SitemapSettingsDoc>(query, {}, fetchOpts);
    return data;
  } catch (error) {
    console.error("Error fetching sitemap settings from Sanity:", error);
    return null;
  }
}
