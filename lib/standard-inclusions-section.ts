import { client } from "@/sanity/lib/client";
import { getSanityImageUrl } from "@/lib/sanity-image";

export interface StandardInclusionsSectionData {
  sectionLabel: string;
  heading: string;
  bullets: string[];
  ctaText: string;
  ctaLink: string;
  rightSideImages?: string[];
}

const STANDARD_INCLUSIONS_QUERY = `*[_type == "homeStandardInclusionsSection" && _id == "homeStandardInclusionsSection"][0]{
  sectionLabel,
  heading,
  bullets,
  ctaText,
  ctaLink,
  rightSideImages[]{
    asset->{
      _id,
      _ref,
      url
    }
  }
}`;

export async function getStandardInclusionsSection(): Promise<StandardInclusionsSectionData | null> {
  try {
    const data = await client.fetch<any>(STANDARD_INCLUSIONS_QUERY);
    if (!data) return null;
    const rightSideImages =
      data.rightSideImages
        ?.map((item: { asset?: { _id?: string; _ref?: string; url?: string } }) =>
          getSanityImageUrl(item?.asset)
        )
        .filter(Boolean) ?? [];
    return {
      sectionLabel: data.sectionLabel ?? "STANDARD INCLUSIONS",
      heading: data.heading ?? "What's Included in Every Home",
      bullets: Array.isArray(data.bullets) ? data.bullets : [],
      ctaText: data.ctaText ?? "Download Full Inclusions List",
      ctaLink: data.ctaLink ?? "/inclusions-list",
      rightSideImages,
    };
  } catch (error) {
    console.error("Error fetching standard inclusions section:", error);
    return null;
  }
}

export const fallbackStandardInclusionsData: StandardInclusionsSectionData = {
  sectionLabel: "STANDARD INCLUSIONS",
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
