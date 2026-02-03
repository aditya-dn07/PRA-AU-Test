/**
 * Patch Building Features subtitle on developer SEO pages in Sanity.
 * Sets buildingFeaturesSection.subtitle for each page. Run once to seed subtitles.
 *
 * Run: pnpm run patch:building-features-subtitles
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

/** Slug -> Building Features subtitle (from Sanity after run). */
const SUBTITLES_BY_SLUG: Record<string, string> = {
  "perth-townhouse-developers":
    "Changing household needs and growing demand for low-maintenance living have positioned townhouses as a practical alternative to traditional detached homes.",
  "perth-turnkey-homes-developers":
    "Every PRA Australia project is guided by a disciplined development philosophy. We focus on quality over volume, selecting sites that support sustainable density and future growth.",
  "perth-homes-developers":
    "We believe well-designed homes should support daily routines, future needs, and long-term durability. Our planning process prioritises functionality, comfort, and compliance rather than unnecessary complexity.",
  "perth-apartment-developers":
    "PRA operates with a development-first mindset rather than a volume construction approach. Every apartment project is assessed for location suitability, demographic demand and planning viability before proceeding.",
  "perth-investment-property-developers":
    "PRA approaches every project as an investment product, not just a construction exercise. Site selection is guided by data-driven analysis, including rental demand, demographic trends and local infrastructure planning.",
  "belmont-property-developers":
    "PRA approaches development with a strong emphasis on suitability rather than scale. Each Belmont project is assessed against local planning requirements, neighbourhood character and market demand before proceeding.",
  "belmont-homes-developers":
    "PRA applies a considered, location-specific approach to home development. Each project is assessed against Belmont's planning framework, local market demand and long-term suitability before proceeding.",
  "belmont-townhouse-developers":
    "PRA applies a structured, location-specific approach to townhouse development. Each project is assessed against Belmont's planning framework, local buyer demand and long-term suitability before proceeding.",
  "belmont-turnkey-homes-developers":
    "PRA takes a disciplined approach to turnkey home development, focusing on suitability rather than volume. Each Belmont project is assessed against planning controls, neighbourhood character and market demand before progressing.",
  "belmont-investment-property-developers":
    "PRA approaches every project as an investment product, not just a construction exercise. Site selection is guided by data-driven analysis, including rental demand, demographic trends and local infrastructure planning.",
};

async function patchBuildingFeaturesSubtitles() {
  for (const [slug, subtitle] of Object.entries(SUBTITLES_BY_SLUG)) {
    const docId = `seoPage-${slug}`;
    const doc = await client.getDocument(docId);
    if (!doc) {
      console.warn(`  ⚠ ${slug}: document not found, skip`);
      continue;
    }
    if (doc.pageVariant !== "developer") {
      console.warn(`  ⚠ ${slug}: not a developer page, skip`);
      continue;
    }
    await client
      .patch(docId)
      .set({ "buildingFeaturesSection.subtitle": subtitle })
      .commit();
    console.log(`  ✓ ${slug}`);
  }
  console.log("\n✅ Building Features subtitles updated in Sanity.");
}

patchBuildingFeaturesSubtitles()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });
