import { createClient } from "next-sanity";
import { getSanityImageUrl } from "@/lib/sanity-image";

// Use no-CDN client for Standard Inclusions so Sanity image updates show immediately
const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET!,
  apiVersion: "2024-01-01",
  useCdn: false, // bypass CDN cache so image updates appear right after publish
});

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
    const data = await client.fetch<any>(STANDARD_INCLUSIONS_QUERY, {}, {
      next: { revalidate: 0 },
    });
    if (!data) return null;
    const rightSideImages =
      data.rightSideImages
        ?.map((item: { asset?: { _id?: string; _ref?: string; url?: string } }) =>
          getSanityImageUrl(item) // pass full item (has asset), not item.asset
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

/** Convert page-specific Standard Inclusions from SEO page to section data. Returns null if empty. */
export function convertPageStandardInclusionsToSectionData(
  section: {
    sectionLabel?: string;
    heading?: string;
    bullets?: string[];
    ctaText?: string;
    ctaLink?: string;
    rightSideImages?: Array<{
      asset?: { _id?: string; _ref?: string; url?: string };
    }>;
  } | null
): StandardInclusionsSectionData | null {
  if (!section) return null;
  const hasContent =
    (section.heading && section.heading.trim()) ||
    (Array.isArray(section.bullets) && section.bullets.length > 0) ||
    (Array.isArray(section.rightSideImages) && section.rightSideImages.length > 0);
  if (!hasContent) return null;

  const rightSideImages =
    section.rightSideImages
      ?.map((item) => getSanityImageUrl(item))
      .filter(Boolean) ?? [];

  return {
    sectionLabel: section.sectionLabel ?? "STANDARD INCLUSIONS",
    heading: section.heading ?? "What's Included in Every Home",
    bullets: Array.isArray(section.bullets) ? section.bullets : [],
    ctaText: section.ctaText ?? "Download Full Inclusions List",
    ctaLink: section.ctaLink ?? "/inclusions-list",
    rightSideImages,
  };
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
