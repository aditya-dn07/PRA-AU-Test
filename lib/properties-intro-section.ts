import { client } from "@/sanity/lib/client";

export interface PropertiesIntroSectionData {
  heading?: string;
  content?: any[];
  contentRich?: import("sanity").PortableTextBlock[]; // Portable text blocks
  image?: {
    asset?: {
      _id?: string;
      _ref?: string;
      url?: string;
    };
  };
  imageAlt?: string;
}

const PROPERTIES_INTRO_QUERY = `*[_type == "propertiesIntroSection" && _id == "propertiesIntroSection"][0]{
  heading,
  content,
  image{
    asset->{
      _id,
      _ref,
      url
    }
  },
  imageAlt
}`;

export async function getPropertiesIntroSection(): Promise<PropertiesIntroSectionData | null> {
  try {
    const data = await client.fetch<PropertiesIntroSectionData>(
      PROPERTIES_INTRO_QUERY
    );
    return data;
  } catch (error) {
    console.error("Error fetching properties intro section:", error);
    return null;
  }
}
