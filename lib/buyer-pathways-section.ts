import { client } from "@/sanity/lib/client";

export interface BuyerType {
  title: string;
  points: string[];
}

export interface HomeBuyerPathwaysSectionData {
  sectionLabel: string;
  heading: string;
  buyerTypes: BuyerType[];
}

const BUYER_PATHWAYS_QUERY = `*[_type == "homeBuyerPathwaysSection" && _id == "homeBuyerPathwaysSection"][0]{
  sectionLabel,
  heading,
  buyerTypes[]{
    title,
    points
  }
}`;

export async function getHomeBuyerPathwaysSection(): Promise<HomeBuyerPathwaysSectionData | null> {
  try {
    const data = await client.fetch<any>(BUYER_PATHWAYS_QUERY);
    if (!data) return null;
    return {
      sectionLabel: data.sectionLabel ?? "Buying pathways",
      heading: data.heading ?? "Buying Pathways for Different Buyers",
      buyerTypes: data.buyerTypes ?? [],
    };
  } catch (error) {
    console.error("Error fetching home buyer pathways section:", error);
    return null;
  }
}

export const fallbackBuyerPathwaysData: HomeBuyerPathwaysSectionData = {
  sectionLabel: "Buying pathways",
  heading: "Buying Pathways for Different Buyers",
  buyerTypes: [
    {
      title: "First-Home Buyers",
      points: [
        "Fixed pricing with no hidden costs, so budgeting is clear from day one",
        "Practical, low-maintenance layouts designed for everyday living",
        "Turnkey inclusions meaning you can move in immediately after settlement",
        "Straightforward contracts and a guided buying process",
        "Support from trusted partners for finance and purchasing guidance",
      ],
    },
    {
      title: "Property Investors",
      points: [
        "Properties designed around rental demand and tenant appeal",
        "Low-maintenance materials to reduce ongoing ownership costs",
        "Suburb selection based on growth fundamentals, not speculation",
        "Clear yield potential with realistic pricing and inclusions",
        "Guidance on comparing properties and understanding long-term performance",
      ],
    },
  ],
};
