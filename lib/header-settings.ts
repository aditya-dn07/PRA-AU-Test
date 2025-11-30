import { client } from "@/sanity/lib/client";

export interface NavigationLink {
  label: string;
  url: string;
  hasDropdown: boolean;
  dropdownItems?: DropdownItem[];
}

export interface DropdownItem {
  label: string;
  url: string;
  isExternal: boolean;
  hasSubDropdown: boolean;
  subDropdownItems?: SubDropdownItem[];
}

export interface SubDropdownItem {
  label: string;
  url: string;
  isExternal: boolean;
}

export interface HeaderSettingsData {
  logo?: {
    asset?: {
      _id?: string;
      _ref?: string;
      url?: string;
    };
  };
  logoAlt?: string;
  navigationLinks?: NavigationLink[];
  callUsButton?: {
    enabled?: boolean;
    label?: string;
    phoneNumber?: string;
  };
}

const HEADER_QUERY = `*[_type == "headerSettings" && _id == "headerSettings"][0]{
  logo{
    asset->{
      _id,
      _ref,
      url
    }
  },
  logoAlt,
  navigationLinks[]{
    label,
    url,
    hasDropdown,
    dropdownItems[]{
      label,
      url,
      isExternal,
      hasSubDropdown,
      subDropdownItems[]{
        label,
        url,
        isExternal
      }
    }
  },
  callUsButton{
    enabled,
    label,
    phoneNumber
  }
}`;

export async function getHeaderSettings(): Promise<HeaderSettingsData | null> {
  try {
    const data = await client.fetch<HeaderSettingsData>(HEADER_QUERY);
    return data;
  } catch (error) {
    console.error("Error fetching header settings:", error);
    return null;
  }
}

