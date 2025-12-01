import { client } from "@/sanity/lib/client";

export interface ResourcesBannerSection {
  title?: string;
  backgroundImage?: {
    asset?: {
      _id?: string;
      _ref?: string;
      url?: string;
    };
  };
  breadcrumbLabel?: string;
}

export interface ResourceCardLink {
  url?: string;
  linkText?: string;
  openInNewTab?: boolean;
}

export interface ResourceCardMultipleLink {
  url?: string;
  linkText?: string;
}

export interface ResourceCard {
  title?: string;
  backgroundImage?: {
    asset?: {
      _id?: string;
      _ref?: string;
      url?: string;
    };
  };
  linkType?: "single" | "multiple";
  singleLink?: ResourceCardLink;
  multipleLinks?: ResourceCardMultipleLink[];
}

export interface ResourcesContentSection {
  resourceCards?: ResourceCard[];
}

export interface ResourcesPageData {
  bannerSection?: ResourcesBannerSection | null;
  contentSection?: ResourcesContentSection | null;
}

const RESOURCES_PAGE_QUERY = `{
  "bannerSection": *[_type == "resourcesBannerSection" && _id == "resourcesBannerSection"][0]{
    title,
    backgroundImage{
      asset->{
        _id,
        _ref,
        url
      }
    },
    breadcrumbLabel
  },
  "contentSection": *[_type == "resourcesContentSection" && _id == "resourcesContentSection"][0]{
    resourceCards[]{
      title,
      backgroundImage{
        asset->{
          _id,
          _ref,
          url
        }
      },
      linkType,
      singleLink{
        url,
        linkText,
        openInNewTab
      },
      multipleLinks[]{
        url,
        linkText
      }
    }
  }
}`;

export async function getResourcesPageData(): Promise<ResourcesPageData | null> {
  try {
    const data = await client.fetch<ResourcesPageData>(RESOURCES_PAGE_QUERY);
    return data;
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error("Error fetching Resources page data:", error);
    return null;
  }
}


