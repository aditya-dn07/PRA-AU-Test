/**
 * Ensure every for-sale SEO page has exactly 6 cards in townhousesIdealForSection
 * with distinct icons (user, paint-house, document-dollor, magnify-money, man-bulb, bulb-gear).
 * Run: pnpm run patch:who-for-cards-six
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

const ICON_NAMES = [
  "user",
  "paint-house",
  "document-dollor",
  "magnify-money",
  "man-bulb",
  "bulb-gear",
];

const DEFAULT_CARDS = [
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

async function patchWhoForCards() {
  const docs = await client.fetch<
    {
      _id: string;
      slug: { current: string } | null;
      townhousesIdealForSection?: {
        mainHeading?: string;
        cards?: Array<{
          title?: string;
          description?: string;
          icon?: string;
        }>;
      };
    }[]
  >(
    `*[_type == "seoAndOtherPages" && pageVariant == "forSale" && defined(townhousesIdealForSection.mainHeading)]{
      _id,
      slug,
      townhousesIdealForSection
    }`
  );

  if (!docs?.length) {
    console.log("No for-sale pages with WHO THEY'RE FOR section found.");
    return;
  }

  for (const doc of docs) {
    const slug = doc.slug?.current ?? doc._id;
    const section = doc.townhousesIdealForSection;
    const existing = section?.cards ?? [];
    const cards: Array<{ title: string; description: string; icon: string }> = [];

    for (let i = 0; i < 6; i++) {
      const existingCard = existing[i];
      const defaultCard = DEFAULT_CARDS[i];
      const icon = ICON_NAMES[i];
      if (
        existingCard?.title &&
        existingCard?.description &&
        String(existingCard.description).trim()
      ) {
        cards.push({
          title: existingCard.title,
          description: existingCard.description,
          icon:
            existingCard.icon && existingCard.icon !== "default"
              ? existingCard.icon
              : icon,
        });
      } else {
        cards.push({
          title: defaultCard.title,
          description: defaultCard.description,
          icon,
        });
      }
    }

    await client
      .patch(doc._id)
      .set({
        "townhousesIdealForSection.cards": cards,
      })
      .commit();

    console.log(`  ✓ ${slug}`);
  }

  console.log("\n✅ WHO THEY'RE FOR section updated to 6 cards with icons in Sanity.");
}

patchWhoForCards()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error("Fatal error:", err);
    process.exit(1);
  });
