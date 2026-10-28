import { client } from "@/sanity/lib/client";

export interface WarrantiesGuaranteesBannerSection {
  title?: string;
  subtitle?: string;
  subtitleRich?: import("sanity").PortableTextBlock[];
  intro?: string;
  introRich?: import("sanity").PortableTextBlock[];
  backgroundImage?: {
    asset?: {
      _id?: string;
      _ref?: string;
      url?: string;
    };
  };
  breadcrumbLabel?: string;
}

export interface WarrantiesGuaranteesContentSectionItem {
  heading?: string;
  content?: any[];
  contentRich?: import("sanity").PortableTextBlock[];
  items?: string[];
}

export interface WarrantiesGuaranteesFAQItem {
  question?: string;
  answer?: string;
  answerRich?: import("sanity").PortableTextBlock[];
}

export interface WarrantiesGuaranteesCTAButton {
  label?: string;
  url?: string;
}

export interface WarrantiesGuaranteesContentSection {
  quickAnswerLabel?: string;
  quickAnswerQuestion?: string;
  quickAnswerAnswer?: string;
  quickAnswerAnswerRich?: import("sanity").PortableTextBlock[];
  sections?: WarrantiesGuaranteesContentSectionItem[];
  faqTitle?: string;
  faqItems?: WarrantiesGuaranteesFAQItem[];
  ctaHeading?: string;
  ctaText?: string;
  ctaButtons?: WarrantiesGuaranteesCTAButton[];
  trustStripItems?: {
    icon?: string;
    label?: string;
  }[];
  warrantyQuestions?: {
    question?: string;
    answer?: string;
  answerRich?: import("sanity").PortableTextBlock[];
  }[];
  legalWarrantyPoints?: string[];
  developerGuaranteePoints?: string[];
}

export interface WarrantiesGuaranteesPageData {
  bannerSection?: WarrantiesGuaranteesBannerSection | null;
  contentSection?: WarrantiesGuaranteesContentSection | null;
}

const WARRANTIES_GUARANTEES_PAGE_QUERY = `{
  "bannerSection": *[_type == "warrantiesGuaranteesBannerSection" && _id == "warrantiesGuaranteesBannerSection"][0]{
    title,
    subtitle,
    intro,
    backgroundImage{
      asset->{
        _id,
        _ref,
        url
      }
    },
    breadcrumbLabel
  },
  "contentSection": *[_type == "warrantiesGuaranteesContentSection" && _id == "warrantiesGuaranteesContentSection"][0]{
    quickAnswerLabel,
    quickAnswerQuestion,
    quickAnswerAnswer,
    sections[]{
      heading,
      content,
      items
    },
    faqTitle,
    faqItems[]{
      question,
      answer
    },
    ctaHeading,
    ctaText,
    ctaButtons[]{
      label,
      url
    },
    trustStripItems[]{
      icon,
      label
    },
    warrantyQuestions[]{
      question,
      answer
    },
    legalWarrantyPoints,
    developerGuaranteePoints
  }
}`;

export async function getWarrantiesGuaranteesPageData(): Promise<WarrantiesGuaranteesPageData | null> {
  try {
    const data =
      await client.fetch<WarrantiesGuaranteesPageData>(
        WARRANTIES_GUARANTEES_PAGE_QUERY,
      );
    return data;
  } catch (error) {
    console.error("Error fetching Warranties & Guarantees page data:", error);
    return null;
  }
}

export function extractTextFromBlocks(blocks: any[]): string {
  if (!blocks || !Array.isArray(blocks)) {
    return "";
  }
  return blocks
    .map((block) => {
      if (block._type === "block" && block.children) {
        return block.children
          .map((child: any) => child.text || "")
          .join("");
      }
      return "";
    })
    .join(" ");
}
