/**
 * Patch the hero section for the Perth Townhouse Developers page in Sanity.
 * Sets bannerSection.title (small) = "A New Standard of Living"
 * Sets bannerSection.heading (big) = "Perth Townhouse Developers"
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
const HERO_SUBTITLE = "A New Standard of Living";
const HERO_HEADING = "Perth Townhouse Developers in Australia";

async function patchHeroTitle() {
  const doc = await client.getDocument(DOC_ID);
  if (!doc) {
    console.warn(
      `Document ${DOC_ID} not found. Run seed:perth-townhouse-developers first.`
    );
    process.exit(1);
  }

  await client
    .patch(DOC_ID)
    .set({
      "bannerSection.title": HERO_SUBTITLE,
      "bannerSection.heading": HERO_HEADING,
    })
    .commit();

  console.log(
    `✓ Updated hero: subtitle="${HERO_SUBTITLE.replace(/\n/g, " ")}", heading="${HERO_HEADING}"`
  );
  console.log("  Visit: http://localhost:3000/perth-townhouse-developers");
}

patchHeroTitle()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });
