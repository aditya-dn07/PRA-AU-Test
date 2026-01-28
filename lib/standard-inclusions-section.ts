import { client } from "@/sanity/lib/client";

export interface StandardInclusionsSectionData {
  sectionLabel: string;
  heading: string;
  bullets: string[];
  ctaText: string;
  ctaLink: string;
}

const STANDARD_INCLUSIONS_QUERY = `*[_type == "homeStandardInclusionsSection" && _id == "homeStandardInclusionsSection"][0]{
  sectionLabel,
  heading,
  bullets,
  ctaText,
  ctaLink
}`;

export async function getStandardInclusionsSection(): Promise<StandardInclusionsSectionData | null> {
  try {
    const data = await client.fetch<any>(STANDARD_INCLUSIONS_QUERY);
    if (!data) return null;
    return {
      sectionLabel: data.sectionLabel ?? "STANDARD INCLUSIONS (VALUE SECTION)",
      heading: data.heading ?? "What's Included in Every Home",
      bullets: Array.isArray(data.bullets) ? data.bullets : [],
      ctaText: data.ctaText ?? "Download Full Inclusions List",
      ctaLink: data.ctaLink ?? "/inclusions-list",
    };
  } catch (error) {
    console.error("Error fetching standard inclusions section:", error);
    return null;
  }
}

export const fallbackStandardInclusionsData: StandardInclusionsSectionData = {
  sectionLabel: "STANDARD INCLUSIONS (VALUE SECTION)",
  heading: "What's Included in Every Home",
  bullets: [
    "Designer kitchen with cooktop, oven & dishwasher",
    "Driveway & full landscaping",
    "Heat pump & energy‑efficient fittings",
    "Premium bathroom fittings",
    "Turnkey ready (no extra surprise costs)",
  ],
  ctaText: "Download Full Inclusions List",
  ctaLink: "/inclusions-list",
};
