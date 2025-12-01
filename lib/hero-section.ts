import { client } from "@/sanity/lib/client";

export interface HeroSectionData {
  title?: string;
  subtitle?: string;
  image?: {
    asset?: {
      _id?: string;
      _ref?: string;
      url?: string;
    };
  };
  ctaText?: string;
  ctaLink?: string;
  youtubeVideoUrl?: string;
}

const HERO_QUERY = `*[_type == "homeHeroSection" && _id == "homeHeroSection"][0]{
  title,
  subtitle,
  image{
    asset->{
      _id,
      _ref,
      url
    }
  },
  ctaText,
  ctaLink,
  youtubeVideoUrl
}`;

export async function getHeroSection(): Promise<HeroSectionData | null> {
  try {
    const data = await client.fetch<HeroSectionData>(HERO_QUERY);
    return data;
  } catch (error) {
    console.error("Error fetching hero section:", error);
    return null;
  }
}
