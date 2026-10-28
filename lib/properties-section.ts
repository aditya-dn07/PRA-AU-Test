import { client } from "@/sanity/lib/client";

export interface PropertiesSectionData {
  title?: string;
  subtitle?: string;
  subtitleRich?: import("sanity").PortableTextBlock[];
  showProperties?: boolean;
}

const PROPERTIES_QUERY = `*[_type == "homePropertiesSection" && _id == "homePropertiesSection"][0]{
  title,
  subtitle,
  showProperties
}`;

export async function getPropertiesSection(): Promise<
  PropertiesSectionData | null
> {
  try {
    const data = await client.fetch<PropertiesSectionData>(PROPERTIES_QUERY);
    return data;
  } catch (error) {
    console.error("Error fetching properties section:", error);
    return null;
  }
}
