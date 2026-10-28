import { client } from "@/sanity/lib/client";

export interface ContactUsSectionData {
  title?: string;
  subtitle?: string;
  subtitleRich?: import("sanity").PortableTextBlock[];
  contactInfo?: {
    phone?: string;
    email?: string;
    address?: string;
  };
  images?: Array<{
    asset?: {
      _id?: string;
      _ref?: string;
      url?: string;
    };
  }>;
}

const CONTACT_US_QUERY = `*[_type == "homeContactUsSection" && _id == "homeContactUsSection"][0]{
  title,
  subtitle,
  contactInfo{
    phone,
    email,
    address
  },
  images[]{
    asset->{
      _id,
      _ref,
      url
    }
  }
}`;

export async function getContactUsSection(): Promise<
  ContactUsSectionData | null
> {
  try {
    const data = await client.fetch<ContactUsSectionData>(CONTACT_US_QUERY);
    return data;
  } catch (error) {
    console.error("Error fetching contact us section:", error);
    return null;
  }
}
