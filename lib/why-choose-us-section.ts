import { client } from "@/sanity/lib/client";

export interface WhyChooseUsSectionData {
  title?: string;
  subtitle?: string;
  subtitleRich?: import("sanity").PortableTextBlock[];
  features?: Array<{
    title?: string;
    description?: string;
    icon?: {
      asset?: {
        _id?: string;
        _ref?: string;
        url?: string;
      };
    };
  }>;
}

const WHY_CHOOSE_US_QUERY = `*[_type == "homeWhyChooseUsSection" && _id == "homeWhyChooseUsSection"][0]{
  title,
  subtitle,
  features[]{
    title,
    description,
    icon{
      asset->{
        _id,
        _ref,
        url
      }
    }
  }
}`;

export async function getWhyChooseUsSection(): Promise<
  WhyChooseUsSectionData | null
> {
  try {
    const data = await client.fetch<WhyChooseUsSectionData>(
      WHY_CHOOSE_US_QUERY
    );
    return data;
  } catch (error) {
    console.error("Error fetching why choose us section:", error);
    return null;
  }
}
