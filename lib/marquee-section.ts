import { client } from "@/sanity/lib/client";

export interface MarqueeSectionData {
  backgroundImage?: {
    asset?: {
      _id?: string;
      _ref?: string;
      url?: string;
    };
  };
  iconItems?: Array<{
    label?: string;
    iconType?: string;
    icon?: {
      asset?: {
        _id?: string;
        _ref?: string;
        url?: string;
      };
    };
  }>;
  marqueeText?: string;
}

const MARQUEE_QUERY = `*[_type == "homeMarqueeSection" && _id == "homeMarqueeSection"][0]{
  backgroundImage{
    asset->{
      _id,
      _ref,
      url
    }
  },
  iconItems[]{
    label,
    iconType,
    icon{
      asset->{
        _id,
        _ref,
        url
      }
    }
  },
  marqueeText
}`;

export async function getMarqueeSection(): Promise<
  MarqueeSectionData | null
> {
  try {
    const data = await client.fetch<MarqueeSectionData>(MARQUEE_QUERY);
    return data;
  } catch (error) {
    console.error("Error fetching marquee section:", error);
    return null;
  }
}
