import { client } from "@/sanity/lib/client";

export interface PropertiesBelmontFocusSectionData {
  heading: string;
  content: string;
  contentRich?: import("sanity").PortableTextBlock[];
  bulletPoints: string[];
  ctaText: string;
  ctaLink: string;
  backgroundImage?: {
    asset?: {
      _id?: string;
      _ref?: string;
      url?: string;
    };
  };
}

export async function getPropertiesBelmontFocusSection(): Promise<PropertiesBelmontFocusSectionData> {
  try {
    const query = `*[_type == "propertiesBelmontFocusSection"][0]{
      heading,
      content,
      bulletPoints,
      ctaText,
      ctaLink,
      "backgroundImage": backgroundImage{
        asset->{
          _id,
          _ref,
          url
        }
      }
    }`;

    const data = await client.fetch<PropertiesBelmontFocusSectionData>(query);

    if (!data) {
      // Return default values if no data found
      return {
        heading: "Properties in Belmont, Perth",
        content:
          "Belmont is one of Perth's fastest‑growing residential areas, offering excellent connectivity, lifestyle convenience, and strong buyer demand. PRA Developments has strategically concentrated its current pipeline in Belmont to deliver high‑quality homes where people genuinely want to live and invest.",
        bulletPoints: [
          "Proximity to Perth CBD",
          "Strong rental demand",
          "Infrastructure and lifestyle growth",
          "Suitable for owner‑occupiers and investors",
        ],
        ctaText: "Explore Belmont Properties",
        ctaLink: "/properties?suburb=Belmont",
      };
    }

    return data;
  } catch (error) {
    console.error("Error fetching Belmont focus section:", error);
    // Return default values on error
    return {
      heading: "Properties in Belmont, Perth",
      content:
        "Belmont is one of Perth's fastest‑growing residential areas, offering excellent connectivity, lifestyle convenience, and strong buyer demand. PRA Developments has strategically concentrated its current pipeline in Belmont to deliver high‑quality homes where people genuinely want to live and invest.",
      bulletPoints: [
        "Proximity to Perth CBD",
        "Strong rental demand",
        "Infrastructure and lifestyle growth",
        "Suitable for owner‑occupiers and investors",
      ],
      ctaText: "Explore Belmont Properties",
      ctaLink: "/properties?suburb=Belmont",
    };
  }
}
