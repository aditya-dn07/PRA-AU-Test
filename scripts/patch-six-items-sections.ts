/**
 * Ensure MARKET SNAPSHOT, WHO THEY'RE FOR, and WHAT SETS US APART sections
 * each have exactly 6 items across all sales and developer pages.
 *
 * Run: pnpm run patch:six-items-sections
 */

import { createClient } from "@sanity/client";
import { config } from "dotenv";
import { join } from "path";

config({ path: join(process.cwd(), ".env") });
config({ path: join(process.cwd(), ".env.local") });

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET;
const apiToken = process.env.SANITY_API_TOKEN;

if (!projectId || !dataset || !apiToken) {
  throw new Error(
    "Missing NEXT_PUBLIC_SANITY_PROJECT_ID, NEXT_PUBLIC_SANITY_DATASET, or SANITY_API_TOKEN"
  );
}

const client = createClient({
  projectId,
  dataset,
  apiVersion: "2024-01-01",
  useCdn: false,
  token: apiToken,
});

const MARKET_SNAPSHOT_DEFAULT_BENEFITS = [
  "Competitive property prices compared to other capital cities",
  "Strong population growth and employment opportunities",
  "Modern housing designed for current lifestyle needs",
  "Reliable rental demand in well-located suburbs",
  "Lower maintenance compared to older housing stock",
  "Ongoing infrastructure investment supporting long-term growth",
];

const WHO_FOR_ICONS = [
  "user",
  "paint-house",
  "document-dollor",
  "magnify-money",
  "man-bulb",
  "bulb-gear",
];

const WHO_FOR_DEFAULT_CARDS = [
  {
    title: "First-home buyers entering the market",
    description:
      "Ideal for first-home buyers looking to enter the Perth market with a quality, low-maintenance home.",
  },
  {
    title: "Investors seeking strong rental appeal",
    description:
      "Strong rental demand and yields make our townhouses an attractive option for investors.",
  },
  {
    title: "Downsizers wanting low-maintenance living",
    description:
      "Downsize without compromising on quality—low maintenance and modern living in one.",
  },
  {
    title: "Professionals wanting proximity to transport and amenities",
    description:
      "Well-located townhouses close to transport, schools, and amenities for busy professionals.",
  },
  {
    title: "Growing families needing space and value",
    description:
      "Practical layouts and modern finishes suited to family life and long-term value.",
  },
  {
    title: "Interstate or overseas buyers",
    description:
      "Quality property in a growth market with clear process and fixed pricing.",
  },
];

const WHAT_SETS_APART_DEFAULT_CARDS = [
  {
    title: "Proven Experience",
    description: "Track record of delivering quality projects across Perth.",
    icon: "default",
  },
  {
    title: "Quality Build",
    description: "Premium materials and craftsmanship in every project.",
    icon: "paint-house",
  },
  {
    title: "Transparent Process",
    description: "Clear communication from concept to handover.",
    icon: "document-dollor",
  },
  {
    title: "Strong Locations",
    description:
      "Developments in well-connected suburbs with growth potential.",
    icon: "magnify-money",
  },
  {
    title: "Fixed-Price Certainty",
    description: "Clear pricing and defined inclusions for buyer confidence.",
    icon: "man-bulb",
  },
  {
    title: "Australian Standards",
    description:
      "Construction that meets Australian building standards and warranties.",
    icon: "bulb-gear",
  },
];

const DEVELOPER_BENEFITS_DEFAULT = [
  "Lower maintenance than standalone houses",
  "Strong rental demand in well-connected locations",
  "Efficient land use in growing suburbs",
  "Ideal for first-home buyers and investors",
  "Modern designs with premium finishes",
  "Contemporary layouts meeting current standards",
];

function padBenefits(
  existing: string[] | undefined,
  defaults: string[]
): string[] {
  const arr = existing ?? [];
  return Array.from({ length: 6 }, (_, i) => arr[i] ?? defaults[i]);
}

