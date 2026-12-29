import { client } from "@/sanity/lib/client";

type ShowcaseImage = { asset?: { _id?: string; url?: string } };

export interface FeaturedPropertiesSectionData {
  propertySlug?: string;
  propertyIntro?: string;
  interiors?: Array<{
    room?: string;
    enabled?: boolean;
    image?: ShowcaseImage;
    description?: string;
    alt?: string;
  }>;
  smallTitle?: string;
  heading?: string;
  description?: string;
  heroImage?: {
    asset?: {
      _id?: string;
      _ref?: string;
      url?: string;
    };
  };
  sections?: Array<{
    title?: string;
    image?: {
      asset?: {
        _id?: string;
        _ref?: string;
        url?: string;
      };
    };
    description?: string;
  }>;
}

const FEATURED_PROPERTIES_QUERY = `*[_type == "homeFeaturedPropertiesSection" && _id == "homeFeaturedPropertiesSection"][0]{
  "propertySlug": featuredProperty->slug.current,
  propertyIntro,
  interiors[]{ room, enabled, description, alt, image{asset->{_id, url}} },
  smallTitle,
  heading,
  description,
  heroImage{
    asset->{
      _id,
      _ref,
      url
    }
  },
  sections[]{
    title,
    image{
      asset->{
        _id,
        _ref,
        url
      }
    },
    description
  }
}`;

export async function getFeaturedPropertiesSection(): Promise<
  FeaturedPropertiesSectionData | null
> {
  try {
    const data = await client.fetch<FeaturedPropertiesSectionData>(
      FEATURED_PROPERTIES_QUERY
    );
    return data;
  } catch (error) {
    console.error("Error fetching featured properties section:", error);
    return null;
  }
}
