import { client } from "@/sanity/lib/client";

export interface AboutBannerSection {
  title?: string;
  backgroundImage?: {
    asset?: {
      _id?: string;
      _ref?: string;
      url?: string;
    };
  };
  breadcrumbLabel?: string;
}

export interface AboutTwoImageSection {
  leftImage?: {
    asset?: {
      _id?: string;
      _ref?: string;
      url?: string;
    };
  };
  leftImageAlt?: string;
  rightImage?: {
    asset?: {
      _id?: string;
      _ref?: string;
      url?: string;
    };
  };
  rightImageAlt?: string;
}

export interface AboutContentParagraph {
  text: string;
  textRich?: import("sanity").PortableTextBlock[];
}

export interface AboutContentSection {
  smallTitle?: string;
  heading?: string;
  mainImage?: {
    asset?: {
      _id?: string;
      _ref?: string;
      url?: string;
    };
  };
  mainImageAlt?: string;
  experienceNumber?: number;
  experienceLabel?: string;
  paragraphs?: AboutContentParagraph[];
  additionalParagraphs?: AboutContentParagraph[];
  ctaButtonText?: string;
  ctaButtonLink?: string;
}

export interface AboutCTASection {
  buttonText?: string;
  buttonLink?: string;
  newsletterText?: string;
}

export interface AboutSalesProcessStep {
  title?: string;
  description?: string;
  icon?: string;
}

export interface AboutSalesProcessSection {
  heading?: string;
  steps?: AboutSalesProcessStep[];
}

export interface AboutPromiseSection {
  heading?: string;
  content?: string;
  contentRich?: import("sanity").PortableTextBlock[];
  image?: {
    asset?: {
      _id?: string;
      _ref?: string;
      url?: string;
    };
  };
  imageAlt?: string;
}

export interface AboutPageData {
  bannerSection?: AboutBannerSection | null;
  twoImageSection?: AboutTwoImageSection | null;
  contentSection?: AboutContentSection | null;
  salesProcessSection?: AboutSalesProcessSection | null;
  promiseSection?: AboutPromiseSection | null;
  ctaSection?: AboutCTASection | null;
}

const ABOUT_PAGE_QUERY = `{
  "bannerSection": *[_type == "aboutBannerSection" && _id == "aboutBannerSection"][0]{
    title,
    backgroundImage{
      asset->{
        _id,
        _ref,
        url
      }
    },
    breadcrumbLabel
  },
  "twoImageSection": *[_type == "aboutTwoImageSection" && _id == "aboutTwoImageSection"][0]{
    leftImage{
      asset->{
        _id,
        _ref,
        url
      }
    },
    leftImageAlt,
    rightImage{
      asset->{
        _id,
        _ref,
        url
      }
    },
    rightImageAlt
  },
  "contentSection": *[_type == "aboutContentSection" && _id == "aboutContentSection"][0]{
    smallTitle,
    heading,
    mainImage{
      asset->{
        _id,
        _ref,
        url
      }
    },
    mainImageAlt,
    experienceNumber,
    experienceLabel,
    paragraphs,
    additionalParagraphs,
    ctaButtonText,
    ctaButtonLink
  },
  "salesProcessSection": *[_type == "aboutSalesProcessSection" && _id == "aboutSalesProcessSection"][0]{
    heading,
    steps[]{
      title,
      description,
      icon
    }
  },
  "promiseSection": *[_type == "aboutPromiseSection" && _id == "aboutPromiseSection"][0]{
    heading,
    content,
    image{
      asset->{
        _id,
        _ref,
        url
      }
    },
    imageAlt
  },
  "ctaSection": *[_type == "aboutCTASection" && _id == "aboutCTASection"][0]{
    buttonText,
    buttonLink,
    newsletterText
  }
}`;

export async function getAboutPageData(): Promise<AboutPageData | null> {
  try {
    const data = await client.fetch<AboutPageData>(ABOUT_PAGE_QUERY);
    return data;
  } catch (error) {
    console.error("Error fetching About page data:", error);
    return null;
  }
}


