import { client } from "@/sanity/lib/client";

export interface PropertiesHeroSectionData {
  title?: string;
  highlightedText?: string;
  subheading?: string;
  subheadingRich?: import("sanity").PortableTextBlock[];
  supportingLine?: string;
  primaryCtaText?: string;
  primaryCtaLink?: string;
  secondaryCtaText?: string;
  secondaryCtaLink?: string;
  backgroundImageApprovedForAustralia?: boolean;
  backgroundImage?: {
    asset?: {
      _id?: string;
      _ref?: string;
      url?: string;
    };
  };
}

const PROPERTIES_HERO_QUERY = `*[_type == "propertiesHeroSection" && _id == "propertiesHeroSection"][0]{
  title,
  highlightedText,
  subheading,
  supportingLine,
  primaryCtaText,
  primaryCtaLink,
  secondaryCtaText,
  secondaryCtaLink,
  backgroundImageApprovedForAustralia,
  backgroundImage{
    asset->{
      _id,
      _ref,
      url
    }
  }
}`;

export async function getPropertiesHeroSection(): Promise<PropertiesHeroSectionData | null> {
  try {
    const data = await client.fetch<PropertiesHeroSectionData>(
      PROPERTIES_HERO_QUERY
    );
    return data;
  } catch (error) {
    console.error("Error fetching properties hero section:", error);
    return null;
  }
}
