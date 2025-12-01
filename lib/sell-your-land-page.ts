import { client } from "@/sanity/lib/client";

export interface SellYourLandBannerSection {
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

export interface SellYourLandMainContentSection {
  heading?: string;
  description?: string;
  email?: string;
  phone?: string;
  image?: {
    asset?: {
      _id?: string;
      _ref?: string;
      url?: string;
    };
  };
}

export interface SellYourLandHowItWorksStep {
  icon?: {
    asset?: {
      _id?: string;
      _ref?: string;
      url?: string;
    };
  };
  title?: string;
  description?: string;
}

export interface SellYourLandHowItWorksSection {
  sectionTitle?: string;
  steps?: SellYourLandHowItWorksStep[];
}

export interface SellYourLandContactFormSection {
  formTitle?: string;
  image?: {
    asset?: {
      _id?: string;
      _ref?: string;
      url?: string;
    };
  };
}

export interface SellYourLandPageData {
  bannerSection?: SellYourLandBannerSection | null;
  mainContentSection?: SellYourLandMainContentSection | null;
  howItWorksSection?: SellYourLandHowItWorksSection | null;
  contactFormSection?: SellYourLandContactFormSection | null;
}

const SELL_YOUR_LAND_PAGE_QUERY = `{
  "bannerSection": *[_type == "sellYourLandBannerSection" && _id == "sellYourLandBannerSection"][0]{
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
  "mainContentSection": *[_type == "sellYourLandMainContentSection" && _id == "sellYourLandMainContentSection"][0]{
    heading,
    description,
    email,
    phone,
    image{
      asset->{
        _id,
        _ref,
        url
      }
    }
  },
  "howItWorksSection": *[_type == "sellYourLandHowItWorksSection" && _id == "sellYourLandHowItWorksSection"][0]{
    sectionTitle,
    steps[]{
      icon{
        asset->{
          _id,
          _ref,
          url
        }
      },
      title,
      description
    }
  },
  "contactFormSection": *[_type == "sellYourLandContactFormSection" && _id == "sellYourLandContactFormSection"][0]{
    formTitle,
    image{
      asset->{
        _id,
        _ref,
        url
      }
    }
  }
}`;

export async function getSellYourLandPageData(): Promise<SellYourLandPageData | null> {
  try {
    const data = await client.fetch<SellYourLandPageData>(SELL_YOUR_LAND_PAGE_QUERY);
    return data;
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error("Error fetching Sell Your Land page data:", error);
    return null;
  }
}


