import { client } from "@/sanity/lib/client";

/** Portable text block (Sanity rich text) */
export interface PortableTextBlock {
  _type?: string;
  _key?: string;
  style?: string;
  listItem?: "bullet" | "number";
  children?: Array<{ _type?: string; text?: string;
  textRich?: import("sanity").PortableTextBlock[]; marks?: string[] }>;
}

export interface FAQQuestion {
  question: string;
  /** Plain string (fallback JSON) or rich text blocks from Sanity */
  answer: string | PortableTextBlock[];
  answerRich?: import("sanity").PortableTextBlock[];
}

export interface FAQPageCTASection {
  heading?: string;
  subheading?: string;
  subheadingRich?: import("sanity").PortableTextBlock[];
  description?: string;
  primaryButtonText?: string;
  primaryButtonUrl?: string;
  secondaryButtonText?: string;
  secondaryButtonUrl?: string;
}

export interface FAQPageContentSection {
  mainHeading?: string;
  faqs?: FAQQuestion[];
  ctaSection?: FAQPageCTASection;
}

export interface FAQPageBannerSection {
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

export interface FAQPageData {
  bannerSection: FAQPageBannerSection | null;
  contentSection: FAQPageContentSection | null;
}

export async function getFAQPageData(): Promise<FAQPageData> {
  try {
    const bannerData = await client.fetch<FAQPageBannerSection>(
      `*[_type == "faqPageBannerSection"][0]{
        title,
        backgroundImage{ asset->{ _id, _ref, url } },
        breadcrumbLabel
      }`,
      {},
      { next: { revalidate: 0 } }
    );

    const contentData = await client.fetch<FAQPageContentSection>(
      `*[_type == "faqPageContentSection"][0]{
        mainHeading,
        faqs,
        ctaSection
      }`,
      {},
      { next: { revalidate: 0 } }
    );

    return {
      bannerSection: bannerData || null,
      contentSection: contentData || null,
    };
  } catch (error) {
    console.error("Error fetching FAQ page data:", error);
    return {
      bannerSection: null,
      contentSection: null,
    };
  }
}
