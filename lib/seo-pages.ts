import { client } from "@/sanity/lib/client";
import type { PortableTextBlock } from "sanity";
import { getSanityImageUrl } from "@/lib/sanity-image";
import type { Metadata } from "next";

export interface SEOBannerSection {
  title?: string;
  heading?: string;
  backgroundImage?: {
    asset?: {
      _id?: string;
      _ref?: string;
      url?: string;
    };
  };
}

export interface SEOBoldVisionSection {
  heading?: string;
  text?: string;
}

export interface SEOLivingInCCSection {
  showSection?: boolean;
  smallHeading?: string;
  mainHeading?: string;
  bodyText?: PortableTextBlock[] | null;
  displayType?: "image" | "map";
  image?: {
    asset?: {
      _id?: string;
      _ref?: string;
      url?: string;
    };
  };
  imageAlt?: string;
  mapIframeUrl?: string;
}

export interface SEOWhyBuyCard {
  title?: string;
  description?: string;
  image?: {
    asset?: {
      _id?: string;
      _ref?: string;
      url?: string;
    };
  };
  imageAlt?: string;
}

export interface SEOWhyBuySection {
  showSection?: boolean;
  heading?: string;
  subHeading?: string;
  introText?: PortableTextBlock[] | null;
  cards?: SEOWhyBuyCard[];
}

export interface SEOFAQSection {
  faqType?: "predefined" | "custom";
  pageIdentifier?: string;
  customTitle?: string;
  customQuestions?: Array<{
    id: number;
    question: string;
    answer: string;
  }>;
}

export interface SEOPropertiesSection {
  smallHeading?: string;
  mainHeading?: string;
}

export interface SEOContactUsImage {
  image?: {
    asset?: {
      _id?: string;
      _ref?: string;
      url?: string;
    };
  };
  direction?: string;
}

export interface SEOContactUsSection {
  smallHeading?: string;
  heading?: string;
  email?: string;
  phone?: string;
  images?: SEOContactUsImage[];
}

export interface SEOGetInTouchSection {
  heading?: string;
  description?: PortableTextBlock[] | null;
}

export interface SEOStrengthsCard {
  title?: string;
  description?: string;
  icon?: string;
}

export interface SEOStrengthsSection {
  smallHeading?: string;
  mainHeading?: string;
  cards?: SEOStrengthsCard[];
}

export interface SEOPageData {
  _id: string;
  slug?: {
    current?: string;
  };
  seoSettings?: {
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
    keywords?: string[];
  };
  bannerSection?: SEOBannerSection;
  boldVisionSection?: SEOBoldVisionSection;
  livingInCCSection?: SEOLivingInCCSection;
  whyBuySection?: SEOWhyBuySection;
  faqSection?: SEOFAQSection;
  propertiesSection?: SEOPropertiesSection;
  contactUsSection?: SEOContactUsSection;
  getInTouchSection?: SEOGetInTouchSection;
  strengthsSection?: SEOStrengthsSection;
}

const SEO_PAGE_QUERY = `*[_type == "seoAndOtherPages" && slug.current == $slug][0]{
  _id,
  slug{
    current
  },
  seoSettings{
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
    structuredData,
    keywords
  },
  bannerSection{
    title,
    heading,
    backgroundImage{
      asset->{
        _id,
        _ref,
        url
      }
    }
  },
  boldVisionSection{
    heading,
    text
  },
  livingInCCSection{
    showSection,
    smallHeading,
    mainHeading,
    bodyText,
    displayType,
    image{
      asset->{
        _id,
        _ref,
        url
      }
    },
    imageAlt,
    mapIframeUrl
  },
  whyBuySection{
    showSection,
    heading,
    subHeading,
    introText,
    cards[]{
      title,
      description,
      image{
        asset->{
          _id,
          _ref,
          url
        }
      },
      imageAlt
    }
  },
  faqSection{
    faqType,
    pageIdentifier,
    customTitle,
    customQuestions[]{
      id,
      question,
      answer
    }
  },
  propertiesSection{
    smallHeading,
    mainHeading
  },
  contactUsSection{
    smallHeading,
    heading,
    email,
    phone,
    images[]{
      image{
        asset->{
          _id,
          _ref,
          url
        }
      },
      direction
    }
  },
  getInTouchSection{
    heading,
    description
  },
  strengthsSection{
    smallHeading,
    mainHeading,
    cards[]{
      title,
      description,
      icon
    }
  }
}`;

export async function getSEOPageBySlug(
  slug: string
): Promise<SEOPageData | null> {
  try {
    const data = await client.fetch<SEOPageData>(SEO_PAGE_QUERY, { slug });
    return data;
  } catch (error) {
    console.error(`Error fetching SEO page with slug ${slug}:`, error);
    return null;
  }
}

export async function getAllSEOPageSlugs(): Promise<string[]> {
  try {
    const slugs = await client.fetch<string[]>(
      `*[_type == "seoAndOtherPages" && defined(slug.current)].slug.current`
    );
    // Filter out any null, undefined, or non-string values
    return (slugs || []).filter(
      (slug): slug is string => typeof slug === "string" && slug.length > 0
    );
  } catch (error) {
    console.error("Error fetching SEO page slugs:", error);
    return [];
  }
}

export function convertSEOAndOtherPageToMetadata(
  pageData: SEOPageData | null,
  fallbackTitle?: string,
  fallbackDescription?: string
): Metadata {
  const seo = pageData?.seoSettings;
  const title = seo?.metaTitle || fallbackTitle;
  const description = seo?.metaDescription || fallbackDescription;
  const canonical = seo?.canonicalUrl;
  const ogTitle = seo?.ogTitle || title;
  const ogDescription = seo?.ogDescription || description;
  const ogImageUrl = seo?.ogImage ? getSanityImageUrl(seo.ogImage) : undefined;
  const ogImageAlt = seo?.ogImageAltText || seo?.ogImage?.alt || title;
  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL || "https://pradevelopments.co.nz";

  return {
    title: title || undefined,
    description: description || undefined,
    keywords: seo?.keywords?.filter(Boolean),
    alternates: canonical
      ? {
          canonical,
        }
      : undefined,
    robots: {
      index: seo?.robotsIndex === "index" || seo?.robotsIndex === undefined,
      follow: seo?.robotsFollow === "follow" || seo?.robotsFollow === undefined,
    },
    openGraph: {
      title: ogTitle || undefined,
      description: ogDescription || undefined,
      images: ogImageUrl
        ? [
            {
              url: ogImageUrl,
              alt: ogImageAlt || undefined,
            },
          ]
        : undefined,
      url: canonical || baseUrl,
      type: "website",
    },
    twitter: {
      card:
        (seo?.twitterCardType as
          | "summary"
          | "summary_large_image"
          | "app"
          | "player") || "summary_large_image",
      title: ogTitle || undefined,
      description: ogDescription || undefined,
      images: ogImageUrl ? [ogImageUrl] : undefined,
      site: seo?.twitterSite || undefined,
      creator: seo?.twitterCreator || undefined,
    },
  };
}
