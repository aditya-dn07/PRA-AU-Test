import { client } from "@/sanity/lib/client";

export interface NeighborhoodSectionData {
  title?: string;
  subtitle?: string;
  subtitleRich?: import("sanity").PortableTextBlock[];
  description?: any[]; // Block content (portable text)
  neighborhoods?: Array<{
    name?: string;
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

const NEIGHBORHOOD_QUERY = `*[_type == "homeNeighborhoodSection" && _id == "homeNeighborhoodSection"][0]{
  title,
  subtitle,
  description,
  neighborhoods[]{
    name,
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

export async function getNeighborhoodSection(): Promise<
  NeighborhoodSectionData | null
> {
  try {
    const data = await client.fetch<NeighborhoodSectionData>(
      NEIGHBORHOOD_QUERY
    );
    return data;
  } catch (error) {
    console.error("Error fetching neighborhood section:", error);
    return null;
  }
}
