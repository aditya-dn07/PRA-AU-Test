import { client } from "@/sanity/lib/client";

export interface PropertiesBuyerPathwaysSectionData {
  heading: string;
  firstHomeBuyerTitle: string;
  firstHomeBuyerDescription: string;
  firstHomeBuyerDescriptionRich?: import("sanity").PortableTextBlock[];
  firstHomeBuyerCtaText: string;
  firstHomeBuyerCtaLink: string;
  firstHomeBuyerImage?: {
    asset?: {
      _id?: string;
      _ref?: string;
      url?: string;
    };
  };
  investorTitle: string;
  investorDescription: string;
  investorDescriptionRich?: import("sanity").PortableTextBlock[];
  investorCtaText: string;
  investorCtaLink: string;
  investorImage?: {
    asset?: {
      _id?: string;
      _ref?: string;
      url?: string;
    };
  };
}

export async function getPropertiesBuyerPathwaysSection(): Promise<PropertiesBuyerPathwaysSectionData> {
  try {
    const query = `*[_type == "propertiesBuyerPathwaysSection"][0]{
      heading,
      firstHomeBuyerTitle,
      firstHomeBuyerDescription,
      firstHomeBuyerCtaText,
      firstHomeBuyerCtaLink,
      "firstHomeBuyerImage": firstHomeBuyerImage{
        asset->{
          _id,
          _ref,
          url
        }
      },
      investorTitle,
      investorDescription,
      investorCtaText,
      investorCtaLink,
      "investorImage": investorImage{
        asset->{
          _id,
          _ref,
          url
        }
      }
    }`;

    const data = await client.fetch<PropertiesBuyerPathwaysSectionData>(query);

    if (!data) {
      // Return default values if no data found
      return {
        heading: "Choose the Path That Fits You",
        firstHomeBuyerTitle: "First‑Home Buyers",
        firstHomeBuyerDescription:
          "Affordable, practical homes with clear pricing and guidance throughout the process.",
        firstHomeBuyerCtaText: "First‑Home Buyer Guide",
        firstHomeBuyerCtaLink: "/first-home-buyer-guide",
        investorTitle: "Investors",
        investorDescription:
          "Properties selected for location strength, demand, and long‑term value.",
        investorCtaText: "Investment Guide",
        investorCtaLink: "/investment-guide",
      };
    }

    return data;
  } catch (error) {
    console.error("Error fetching buyer pathways section:", error);
    // Return default values on error
    return {
      heading: "Choose the Path That Fits You",
      firstHomeBuyerTitle: "First‑Home Buyers",
      firstHomeBuyerDescription:
        "Affordable, practical homes with clear pricing and guidance throughout the process.",
      firstHomeBuyerCtaText: "First‑Home Buyer Guide",
      firstHomeBuyerCtaLink: "/first-home-buyer-guide",
      investorTitle: "Investors",
      investorDescription:
        "Properties selected for location strength, demand, and long‑term value.",
      investorCtaText: "Investment Guide",
      investorCtaLink: "/investment-guide",
    };
  }
}
