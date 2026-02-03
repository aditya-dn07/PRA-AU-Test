import { client } from "@/sanity/lib/client";

export interface FAQQuestion {
  question: string;
  answer: string;
}

export interface FAQCategory {
  categoryTitle: string;
  questions: FAQQuestion[];
}

export interface FAQPageCTASection {
  heading?: string;
  subheading?: string;
  description?: string;
  primaryButtonText?: string;
  primaryButtonUrl?: string;
  secondaryButtonText?: string;
  secondaryButtonUrl?: string;
}

export interface FAQPageContentSection {
  mainHeading?: string;
  introText?: string;
  quickAnswerHeading?: string;
  quickAnswerQuestion?: string;
  quickAnswerText?: string;
  faqCategories?: FAQCategory[];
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
        introText,
        quickAnswerHeading,
        quickAnswerQuestion,
        quickAnswerText,
        faqCategories,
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
