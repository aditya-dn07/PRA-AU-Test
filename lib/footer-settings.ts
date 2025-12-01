import { client } from "@/sanity/lib/client";

export interface ContactInfo {
  phoneNumber?: string;
  email?: string;
}

export interface SocialMediaLink {
  platform: string;
  url: string;
  customIcon?: {
    asset?: {
      _id?: string;
      _ref?: string;
      url?: string;
    };
    alt?: string;
  };
}

export interface FooterLink {
  label: string;
  url: string;
  isExternal?: boolean;
}

export interface LinkColumn {
  heading?: string;
  topMargin?: boolean;
  links: FooterLink[];
}

export interface FooterSettingsData {
  addressSection?: {
    heading?: string;
    location?: string;
    contacts?: ContactInfo[];
    socialMediaLinks?: SocialMediaLink[];
  };
  linkColumns?: LinkColumn[];
  largeLogo?: {
    enabled?: boolean;
    text?: string;
  };
  bottomSection?: {
    copyright?: {
      companyName?: string;
      designerCredit?: string;
    };
    backToTop?: {
      enabled?: boolean;
      label?: string;
    };
    legalLinks?: FooterLink[];
  };
}

const FOOTER_QUERY = `*[_type == "footerSettings" && _id == "footerSettings"][0]{
  addressSection{
    heading,
    location,
    contacts[]{
      phoneNumber,
      email
    },
    socialMediaLinks[]{
      platform,
      url,
      customIcon{
        asset->{
          _id,
          _ref,
          url
        },
        alt
      }
    }
  },
  linkColumns[]{
    heading,
    topMargin,
    links[]{
      label,
      url,
      isExternal
    }
  },
  largeLogo{
    enabled,
    text
  },
  bottomSection{
    copyright{
      companyName,
      designerCredit
    },
    backToTop{
      enabled,
      label
    },
    legalLinks[]{
      label,
      url,
      isExternal
    }
  }
}`;

export async function getFooterSettings(): Promise<FooterSettingsData | null> {
  try {
    const data = await client.fetch<FooterSettingsData>(FOOTER_QUERY);
    return data;
  } catch (error) {
    console.error("Error fetching footer settings:", error);
    return null;
  }
}

