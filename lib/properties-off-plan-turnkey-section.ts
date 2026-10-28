import { client } from "@/sanity/lib/client";

export interface PropertiesOffPlanTurnkeySectionData {
  heading: string;
  content: string;
  contentRich?: import("sanity").PortableTextBlock[];
  keyAssurances: string[];
  buyingOffPlanText: string;
  buyingOffPlanLink: string;
  turnkeyHomesText: string;
  turnkeyHomesLink: string;
  offPlanImage?: {
    asset?: {
      _id?: string;
      _ref?: string;
      url?: string;
    };
  };
  turnkeyImage?: {
    asset?: {
      _id?: string;
      _ref?: string;
      url?: string;
    };
  };
}

export async function getPropertiesOffPlanTurnkeySection(): Promise<PropertiesOffPlanTurnkeySectionData> {
  try {
    const query = `*[_type == "propertiesOffPlanTurnkeySection"][0]{
      heading,
      content,
      keyAssurances,
      buyingOffPlanText,
      buyingOffPlanLink,
      turnkeyHomesText,
      turnkeyHomesLink,
      "offPlanImage": offPlanImage{
        asset->{
          _id,
          _ref,
          url
        }
      },
      "turnkeyImage": turnkeyImage{
        asset->{
          _id,
          _ref,
          url
        }
      }
    }`;

    const data = await client.fetch<PropertiesOffPlanTurnkeySectionData>(query);

    if (!data) {
      // Return default values if no data found
      return {
        heading: "Move‑In Ready & Off‑the‑Plan Options",
        content:
          "Some buyers prefer immediate certainty, while others are open to off‑the‑plan opportunities. PRA Developments offers both, with a clear explanation of pricing, timelines, and inclusions.",
        keyAssurances: [
          "Fixed‑price contracts",
          "Clear documentation",
          "Australian‑standard warranties",
          "Transparent communication",
        ],
        buyingOffPlanText: "Buying Off the Plan",
        buyingOffPlanLink: "/buying-off-the-plan-guide",
        turnkeyHomesText: "Turnkey Homes",
        turnkeyHomesLink: "/perth-turnkey-homes-developers",
      };
    }

    return data;
  } catch (error) {
    console.error("Error fetching off-plan turnkey section:", error);
    // Return default values on error
    return {
      heading: "Move‑In Ready & Off‑the‑Plan Options",
      content:
        "Some buyers prefer immediate certainty, while others are open to off‑the‑plan opportunities. PRA Developments offers both, with a clear explanation of pricing, timelines, and inclusions.",
      keyAssurances: [
        "Fixed‑price contracts",
        "Clear documentation",
        "Australian‑standard warranties",
        "Transparent communication",
      ],
      buyingOffPlanText: "Buying Off the Plan",
      buyingOffPlanLink: "/buying-off-the-plan-guide",
      turnkeyHomesText: "Turnkey Homes",
      turnkeyHomesLink: "/perth-turnkey-homes-developers",
    };
  }
}
