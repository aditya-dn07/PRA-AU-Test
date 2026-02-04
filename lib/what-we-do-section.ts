import { client } from "@/sanity/lib/client";

export interface Service {
  title: string;
  description: string;
  url?: string;
}

export interface InternalLink {
  label: string;
  url: string;
}

export interface WhatWeDoSectionData {
  sectionTitle?: string;
  heading?: string;
  services?: Service[];
  internalLinks?: InternalLink[];
  image?: {
    asset?: {
      _id?: string;
      _ref?: string;
      url?: string;
    };
  };
}

const WHAT_WE_DO_QUERY = `*[_type == "whatWeDoSection" && _id == "whatWeDoSection"][0]{
  sectionTitle,
  heading,
  services[]{
    title,
    description,
    url
  },
  internalLinks[]{
    label,
    url
  },
  image{
    asset->{
      _id,
      _ref,
      url
    }
  }
}`;

export async function getWhatWeDoSection(): Promise<WhatWeDoSectionData | null> {
  try {
    const data = await client.fetch<WhatWeDoSectionData>(WHAT_WE_DO_QUERY);
    return data;
  } catch (error) {
    console.error("Error fetching What We Do section:", error);
    return null;
  }
}
