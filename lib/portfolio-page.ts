import { client } from "@/sanity/lib/client";

export interface PortfolioBannerSection {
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

export interface PortfolioPageData {
  bannerSection?: PortfolioBannerSection | null;
}

const PORTFOLIO_PAGE_QUERY = `{
  "bannerSection": *[_type == "portfolioBannerSection" && _id == "portfolioBannerSection"][0]{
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

export async function getPortfolioPageData(): Promise<PortfolioPageData | null> {
  try {
    const data = await client.fetch<PortfolioPageData>(PORTFOLIO_PAGE_QUERY);
    return data;
  } catch (error) {
    console.error("Error fetching Portfolio page data:", error);
    return null;
  }
}

