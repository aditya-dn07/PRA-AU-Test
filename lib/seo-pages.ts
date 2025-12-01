import { client } from "@/sanity/lib/client";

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
  smallHeading?: string;
  mainHeading?: string;
  bodyText?: string;
  imageSrc?: string;
  imageAlt?: string;
}

export interface SEOWhyBuyCard {
  title?: string;
  description?: string;
  imageSrc?: string;
  imageAlt?: string;
}

export interface SEOWhyBuySection {
  heading?: string;
  subHeading?: string;
  introText?: string;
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

export interface SEOPageData {
  _id: string;
  slug?: {
    current?: string;
  };
  bannerSection?: SEOBannerSection;
  boldVisionSection?: SEOBoldVisionSection;
  livingInCCSection?: SEOLivingInCCSection;
  whyBuySection?: SEOWhyBuySection;
  faqSection?: SEOFAQSection;
  propertiesSection?: SEOPropertiesSection;
  contactUsSection?: SEOContactUsSection;
}

const SEO_PAGE_QUERY = `*[_type == "seoAndOtherPages" && slug.current == $slug][0]{
  _id,
  slug{
    current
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
    smallHeading,
    mainHeading,
    bodyText,
    imageSrc,
    imageAlt
  },
  whyBuySection{
    heading,
    subHeading,
    introText,
    cards[]{
      title,
      description,
      imageSrc,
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
  }
}`;

export async function getSEOPageBySlug(slug: string): Promise<SEOPageData | null> {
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
    return (slugs || []).filter((slug): slug is string => typeof slug === "string" && slug.length > 0);
  } catch (error) {
    console.error("Error fetching SEO page slugs:", error);
    return [];
  }
}

