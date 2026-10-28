import { client } from "@/sanity/lib/client";
import type { PortableTextBlock } from "sanity";
import {
  DEFAULT_SOCIAL_IMAGE,
  DEFAULT_TWITTER_SITE,
  SITE_NAME,
  SITE_URL,
  canonicalUrl,
} from "./seo-defaults";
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
  subheading?: string;
  subheadingRich?: import("sanity").PortableTextBlock[];
  trustSignals?: string[];
  breadcrumbLabel?: string;
}

export interface SEOBoldVisionSection {
  heading?: string;
  text?: string;
  textRich?: import("sanity").PortableTextBlock[];
}

export interface SEOQuickAnswerSection {
  showSection?: boolean;
  smallHeading?: string;
  heading?: string;
  text?: string;
  textRich?: import("sanity").PortableTextBlock[];
}

export interface SEOWhyTownhousesSection {
  showSection?: boolean;
  smallHeading?: string;
  heading?: string;
  bodyText?: string;
  bodyTextRich?: import("sanity").PortableTextBlock[];
  benefitsLabel?: string;
  benefits?: string[];
  closingText?: string;
  closingTextRich?: import("sanity").PortableTextBlock[];
  ctaLabel?: string;
  ctaUrl?: string;
}

export interface SEOWhyTownhousesPopularitySection {
  showSection?: boolean;
  smallHeading?: string;
  heading?: string;
  bodyText?: string;
  bodyTextRich?: import("sanity").PortableTextBlock[];
  benefits?: string[];
  closingText?: string;
  closingTextRich?: import("sanity").PortableTextBlock[];
  ctaLabel?: string;
  ctaUrl?: string;
}

export interface SEOTypesOfTownhousesSection {
  showSection?: boolean;
  smallHeading?: string;
  heading?: string;
  bodyText?: string;
  bodyTextRich?: import("sanity").PortableTextBlock[];
  image?: {
    asset?: {
      _id?: string;
      _ref?: string;
      url?: string;
    };
  };
  items?: Array<{
    title?: string;
    description?: string;
  }>;
  ctaLabel?: string;
  ctaUrl?: string;
}

export interface SEOWhyBuyReadyMadeSection {
  showSection?: boolean;
  sectionTitle?: string;
  heading?: string;
  bodyText?: string;
  bodyTextRich?: import("sanity").PortableTextBlock[];
  features?: Array<{
    image?: {
      asset?: {
        _id?: string;
        _ref?: string;
        url?: string;
      };
    };
    title?: string;
    description?: string;
    icon?: string;
  }>;
}

export interface SEOTownhousesIdealForSection {
  showSection?: boolean;
  smallHeading?: string;
  mainHeading?: string;
  bodyText?: string;
  bodyTextRich?: import("sanity").PortableTextBlock[];
  cards?: Array<{
    title?: string;
    description?: string;
    icon?: string;
  }>;
  ctaLabel?: string;
  ctaUrl?: string;
}

export interface SEOTownhousesForYouSection {
  showSection?: boolean;
  smallHeading?: string;
  heading?: string;
  propertyRefs?: Array<{
    _id?: string;
    slug?: string;
    title?: string;
    status?: "for-sale" | "sold-out" | "coming-soon";
    mainImage?: {
      asset?: {
        _id?: string;
        _ref?: string;
        url?: string;
      };
    };
    specs?: { beds?: string; baths?: string; carparks?: string };
  }>;
}

export interface SEOCurrentTownhouseDevelopmentsSection {
  showSection?: boolean;
  smallHeading?: string;
  heading?: string;
  bodyText?: string;
  bodyTextRich?: import("sanity").PortableTextBlock[];
}

export interface SEOBuildingFeaturesSection {
  showSection?: boolean;
  sectionTitle?: string;
  heading?: string;
  subtitle?: string;
  subtitleRich?: import("sanity").PortableTextBlock[];
  features?: Array<{
    image?: {
      asset?: {
        _id?: string;
        _ref?: string;
        url?: string;
      };
    };
    title?: string;
    description?: string;
  }>;
}

export interface SEOStandardInclusionsSection {
  sectionLabel?: string;
  heading?: string;
  bullets?: string[];
  ctaText?: string;
  ctaLink?: string;
  rightSideImages?: Array<{
    asset?: {
      _id?: string;
      _ref?: string;
      url?: string;
    };
  }>;
}

export interface SEOLivingInCCSection {
  showSection?: boolean;
  smallHeading?: string;
  mainHeading?: string;
  bodyText?: PortableTextBlock[] | null;
  bodyTextRich?: import("sanity").PortableTextBlock[];
  listItems?: string[];
  closingText?: string;
  closingTextRich?: import("sanity").PortableTextBlock[];
  ctaLabel?: string;
  ctaUrl?: string;
  displayType?: "image" | "map";
  image?: {
    asset?: {
      _id?: string;
      _ref?: string;
      url?: string;
    };
  };
  image2?: {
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
  introTextRich?: import("sanity").PortableTextBlock[];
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
  answerRich?: import("sanity").PortableTextBlock[];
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

export interface SEOHomeownersInvestorsSection {
  showSection?: boolean;
  leftHeading?: string;
  leftSubheading?: string;
  leftBody?: string;
  leftBodyRich?: import("sanity").PortableTextBlock[];
  rightHeading?: string;
  rightSubheading?: string;
  rightBody?: string;
  rightBodyRich?: import("sanity").PortableTextBlock[];
}

export interface SEOOffPlanConfidenceSection {
  showSection?: boolean;
  smallHeading?: string;
  heading?: string;
  bodyText?: string;
  bodyTextRich?: import("sanity").PortableTextBlock[];
  listTitle?: string;
  listItems?: string[];
  ctaLabel?: string;
  ctaUrl?: string;
  image?: {
    asset?: {
      _id?: string;
      _ref?: string;
      url?: string;
    };
  };
  imageAlt?: string;
}

export interface SEOBuyingProcessStep {
  title?: string;
  description?: string;
}

export interface SEOBuyingProcessSection {
  showSection?: boolean;
  sectionLabel?: string;
  heading?: string;
  steps?: SEOBuyingProcessStep[];
}

export interface SEOHowWeWorkSection {
  showSection?: boolean;
  sectionLabel?: string;
  heading?: string;
  steps?: SEOBuyingProcessStep[];
}

export interface SEOWhatMakesPRADifferentSection {
  showSection?: boolean;
  smallHeading?: string;
  mainHeading?: string;
  bodyText?: string;
  bodyTextRich?: import("sanity").PortableTextBlock[];
  cards?: Array<{
    title?: string;
    description?: string;
    icon?: string;
  }>;
  ctaLabel?: string;
  ctaUrl?: string;
}

export interface SEOFinalCtaSection {
  showSection?: boolean;
  heading?: string;
  content?: string;
  contentRich?: import("sanity").PortableTextBlock[];
  primaryCtaText?: string;
  primaryCtaLink?: string;
  secondaryCtaText?: string;
  secondaryCtaLink?: string;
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
  ctaLabel?: string;
  ctaUrl?: string;
}

export type SEOPageVariant = "developer" | "forSale";

export interface SEOPageData {
  _id: string;
  slug?: {
    current?: string;
  };
  pageVariant?: SEOPageVariant;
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
  quickAnswerSection?: SEOQuickAnswerSection;
  whyTownhousesSection?: SEOWhyTownhousesSection;
  whyTownhousesPopularitySection?: SEOWhyTownhousesPopularitySection;
  typesOfTownhousesSection?: SEOTypesOfTownhousesSection;
  whyBuyReadyMadeSection?: SEOWhyBuyReadyMadeSection;
  townhousesForYouSection?: SEOTownhousesForYouSection;
  townhousesIdealForSection?: SEOTownhousesIdealForSection;
  buildingFeaturesSection?: SEOBuildingFeaturesSection;
  standardInclusionsSection?: SEOStandardInclusionsSection;
  currentTownhouseDevelopmentsSection?: SEOCurrentTownhouseDevelopmentsSection;
  boldVisionSection?: SEOBoldVisionSection;
  livingInCCSection?: SEOLivingInCCSection;
  whyBuySection?: SEOWhyBuySection;
  faqSection?: SEOFAQSection;
  propertiesSection?: SEOPropertiesSection;
  contactUsSection?: SEOContactUsSection;
  homeownersInvestorsSection?: SEOHomeownersInvestorsSection;
  offPlanConfidenceSection?: SEOOffPlanConfidenceSection;
  buyingProcessSection?: SEOBuyingProcessSection;
  howWeWorkSection?: SEOHowWeWorkSection;
  whatMakesPRADifferentSection?: SEOWhatMakesPRADifferentSection;
  finalCtaSection?: SEOFinalCtaSection;
  getInTouchSection?: SEOGetInTouchSection;
  strengthsSection?: SEOStrengthsSection;
}

const SEO_PAGE_QUERY = `*[_type == "seoAndOtherPages" && slug.current == $slug][0]{
  _id,
  slug{
    current
  },
  pageVariant,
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
    },
    subheading,
    trustSignals,
    breadcrumbLabel
  },
  quickAnswerSection{
    showSection,
    smallHeading,
    heading,
    text
  },
  whyTownhousesSection{
    showSection,
    smallHeading,
    heading,
    bodyText,
    benefitsLabel,
    benefits,
    closingText,
    ctaLabel,
    ctaUrl
  },
  whyTownhousesPopularitySection{
    showSection,
    smallHeading,
    heading,
    bodyText,
    benefits,
    closingText,
    ctaLabel,
    ctaUrl
  },
  typesOfTownhousesSection{
    showSection,
    smallHeading,
    heading,
    bodyText,
    image{
      asset->{
        _id,
        _ref,
        url
      }
    },
    items[]{
      title,
      description
    },
    ctaLabel,
    ctaUrl
  },
  whyBuyReadyMadeSection{
    showSection,
    sectionTitle,
    heading,
    bodyText,
    features[]{
      image{
        asset->{
          _id,
          _ref,
          url
        }
      },
      title,
      description
    }
  },
  townhousesForYouSection{
    showSection,
    smallHeading,
    heading,
    propertyRefs[]->{
      _id,
      "slug": slug.current,
      "title": bannerSection.title,
      "status": propertyDetails.status,
      "mainImage": propertyDetails.mainImage{
        asset->{
          _id,
          _ref,
          url
        }
      },
      "specs": propertyDetails.specs
    }
  },
  townhousesIdealForSection{
    showSection,
    smallHeading,
    mainHeading,
    bodyText,
    cards[]{
      title,
      description,
      icon
    },
    ctaLabel,
    ctaUrl
  },
  buildingFeaturesSection{
    showSection,
    sectionTitle,
    heading,
    subtitle,
    features[]{
      image{
        asset->{
          _id,
          _ref,
          url
        }
      },
      title,
      description
    }
  },
  standardInclusionsSection{
    sectionLabel,
    heading,
    bullets,
    ctaText,
    ctaLink,
    rightSideImages[]{
      asset->{
        _id,
        _ref,
        url
      }
    }
  },
  currentTownhouseDevelopmentsSection{
    showSection,
    smallHeading,
    heading,
    bodyText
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
    listItems,
    closingText,
    ctaLabel,
    ctaUrl,
    displayType,
    image{
      asset->{
        _id,
        _ref,
        url
      }
    },
    image2{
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
  homeownersInvestorsSection{
    showSection,
    leftHeading,
    leftSubheading,
    leftBody,
    rightHeading,
    rightSubheading,
    rightBody
  },
  offPlanConfidenceSection{
    showSection,
    smallHeading,
    heading,
    bodyText,
    listTitle,
    listItems,
    ctaLabel,
    ctaUrl,
    image{
      asset->{
        _id,
        _ref,
        url
      }
    },
    imageAlt
  },
  buyingProcessSection{
    showSection,
    sectionLabel,
    heading,
    steps[]{
      title,
      description
    }
  },
  howWeWorkSection{
    showSection,
    sectionLabel,
    heading,
    steps[]{
      title,
      description
    }
  },
  whatMakesPRADifferentSection{
    showSection,
    smallHeading,
    mainHeading,
    bodyText,
    cards[]{
      title,
      description,
      icon
    },
    ctaLabel,
    ctaUrl
  },
  finalCtaSection{
    showSection,
    heading,
    content,
    primaryCtaText,
    primaryCtaLink,
    secondaryCtaText,
    secondaryCtaLink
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
    },
    ctaLabel,
    ctaUrl
  }
}`;

export async function getSEOPageBySlug(
  slug: string
): Promise<SEOPageData | null> {
  try {
    const data = await client.fetch<SEOPageData>(
      SEO_PAGE_QUERY,
      { slug },
      { next: { revalidate: 0 } }
    );
    return data;
  } catch (error) {
    console.error(`Error fetching SEO page with slug ${slug}:`, error);
    return null;
  }
}

export async function getAllSEOPageSlugs(): Promise<string[]> {
  try {
    const slugs = await client.fetch<string[]>(
      `*[_type == "seoAndOtherPages" && defined(slug.current)].slug.current`,
      {},
      { next: { revalidate: 0 } }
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
  const title = (seo?.metaTitle || fallbackTitle)?.replace("PRA Developmts", "PRA Developments");
  const description = seo?.metaDescription || fallbackDescription;
  const canonical = canonicalUrl(`/${pageData?.slug?.current || ""}`, seo?.canonicalUrl);
  const ogTitle = (seo?.ogTitle || title)?.replace("PRA Developmts", "PRA Developments");
  const ogDescription = seo?.ogDescription || description;
  const ogImageUrl = seo?.ogImage ? getSanityImageUrl(seo.ogImage) : undefined;
  const ogImageAlt = seo?.ogImageAltText || seo?.ogImage?.alt || title;
  const socialImage = ogImageUrl
    ? { url: ogImageUrl, alt: ogImageAlt || DEFAULT_SOCIAL_IMAGE.alt }
    : DEFAULT_SOCIAL_IMAGE;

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
      locale: "en_AU",
      title: ogTitle || undefined,
      description: ogDescription || undefined,
      images: [socialImage],
      url: canonical || SITE_URL,
      type: "website",
      siteName: SITE_NAME,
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
      images: [socialImage.url],
      site: seo?.twitterSite || DEFAULT_TWITTER_SITE,
      creator: seo?.twitterCreator || undefined,
    },
  };
}
