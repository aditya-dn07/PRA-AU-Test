import { AU_GENERAL_ENQUIRY_PHONE } from "@/lib/link-url";
import { client } from "@/sanity/lib/client";

export interface HomeContactSectionData {
  heading: string;
  content: string;
  contentRich?: import("sanity").PortableTextBlock[];
  email: string;
  phone: string;
  image?: {
    alt?: string;
    asset?: {
      _id?: string;
      _ref?: string;
      url?: string;
    };
  };
}

const HOME_CONTACT_QUERY = `*[_type == "homeContactSection" && _id == "homeContactSection"][0]{
  heading,
  content,
  email,
  phone,
  image{
    alt,
    asset->{
      _id,
      _ref,
      url
    }
  }
}`;

export async function getHomeContactSection(): Promise<
  HomeContactSectionData | null
> {
  try {
    const data = await client.fetch<HomeContactSectionData>(
      HOME_CONTACT_QUERY
    );
    return data;
  } catch (error) {
    console.error("Error fetching home contact section:", error);
    return null;
  }
}

// Fallback data
export const fallbackHomeContactData: HomeContactSectionData = {
  heading: "CONTACT US",
  content:
    "Contact us today to book a visit and take the first step towards discovering your perfect house.",
  email: "paiman@pradevelopments.com.au",
  phone: AU_GENERAL_ENQUIRY_PHONE,
};
