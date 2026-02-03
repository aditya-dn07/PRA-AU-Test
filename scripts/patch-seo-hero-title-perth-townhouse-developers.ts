/**
 * Patch the hero section title for the Perth Townhouse Developers page in Sanity.
 * Sets bannerSection.heading to "A New Standard of\nLiving".
 *
 * Run: pnpm run patch:seo-hero-perth-townhouse-developers
 */

import { createClient } from "@sanity/client";
import { config } from "dotenv";

config();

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

const DOC_ID = "seoPage-perth-townhouse-developers";
const NEW_HERO_HEADING = "A New Standard of\nLiving";

async function patchHeroTitle() {
  const doc = await client.getDocument(DOC_ID);
  if (!doc) {
    console.warn(`Document ${DOC_ID} not found. Run seed:perth-townhouse-developers first.`);
    process.exit(1);
  }

  await client
    .patch(DOC_ID)
    .set({ "bannerSection.heading": NEW_HERO_HEADING })
    .commit();

  console.log(`✓ Updated hero title for /perth-townhouse-developers to "${NEW_HERO_HEADING.replace(/\n/g, " ")}"`);
  console.log("  Visit: http://localhost:3000/perth-townhouse-developers");
}

patchHeroTitle()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });
