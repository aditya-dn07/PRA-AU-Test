import { client } from "@/sanity/lib/client";

export interface PrivacyPolicyBannerSection {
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

export interface PrivacyPolicyContentSectionItem {
  heading?: string;
  content?: any[]; // Block content
  items?: string[]; // List items
}

export interface PrivacyPolicyContentSection {
  lastUpdated?: string;
  introText?: string;
  sections?: PrivacyPolicyContentSectionItem[];
}

export interface PrivacyPolicyPageData {
  bannerSection?: PrivacyPolicyBannerSection | null;
  contentSection?: PrivacyPolicyContentSection | null;
}

const PRIVACY_POLICY_PAGE_QUERY = `{
  "bannerSection": *[_type == "privacyPolicyBannerSection" && _id == "privacyPolicyBannerSection"][0]{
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
  "contentSection": *[_type == "privacyPolicyContentSection" && _id == "privacyPolicyContentSection"][0]{
    lastUpdated,
    introText,
    sections[]{
      heading,
      content,
      items
    }
  }
}`;

export async function getPrivacyPolicyPageData(): Promise<PrivacyPolicyPageData | null> {
  try {
    const data = await client.fetch<PrivacyPolicyPageData>(PRIVACY_POLICY_PAGE_QUERY);
    return data;
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error("Error fetching Privacy Policy page data:", error);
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

