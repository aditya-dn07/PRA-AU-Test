import { client } from "@/sanity/lib/client";

export interface ContactUsBannerSection {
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

export interface ContactUsFormSection {
  formTitle?: string;
}

export interface ContactInfo {
  phone?: string;
  email?: string;
}

export interface ContactUsInfoSection {
  address?: {
    label?: string;
    location?: string;
  };
  generalInquiries?: {
    label?: string;
    contacts?: ContactInfo[];
  };
  businessHours?: {
    label?: string;
    hours?: Array<{
      dayRange?: string;
      time?: string;
    }>;
  };
}

export interface ContactUsMapSection {
  mapEmbedUrl?: string;
  mapTitle?: string;
  mapHeight?: number;
}

export interface ContactUsPageData {
  bannerSection?: ContactUsBannerSection | null;
  formSection?: ContactUsFormSection | null;
  infoSection?: ContactUsInfoSection | null;
  mapSection?: ContactUsMapSection | null;
}

const CONTACT_US_PAGE_QUERY = `{
  "bannerSection": *[_type == "contactUsBannerSection" && _id == "contactUsBannerSection"][0]{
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
  "formSection": *[_type == "contactUsFormSection" && _id == "contactUsFormSection"][0]{
    formTitle
  },
  "infoSection": *[_type == "contactUsInfoSection" && _id == "contactUsInfoSection"][0]{
    address{
      label,
      location
    },
    generalInquiries{
      label,
      contacts[]{
        phone,
        email
      }
    },
    businessHours{
      label,
      hours[]{
        dayRange,
        time
      }
    }
  },
  "mapSection": *[_type == "contactUsMapSection" && _id == "contactUsMapSection"][0]{
    mapEmbedUrl,
    mapTitle,
    mapHeight
  }
}`;

export async function getContactUsPageData(): Promise<ContactUsPageData | null> {
  try {
    const data = await client.fetch<ContactUsPageData>(CONTACT_US_PAGE_QUERY);
    return data;
  } catch (error) {
    console.error("Error fetching Contact Us page data:", error);
    return null;
  }
}

