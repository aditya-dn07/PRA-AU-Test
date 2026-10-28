import { client } from "@/sanity/lib/client";

export interface BlogsBannerSection {
  title?: string;
  /** Hero intro paragraph (2–3 lines). Shown under H1 when set. */
  introText?: string;
  introTextRich?: import("sanity").PortableTextBlock[];
  backgroundImage?: {
    asset?: {
      _id?: string;
      _ref?: string;
      url?: string;
    };
  };
  breadcrumbLabel?: string;
}

export interface BlogCategoryFilterItem {
  label: string;
  value?: string;
}

export interface BlogsCategoryFiltersSection {
  filters?: BlogCategoryFilterItem[];
}

export interface BlogFeaturedArticleItem {
  title?: string;
  url?: string;
  excerpt?: string;
  excerptRich?: import("sanity").PortableTextBlock[];
  image?: {
    asset?: { _id?: string; _ref?: string; url?: string };
  };
}

/** Display shape for featured block: image can be URL string (from blog) or Sanity image object (manual). */
export type FeaturedArticleDisplay = {
  title?: string;
  url?: string;
  excerpt?: string;
  excerptRich?: import("sanity").PortableTextBlock[];
  image?: string | { asset?: { _id?: string; _ref?: string; url?: string } };
};

export interface BlogsFeaturedArticlesSection {
  title?: string;
  articles?: BlogFeaturedArticleItem[];
}

export interface BlogsInternalCtaSection {
  title?: string;
  text?: string;
  textRich?: import("sanity").PortableTextBlock[];
  primaryButtonLabel?: string;
  primaryButtonUrl?: string;
  secondaryButtonLabel?: string;
  secondaryButtonUrl?: string;
}

export interface BlogsSidebarSection {
  popularArticlesTitle?: string;
  popularArticles?: { title?: string; url?: string }[];
  quickLinksTitle?: string;
  quickLinks?: { label?: string; url?: string }[];
  leadMagnetTitle?: string;
  leadMagnetButtonLabel?: string;
  leadMagnetUrl?: string;
}

export interface BlogsFooterCtaSection {
  heading?: string;
  text?: string;
  textRich?: import("sanity").PortableTextBlock[];
  buttonLabel?: string;
  buttonUrl?: string;
}

export interface BlogsPageData {
  bannerSection?: BlogsBannerSection | null;
  categoryFiltersSection?: BlogsCategoryFiltersSection | null;
  featuredArticlesSection?: BlogsFeaturedArticlesSection | null;
  internalCtaSection?: BlogsInternalCtaSection | null;
  sidebarSection?: BlogsSidebarSection | null;
  footerCtaSection?: BlogsFooterCtaSection | null;
}

const BLOGS_PAGE_QUERY = `{
  "bannerSection": *[_type == "blogsBannerSection" && _id == "blogsBannerSection"][0]{
    title,
    introText,
    backgroundImage{
      asset->{
        _id,
        _ref,
        url
      }
    },
    breadcrumbLabel
  },
  "categoryFiltersSection": *[_type == "blogsCategoryFiltersSection" && _id == "blogsCategoryFiltersSection"][0]{
    filters[]{
      label,
      value
    }
  },
  "featuredArticlesSection": *[_type == "blogsFeaturedArticlesSection" && _id == "blogsFeaturedArticlesSection"][0]{
    title,
    articles[]{
      title,
      url,
      excerpt,
      image{
        asset->{
          _id,
          _ref,
          url
        }
      }
    }
  },
  "internalCtaSection": *[_type == "blogsInternalCtaSection" && _id == "blogsInternalCtaSection"][0]{
    title,
    text,
    primaryButtonLabel,
    primaryButtonUrl,
    secondaryButtonLabel,
    secondaryButtonUrl
  },
  "sidebarSection": *[_type == "blogsSidebarSection" && _id == "blogsSidebarSection"][0]{
    popularArticlesTitle,
    popularArticles[]{
      title,
      url
    },
    quickLinksTitle,
    quickLinks[]{
      label,
      url
    },
    leadMagnetTitle,
    leadMagnetButtonLabel,
    leadMagnetUrl
  },
  "footerCtaSection": *[_type == "blogsFooterCtaSection" && _id == "blogsFooterCtaSection"][0]{
    heading,
    text,
    buttonLabel,
    buttonUrl
  }
}`;

export async function getBlogsPageData(): Promise<BlogsPageData | null> {
  try {
    const data = await client.fetch<BlogsPageData>(BLOGS_PAGE_QUERY);
    return data;
  } catch (error) {
    console.error("Error fetching Blogs page data:", error);
    return null;
  }
}


