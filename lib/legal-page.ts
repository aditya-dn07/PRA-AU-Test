import { client } from "@/sanity/lib/client";

export interface LegalBannerSection {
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

export interface LegalContentSectionItem {
  heading?: string;
  content?: any[]; // Block content
  items?: string[]; // List items
}

export interface LegalContentSection {
  sections?: LegalContentSectionItem[];
}

export interface LegalPageData {
  bannerSection?: LegalBannerSection | null;
  contentSection?: LegalContentSection | null;
}

const LEGAL_PAGE_QUERY = `{
  "bannerSection": *[_type == "legalBannerSection" && _id == "legalBannerSection"][0]{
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
  "contentSection": *[_type == "legalContentSection" && _id == "legalContentSection"][0]{
    sections[]{
      heading,
      content,
      items
    }
  }
}`;

export async function getLegalPageData(): Promise<LegalPageData | null> {
  try {
    const data = await client.fetch<LegalPageData>(LEGAL_PAGE_QUERY);
    return data;
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error("Error fetching Legal page data:", error);
    return null;
  }
}

// Helper to extract plain text from block content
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

