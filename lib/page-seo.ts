import { client } from "@/sanity/lib/client";
import { getSanityImageUrl } from "./sanity-image";
import type { Metadata } from "next";
import {
  DEFAULT_SOCIAL_IMAGE,
  DEFAULT_TWITTER_SITE,
  SITE_URL,
} from "./seo-defaults";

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
  const socialImage = ogImageUrl
    ? {
        url: ogImageUrl,
        alt: ogImageAlt || title || DEFAULT_SOCIAL_IMAGE.alt,
      }
    : DEFAULT_SOCIAL_IMAGE;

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
      images: [socialImage],
      url: seoSettings?.canonicalUrl || SITE_URL,
      type: "website",
      siteName: "PRA Developments",
    },
    twitter: {
      card:
        (seoSettings?.twitterCardType as "summary" | "summary_large_image" | "app" | "player") ||
        "summary_large_image",
      title: seoSettings?.ogTitle || title || undefined,
      description: seoSettings?.ogDescription || description || undefined,
      images: [socialImage.url],
      site: seoSettings?.twitterSite || DEFAULT_TWITTER_SITE,
      creator: seoSettings?.twitterCreator || undefined,
    },
  };
}

