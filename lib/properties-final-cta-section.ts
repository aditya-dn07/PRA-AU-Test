import { client } from "@/sanity/lib/client";

export interface PropertiesFinalCTASectionData {
  heading: string;
  content: string;
  contentRich?: import("sanity").PortableTextBlock[];
  primaryCtaText: string;
  primaryCtaLink: string;
  secondaryCtaText: string;
  secondaryCtaLink: string;
}

const FINAL_CTA_QUERY = `*[_type == "propertiesFinalCTASection" && _id == "propertiesFinalCTASection"][0] {
  heading,
  content,
  primaryCtaText,
  primaryCtaLink,
  secondaryCtaText,
  secondaryCtaLink
}`;

export async function getPropertiesFinalCTASection(): Promise<PropertiesFinalCTASectionData | null> {
  try {
    const data = await client.fetch<PropertiesFinalCTASectionData | null>(
      FINAL_CTA_QUERY
    );
    return data;
  } catch (error) {
    console.error("Failed to fetch properties final CTA section:", error);
    return null;
  }
}

// Fallback data
export const fallbackFinalCTAData: PropertiesFinalCTASectionData = {
  heading: "Ready to Find the Right Property in Perth?",
  content:
    "Tell us what you're looking for and our team will guide you through available and upcoming properties in Belmont and surrounding suburbs.",
  primaryCtaText: "👉 View Available Properties",
  primaryCtaLink: "#properties-grid",
  secondaryCtaText: "Contact Us",
  secondaryCtaLink: "/contact-us",
};
