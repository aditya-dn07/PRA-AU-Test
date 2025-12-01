import { client } from "@/sanity/lib/client";

export interface WorkWithUsBannerSection {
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

export interface WorkWithUsBenefit {
  icon?: {
    asset?: {
      _id?: string;
      _ref?: string;
      url?: string;
    };
  };
  title?: string;
}

export interface WorkWithUsWhyWorkWithUsSection {
  smallTitle?: string;
  mainHeading?: string;
  description?: string;
  benefits?: WorkWithUsBenefit[];
  image?: {
    asset?: {
      _id?: string;
      _ref?: string;
      url?: string;
    };
  };
}

export interface WorkWithUsBecomeContractorSection {
  title?: string;
  description?: string;
  callToActionButtonText?: string;
  phoneNumber?: string;
}

export interface WorkWithUsRaisingTheBarSection {
  heading?: string;
  description?: string;
  email?: string;
  phone?: string;
}

export interface WorkWithUsPageData {
  bannerSection?: WorkWithUsBannerSection | null;
  whyWorkWithUsSection?: WorkWithUsWhyWorkWithUsSection | null;
  becomeContractorSection?: WorkWithUsBecomeContractorSection | null;
  raisingTheBarSection?: WorkWithUsRaisingTheBarSection | null;
}

const WORK_WITH_US_PAGE_QUERY = `{
  "bannerSection": *[_type == "workWithUsBannerSection" && _id == "workWithUsBannerSection"][0]{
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
  "whyWorkWithUsSection": *[_type == "workWithUsWhyWorkWithUsSection" && _id == "workWithUsWhyWorkWithUsSection"][0]{
    smallTitle,
    mainHeading,
    description,
    benefits[]{
      icon{
        asset->{
          _id,
          _ref,
          url
        }
      },
      title
    },
    image{
      asset->{
        _id,
        _ref,
        url
      }
    }
  },
  "becomeContractorSection": *[_type == "workWithUsBecomeContractorSection" && _id == "workWithUsBecomeContractorSection"][0]{
    title,
    description,
    callToActionButtonText,
    phoneNumber
  },
  "raisingTheBarSection": *[_type == "workWithUsRaisingTheBarSection" && _id == "workWithUsRaisingTheBarSection"][0]{
    heading,
    description,
    email,
    phone
  }
}`;

export async function getWorkWithUsPageData(): Promise<WorkWithUsPageData | null> {
  try {
    const data = await client.fetch<WorkWithUsPageData>(WORK_WITH_US_PAGE_QUERY);
    return data;
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error("Error fetching Work With Us page data:", error);
    return null;
  }
}


