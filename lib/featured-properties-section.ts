import { client } from "@/sanity/lib/client";

export interface FeaturedPropertiesSectionData {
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
