import { client } from "@/sanity/lib/client";

export interface BlogsBannerSection {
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

export interface BlogsPageData {
  bannerSection?: BlogsBannerSection | null;
}

const BLOGS_PAGE_QUERY = `{
  "bannerSection": *[_type == "blogsBannerSection" && _id == "blogsBannerSection"][0]{
    title,
    backgroundImage{
      asset->{
        _id,
        _ref,
        url
      }
    },
    breadcrumbLabel
  }
}`;

export async function getBlogsPageData(): Promise<BlogsPageData | null> {
  try {
    const data = await client.fetch<BlogsPageData>(BLOGS_PAGE_QUERY);
    return data;
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error("Error fetching Blogs page data:", error);
    return null;
  }
}


