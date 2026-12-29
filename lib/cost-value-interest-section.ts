import { client } from "@/sanity/lib/client";

export interface CostValueInterestSectionData {
  backgroundImage?: {
    asset?: {
      _id?: string;
      _ref?: string;
      url?: string;
    };
  };
  averagePropertyPrice?: string;
  annualValueGrowth?: string;
  currentMortgageRates?: string;
  sourceDetails?: string;
}

const COST_VALUE_INTEREST_QUERY = `*[_type == "homeCostValueInterestSection" && _id == "homeCostValueInterestSection"][0]{
  backgroundImage{
    asset->{
      _id,
      _ref,
      url
    }
  },
  averagePropertyPrice,
  annualValueGrowth,
  currentMortgageRates,
  sourceDetails
}`;

export async function getCostValueInterestSection(): Promise<
  CostValueInterestSectionData | null
> {
  try {
    const data = await client.fetch<CostValueInterestSectionData>(
      COST_VALUE_INTEREST_QUERY
    );
    return data;
  } catch (error) {
    console.error("Error fetching cost value interest section:", error);
    return null;
  }
}
