import { client } from "@/sanity/lib/client";

export interface WelcomeSectionData {
  smallTitle?: string;
  heading?: string;
  paragraphs?: string[];
  ctaText?: string;
  ctaLink?: string;
  images?: Array<{
    asset?: {
      _id?: string;
      _ref?: string;
      url?: string;
    };
  }>;
}

const WELCOME_QUERY = `*[_type == "homeWelcomeSection" && _id == "homeWelcomeSection"][0]{
  smallTitle,
  heading,
  paragraphs,
  ctaText,
  ctaLink,
  images[]{
    asset->{
      _id,
      _ref,
      url
    }
  }
}`;

export async function getWelcomeSection(): Promise<WelcomeSectionData | null> {
  try {
    const data = await client.fetch<WelcomeSectionData>(WELCOME_QUERY);
    return data;
  } catch (error) {
    console.error("Error fetching welcome section:", error);
    return null;
  }
}
