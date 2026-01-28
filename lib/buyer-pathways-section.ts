import { client } from "@/sanity/lib/client";

export interface GovernmentSupportItem {
  title: string;
  points?: string[];
}

export interface BuyerPathwayTile {
  title: string;
  copy: string;
  buttonText: string;
  href: string;
}

export interface HomeBuyerPathwaysSectionData {
  sectionLabel: string;
  heading: string;
  governmentSupportHeading: string;
  governmentSupportIntro: string;
  governmentSupportItems: GovernmentSupportItem[];
  tiles: BuyerPathwayTile[];
}

const BUYER_PATHWAYS_QUERY = `*[_type == "homeBuyerPathwaysSection" && _id == "homeBuyerPathwaysSection"][0]{
  sectionLabel,
  heading,
  governmentSupportHeading,
  governmentSupportIntro,
  governmentSupportItems[]{
    title,
    points
  },
  tiles[]{
    title,
    copy,
    buttonText,
    href
  }
}`;

export async function getHomeBuyerPathwaysSection(): Promise<HomeBuyerPathwaysSectionData | null> {
  try {
    const data = await client.fetch<any>(BUYER_PATHWAYS_QUERY);
    if (!data) return null;
    return {
      sectionLabel: data.sectionLabel ?? "First-home buyer and investor pathways",
      heading: data.heading ?? "Choose the path that fits you",
      governmentSupportHeading:
        data.governmentSupportHeading ??
        "Government Support for First Home Buyers in Perth",
      governmentSupportIntro:
        data.governmentSupportIntro ??
        "The Western Australian Government offers various incentives to help first-time buyers enter the market:",
      governmentSupportItems: data.governmentSupportItems ?? [],
      tiles: data.tiles ?? [],
    };
  } catch (error) {
    console.error("Error fetching home buyer pathways section:", error);
    return null;
  }
}

export const fallbackBuyerPathwaysData: HomeBuyerPathwaysSectionData = {
  sectionLabel: "First-home buyer and investor pathways",
  heading: "Choose the path that fits you",
  governmentSupportHeading:
    "Government Support for First Home Buyers in Perth",
  governmentSupportIntro:
    "The Western Australian Government offers various incentives to help first-time buyers enter the market:",
  governmentSupportItems: [
    {
      title: "First Home Owner Grant (FHOG)",
      points: [
        "$10,000 grant for new homes up to $750,000",
        "If you buy North of Perth (e.g. Broome) you can receive a grant of $10,000 for new homes up to $1,000,000",
      ],
    },
    {
      title: "Stamp Duty Exemptions",
      points: [
        "No stamp duty for properties under $500,000",
        "Discounted stamp duty for homes between $500,000 and $600,000",
      ],
    },
    {
      title: "First Home Guarantee (FHG)",
      points: [
        "Eligible buyers can purchase a home with just 5% deposit, without the need for LMI.",
      ],
    },
    {
      title: "Keystart Home Loans (Exclusive to WA)",
      points: [
        "Low-deposit home loans designed to help first home buyers with smaller savings.",
        "Eligible First Home Buyers need just a 5% deposit",
      ],
    },
  ],
  tiles: [
    {
      title: "First-home buyers",
      copy: "Transparent pricing, practical layouts, move-in ready inclusions, and a clear buying process.",
      buttonText: "First-home buyer guide",
      href: "/first-home-buyer-guide",
    },
    {
      title: "Investors",
      copy: "Learn what to check before buying, what impacts rental demand, and how to compare suburbs fairly.",
      buttonText: "Investment guide",
      href: "/investment-guide",
    },
  ],
};
