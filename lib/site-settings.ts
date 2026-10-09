import { client } from "@/sanity/lib/client";
import type { PortableTextBlock } from "sanity";

export interface SiteSettingsData {
  title?: string;
  description?: string | PortableTextBlock[];
  keywords?: string[];
  ogImage?: {
    asset?: {
      _id?: string;
      _ref?: string;
      url?: string;
    };
    alt?: string;
  };
  rawHeader?: string | { code?: string; language?: string };
  gtmBodyScript?: string | { code?: string; language?: string };
  siteIcon?: {
    asset?: {
      _id?: string;
      _ref?: string;
      url?: string;
    };
  };
  searchEngineVisibility?: string;
  structuredData?: string | { code?: string; language?: string };
  twitterSite?: string;
}

const SITE_SETTINGS_QUERY = `*[_type == "siteSettings" && _id == "siteSettings"][0]{
  title,
  description,
  keywords,
  ogImage{
    asset->{
      _id,
      _ref,
      url
    },
    alt
  },
  rawHeader,
  gtmBodyScript,
  siteIcon{
    asset->{
      _id,
      _ref,
      url
    }
  },
  searchEngineVisibility,
  structuredData,
  twitterSite
}`;

export async function getSiteSettings(): Promise<SiteSettingsData | null> {
  try {
    const data = await client.fetch<SiteSettingsData>(SITE_SETTINGS_QUERY);
    
    // Extract code values from code fields
    if (data) {
      // Handle rawHeader (code field)
      if (data.rawHeader && typeof data.rawHeader === "object" && "code" in data.rawHeader) {
        data.rawHeader = data.rawHeader.code || "";
      }
      
      // Handle gtmBodyScript (code field)
      if (data.gtmBodyScript && typeof data.gtmBodyScript === "object" && "code" in data.gtmBodyScript) {
        data.gtmBodyScript = data.gtmBodyScript.code || "";
      }
      
      // Handle structuredData (code field)
      if (data.structuredData && typeof data.structuredData === "object" && "code" in data.structuredData) {
        data.structuredData = data.structuredData.code || "";
      }
    }
    
    return data;
  } catch (error) {
    console.error("Error fetching site settings:", error);
    return null;
  }
}

