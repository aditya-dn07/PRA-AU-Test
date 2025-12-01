import { client } from "@/sanity/lib/client";

export interface AccessibilityBannerSection {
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

export interface AccessibilityContentSectionItem {
  heading?: string;
  content?: any[]; // Block content
  items?: string[]; // List items
}

export interface AccessibilityContentSection {
  sections?: AccessibilityContentSectionItem[];
}

export interface AccessibilityPageData {
  bannerSection?: AccessibilityBannerSection | null;
  contentSection?: AccessibilityContentSection | null;
}

const ACCESSIBILITY_PAGE_QUERY = `{
  "bannerSection": *[_type == "accessibilityBannerSection" && _id == "accessibilityBannerSection"][0]{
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
  "contentSection": *[_type == "accessibilityContentSection" && _id == "accessibilityContentSection"][0]{
    sections[]{
      heading,
      content,
      items
    }
  }
}`;

export async function getAccessibilityPageData(): Promise<AccessibilityPageData | null> {
  try {
    const data = await client.fetch<AccessibilityPageData>(ACCESSIBILITY_PAGE_QUERY);
    return data;
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error("Error fetching Accessibility page data:", error);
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