function padWhoForCards(
  existing: Array<{ title?: string; description?: string; icon?: string }> | undefined
): Array<{ title: string; description: string; icon: string }> {
  const arr = existing ?? [];
  return Array.from({ length: 6 }, (_, i) => {
    const ex = arr[i];
    const def = WHO_FOR_DEFAULT_CARDS[i];
    const icon = WHO_FOR_ICONS[i];
    return {
      title: ex?.title && ex.title.trim() ? ex.title : def.title,
      description:
        ex?.description && String(ex.description).trim()
          ? ex.description
          : def.description,
      icon:
        ex?.icon && ex.icon !== "default" ? ex.icon : icon,
    };
  });
}

function padWhatSetsApartCards(
  existing: Array<{ title?: string; description?: string; icon?: string }> | undefined
): Array<{ title: string; description: string; icon: string }> {
  const arr = existing ?? [];
  return Array.from({ length: 6 }, (_, i) => {
    const ex = arr[i];
    const def = WHAT_SETS_APART_DEFAULT_CARDS[i];
    return {
      title: ex?.title && ex.title.trim() ? ex.title : def.title,
      description:
        ex?.description && String(ex.description).trim()
          ? ex.description
          : def.description,
      icon: ex?.icon && ex.icon !== "default" ? ex.icon : def.icon,
    };
  });
}

async function patchSixItemsSections() {
  console.log(
    "Patching MARKET SNAPSHOT, WHO THEY'RE FOR, WHAT SETS US APART to 6 items...\n"
  );

  const docs = await client.fetch<
    {
      _id: string;
      slug: { current: string } | null;
      pageVariant?: string;
      whyTownhousesPopularitySection?: { benefits?: string[] };
      whyTownhousesSection?: { benefits?: string[] };
      townhousesIdealForSection?: {
        cards?: Array<{ title?: string; description?: string; icon?: string }>;
      };
      whatMakesPRADifferentSection?: {
        cards?: Array<{ title?: string; description?: string; icon?: string }>;
      };
      strengthsSection?: {
        cards?: Array<{ title?: string; description?: string; icon?: string }>;
      };
    }[]
  >(
    `*[_type == "seoAndOtherPages" && defined(slug.current)]{
      _id,
      slug,
      pageVariant,
      whyTownhousesPopularitySection{ benefits },
      whyTownhousesSection{ benefits },
      townhousesIdealForSection{ cards },
      whatMakesPRADifferentSection{ cards },
      strengthsSection{ cards }
    }`
  );

  if (!docs?.length) {
    console.log("No SEO pages found.");
    return;
  }

  for (const doc of docs) {
    const slug = doc.slug?.current ?? doc._id;
    const isForSale = doc.pageVariant === "forSale";

    const patches: Record<string, unknown> = {};

    if (isForSale) {
      if (doc.whyTownhousesPopularitySection) {
        patches["whyTownhousesPopularitySection.benefits"] = padBenefits(
          doc.whyTownhousesPopularitySection.benefits,
          MARKET_SNAPSHOT_DEFAULT_BENEFITS
        );
      }
      if (doc.townhousesIdealForSection) {
        patches["townhousesIdealForSection.cards"] = padWhoForCards(
          doc.townhousesIdealForSection.cards
        );
      }
      if (doc.whatMakesPRADifferentSection) {
        patches["whatMakesPRADifferentSection.cards"] = padWhatSetsApartCards(
          doc.whatMakesPRADifferentSection.cards
        );
      }
    } else {
      if (doc.whyTownhousesSection) {
        patches["whyTownhousesSection.benefits"] = padBenefits(
          doc.whyTownhousesSection.benefits,
          DEVELOPER_BENEFITS_DEFAULT
        );
      }
      if (doc.strengthsSection) {
        patches["strengthsSection.cards"] = padWhatSetsApartCards(
          doc.strengthsSection.cards
        );
      } else {
        patches["strengthsSection"] = {
          smallHeading: "WHAT SETS US APART",
          mainHeading: "What Sets Us Apart",
          cards: padWhatSetsApartCards(undefined),
        };
      }
    }

    if (Object.keys(patches).length === 0) continue;

    try {
      await client.patch(doc._id).set(patches).commit();
      console.log(`  ✓ ${slug}`);
    } catch (err) {
      console.error(`  ✗ ${slug}:`, err);
    }
  }

  console.log("\n✅ All sections updated to 6 items in Sanity.");
}

patchSixItemsSections()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });
