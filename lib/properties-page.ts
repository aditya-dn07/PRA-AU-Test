import { client } from "@/sanity/lib/client";

export interface PropertiesBannerSection {
  title?: string;
  backgroundImage?: {
    asset?: {
      _id?: string;
      _ref?: string;
      url?: string;
    };
  };
  breadcrumbLabel?: string;
  viewPropertyButtonText?: string;
}

export interface PropertiesPageData {
  bannerSection?: PropertiesBannerSection | null;
}

const PROPERTIES_PAGE_QUERY = `{
  "bannerSection": *[_type == "propertiesBannerSection" && _id == "propertiesBannerSection"][0]{
    title,
    backgroundImage{
      asset->{
        _id,
        _ref,
        url
      }
    },
    breadcrumbLabel,
    viewPropertyButtonText
  }
}`;

export async function getPropertiesPageData(): Promise<PropertiesPageData | null> {
  try {
    const data = await client.fetch<PropertiesPageData>(PROPERTIES_PAGE_QUERY);
    return data;
  } catch (error) {
    console.error("Error fetching Properties page data:", error);
    return null;
  }
}

