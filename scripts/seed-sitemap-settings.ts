import { config } from "dotenv";
import { resolve } from "path";
import { createClient, type SanityClient } from "@sanity/client";

config({ path: resolve(process.cwd(), ".env.local") });
config({ path: resolve(process.cwd(), ".env") });

const DOCUMENT_ID = "sitemap-settings";

const DEFAULT_STATIC_PAGES = [
  { url: "/", priority: 1, changeFrequency: "daily", enabled: true },
  { url: "/about", priority: 0.8, changeFrequency: "monthly", enabled: true },
  { url: "/properties", priority: 0.9, changeFrequency: "daily", enabled: true },
  { url: "/portfolio", priority: 0.8, changeFrequency: "monthly", enabled: true },
  { url: "/work-with-us", priority: 0.7, changeFrequency: "monthly", enabled: true },
  { url: "/resources", priority: 0.7, changeFrequency: "monthly", enabled: true },
  { url: "/how-we-build", priority: 0.7, changeFrequency: "monthly", enabled: true },
  { url: "/sell-your-land", priority: 0.7, changeFrequency: "monthly", enabled: true },
  { url: "/contact-us", priority: 0.8, changeFrequency: "monthly", enabled: true },
  { url: "/blogs", priority: 0.8, changeFrequency: "weekly", enabled: true },
  { url: "/media", priority: 0.6, changeFrequency: "monthly", enabled: true },
  { url: "/meet-the-team", priority: 0.7, changeFrequency: "monthly", enabled: true },
  { url: "/warranties-guarantees", priority: 0.7, changeFrequency: "monthly", enabled: true },
];

function getClient(): SanityClient {
  const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
  const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
  const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2024-01-01";
  const token = process.env.SANITY_API_TOKEN;

  if (!projectId) {
    throw new Error("NEXT_PUBLIC_SANITY_PROJECT_ID is required");
  }
  if (!token) {
    throw new Error("SANITY_API_TOKEN is required for seeding.");
  }

  return createClient({
    projectId,
    dataset,
    apiVersion,
    useCdn: false,
    token,
  });
}

async function main() {
  const client = getClient();

  const doc = {
    _id: DOCUMENT_ID,
    _type: "sitemapSettings",
    staticPages: DEFAULT_STATIC_PAGES.map((p) => ({
      _type: "staticPage",
      _key:
        (p.url || "/").replace(/\//g, "_").replace(/^_/, "root") || "root",
      url: p.url,
      priority: p.priority,
      changeFrequency: p.changeFrequency,
      enabled: p.enabled !== false,
    })),
    propertyBasePath: "/properties",
    propertyPriority: 0.8,
    propertyChangeFrequency: "weekly",
    blogBasePath: "/blogs",
    blogPriority: 0.7,
    blogChangeFrequency: "monthly",
    seoPriority: 0.6,
    seoChangeFrequency: "monthly",
  };

  await client.createOrReplace(doc);
  console.log(`Seeded sitemap settings (${DOCUMENT_ID}).`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
