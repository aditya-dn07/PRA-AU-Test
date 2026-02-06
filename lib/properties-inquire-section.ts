import { client } from "@/sanity/lib/client";

export interface PropertiesInquireSectionData {
  propertiesLabel?: string;
  propertiesLink?: string;
  portfolioLabel?: string;
  portfolioLink?: string;
  inquireEmail?: string;
}

const DEFAULT: PropertiesInquireSectionData = {
  propertiesLabel: "Properties",
  propertiesLink: "/properties",
  portfolioLabel: "Portfolio",
  portfolioLink: "/portfolio",
  inquireEmail: "paiman@pradevelopments.com.au",
};

const QUERY = `*[_type == "propertiesInquireSection" && _id == "propertiesInquireSection"][0]{
  propertiesLabel,
  propertiesLink,
  portfolioLabel,
  portfolioLink,
  inquireEmail
}`;

export async function getPropertiesInquireSection(): Promise<PropertiesInquireSectionData> {
  try {
    const data = await client.fetch<PropertiesInquireSectionData | null>(QUERY);
    return {
      ...DEFAULT,
      ...data,
    };
  } catch (error) {
    console.error("Error fetching properties inquire section:", error);
    return DEFAULT;
  }
}
