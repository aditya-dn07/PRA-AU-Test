import type { MetadataRoute } from "next";
import { getAllBlogs } from "@/lib/blogs";
import { getAllSEOPageSlugs } from "@/lib/seo-pages";
import { getSitemapSettings } from "@/lib/sitemap-sanity";
import { client } from "@/sanity/lib/client";
import { SITE_URL } from "@/lib/seo-defaults";
import { isAustralianProperty } from "@/lib/property-filters";

export const dynamic = "force-dynamic";

const staticPages: Record<string, string> = {
  "/": "homeSEOSettings",
  "/about": "aboutSEOSettings",
  "/meet-the-team": "teamSEOSettings",
  "/media": "mediaSEOSettings",
  "/properties": "propertiesSEOSettings",
  "/portfolio": "portfolioSEOSettings",
  "/blogs": "blogsSEOSettings",
  "/work-with-us": "workWithUsSEOSettings",
  "/resources": "resourcesSEOSettings",
  "/how-we-build": "howWeBuildSEOSettings",
  "/sell-your-land": "sellYourLandSEOSettings",
  "/investors": "investorsSEOSettings",
  "/faqs": "faqPageSEOSettings",
  "/accessibility": "accessibilitySEOSettings",
  "/warranties-guarantees": "warrantiesGuaranteesSEOSettings",
  "/legal": "legalSEOSettings",
  "/privacy-policy": "privacyPolicySEOSettings",
  "/contact-us": "contactUsSEOSettings",
};

const excludedPaths = new Set([
  "/thank-you", "/studio", "/structure", "/investment-properties-in-perth",
  "/properties-in-perth", "/townhouses-in-perth", "/new-developments-in-perth",
]);

type PageDocument = {
  _type: string;
  _updatedAt?: string;
  slug?: string;
  market?: string;
  robotsIndex?: string | null;
  hasSEO?: boolean;
  isPublished?: boolean;
};

function modifiedDate(value: unknown): string | undefined {
  return typeof value === "string" && !Number.isNaN(Date.parse(value)) ? value : undefined;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [settings, documents, blogs, seoSlugs] = await Promise.all([
    getSitemapSettings(),
    client.fetch<PageDocument[]>(`*[
      !(_id in path("drafts.**")) &&
      (_type in ["property", "blog", "seoAndOtherPages"] || _type in $staticTypes)
    ]{
      _type, _updatedAt, "slug": slug.current, market, isPublished,
      "hasSEO": defined(seoSettings) || defined(seo),
      "robotsIndex": coalesce(seoSettings.robotsIndex, seo.robotsIndex, robotsIndex)
    }`, { staticTypes: Object.values(staticPages) }, { next: { revalidate: 0 } }),
    getAllBlogs(),
    getAllSEOPageSlugs(),
  ]);
  const baseUrl = SITE_URL.replace(/\/+$/, "");
  const rows = Array.isArray(documents) ? documents : [];
  const australianPropertyPaths = new Set(
    rows.flatMap((doc) => doc._type === "property" && doc.slug &&
      isAustralianProperty({ slug: doc.slug, market: doc.market })
      ? [`/properties/${doc.slug}`]
      : [])
  );
  const entries = new Map<string, MetadataRoute.Sitemap[number]>();
  const noindex = new Set<string>();
  const documentPath = (doc: PageDocument): string | undefined => {
    if (doc._type === "property" && doc.slug) return `/properties/${doc.slug}`;
    if (doc._type === "blog" && doc.slug) return `/blogs/${doc.slug}`;
    if (doc._type === "seoAndOtherPages" && doc.slug) return `/${doc.slug}`;
    return Object.keys(staticPages).find((route) => staticPages[route] === doc._type);
  };
  for (const doc of rows) {
    const route = documentPath(doc);
    const usesSEO = doc.hasSEO || Object.values(staticPages).includes(doc._type);
    const isNoindex = usesSEO && doc.robotsIndex !== "index";
    if (route && (isNoindex || doc.isPublished === false)) noindex.add(route);
  }
  const add = (route: string, options: Partial<MetadataRoute.Sitemap[number]> = {}) => {
    let url: URL;
    try { url = new URL(route, baseUrl); } catch { return; }
    if (url.origin !== new URL(baseUrl).origin) return;
    const pathname = url.pathname.replace(/\/+$/, "") || "/";
    if (excludedPaths.has(pathname) || noindex.has(pathname) || /^\/(api|structure|studio)(\/|$)/.test(pathname)) return;
    if (pathname.startsWith("/properties/") && !australianPropertyPaths.has(pathname)) return;
    const canonical = pathname === "/" ? baseUrl : `${baseUrl}${pathname}`;
    const lastModified = modifiedDate(options.lastModified);
    entries.set(pathname, {
      ...entries.get(pathname), ...options, url: canonical,
      ...(lastModified ? { lastModified } : {}),
    });
  };
  for (const route of Object.keys(staticPages)) add(route, { priority: route === "/" ? 1 : 0.7 });
  for (const page of settings?.staticPages || []) {
    if (page.enabled !== false && page.url) add(page.url, {
      priority: page.priority ?? 0.7,
      changeFrequency: page.changeFrequency as MetadataRoute.Sitemap[number]["changeFrequency"],
      ...(modifiedDate(page.lastModified) ? { lastModified: page.lastModified } : {}),
    });
  }
  for (const route of australianPropertyPaths) add(route, { priority: settings?.propertyPriority ?? 0.8 });
  for (const blog of blogs) if (blog.slug) add(`/blogs/${blog.slug}`, { priority: settings?.blogPriority ?? 0.7 });
  for (const slug of seoSlugs) if (slug) add(`/${slug}`, { priority: settings?.seoPriority ?? 0.6 });
  for (const doc of rows) {
    const route = documentPath(doc);
    if (route) add(route, modifiedDate(doc._updatedAt) ? { lastModified: doc._updatedAt } : {});
  }
  return [...entries.values()];
}
