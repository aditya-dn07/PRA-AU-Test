import { client } from "@/sanity/lib/client";
import { getSanityImageUrl } from "./sanity-image";
import type { Metadata } from "next";

export interface PageSEOSettings {
  metaTitle?: string;
  metaDescription?: string;
  canonicalUrl?: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: {
    asset?: {
      _id?: string;
      _ref?: string;
      url?: string;
    };
    alt?: string;
  };
  ogImageAltText?: string;
  twitterCardType?: string;
  twitterSite?: string;
  twitterCreator?: string;
  robotsIndex?: string;
  robotsFollow?: string;
  structuredData?: string;
}

/**
 * Fetch page SEO settings from Sanity by schema type name
 */
export async function getPageSEOSettings(
  schemaType: string
): Promise<PageSEOSettings | null> {
  try {
    const query = `*[_type == "${schemaType}" && _id == "${schemaType}"][0]{
      metaTitle,
      metaDescription,
      canonicalUrl,
      ogTitle,
      ogDescription,
      ogImage{
        asset->{
          _id,
          _ref,
          url
        },
        alt
      },
      ogImageAltText,
      twitterCardType,
      twitterSite,
      twitterCreator,
      robotsIndex,
      robotsFollow,
      structuredData
    }`;

    const data = await client.fetch<PageSEOSettings>(query);
    return data;
  } catch (error) {
    console.error(`Error fetching ${schemaType}:`, error);
    return null;
  }
}

/**
 * Convert page SEO settings to Next.js Metadata format
 */
export function convertSEOSettingsToMetadata(
  seoSettings: PageSEOSettings | null,
  fallbackTitle?: string,
  fallbackDescription?: string
): Metadata {
  const title = seoSettings?.metaTitle || fallbackTitle;
  const description = seoSettings?.metaDescription || fallbackDescription;
  const ogImageUrl = seoSettings?.ogImage
    ? getSanityImageUrl(seoSettings.ogImage)
    : undefined;
  const ogImageAlt = seoSettings?.ogImageAltText || seoSettings?.ogImage?.alt || title;

  // Get base URL
  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL || "https://pradevelopments.com.au";

  return {
    title: title || undefined,
    description: description || undefined,
    alternates: seoSettings?.canonicalUrl
      ? {
          canonical: seoSettings.canonicalUrl,
        }
      : undefined,
    robots: {
      index:
        seoSettings?.robotsIndex === "index" ||
        seoSettings?.robotsIndex === undefined,
      follow:
        seoSettings?.robotsFollow === "follow" ||
        seoSettings?.robotsFollow === undefined,
    },
    openGraph: {
      title: seoSettings?.ogTitle || title || undefined,
      description: seoSettings?.ogDescription || description || undefined,
      images: ogImageUrl
        ? [
            {
              url: ogImageUrl,
              alt: ogImageAlt || title || undefined,
            },
          ]
        : undefined,
      url: seoSettings?.canonicalUrl || baseUrl,
      type: "website",
    },
    twitter: {
      card:
        (seoSettings?.twitterCardType as "summary" | "summary_large_image" | "app" | "player") ||
        "summary_large_image",
      title: seoSettings?.ogTitle || title || undefined,
      description: seoSettings?.ogDescription || description || undefined,
      images: ogImageUrl ? [ogImageUrl] : undefined,
      site: seoSettings?.twitterSite || undefined,
      creator: seoSettings?.twitterCreator || undefined,
    },
  };
}

