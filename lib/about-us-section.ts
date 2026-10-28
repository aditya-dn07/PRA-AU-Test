import { client } from "@/sanity/lib/client";

export interface AboutUsSectionData {
  title?: string;
  subtitle?: string;
  subtitleRich?: import("sanity").PortableTextBlock[];
  description?: string;
  images?: Array<{
    asset?: {
      _id?: string;
      _ref?: string;
      url?: string;
    };
  }>;
  ctaText?: string;
  ctaLink?: string;
}

const ABOUT_US_QUERY = `*[_type == "homeAboutUsSection" && _id == "homeAboutUsSection"][0]{
  title,
  subtitle,
  description,
  images[]{
    asset->{
      _id,
      _ref,
      url
    }
  },
  ctaText,
  ctaLink
}`;

export async function getAboutUsSection(): Promise<
  AboutUsSectionData | null
> {
  try {
    const data = await client.fetch<AboutUsSectionData>(ABOUT_US_QUERY);
    return data;
  } catch (error) {
    console.error("Error fetching about us section:", error);
    return null;
  }
}
