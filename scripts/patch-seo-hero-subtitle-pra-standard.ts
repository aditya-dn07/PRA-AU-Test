/**
 * Patch the hero section small title (bannerSection.title) on ALL SEO pages in Sanity.
 * Changes "A New Standard of Living" → "The PRA Standard"
 *
 * Run: pnpm run patch:seo-hero-subtitle-pra-standard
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

const NEW_HERO_SUBTITLE = "The PRA Standard";

async function patchAllSEOPages() {
  const docs = await client.fetch<
    { _id: string; "slug.current": string }[]
  >(
    `*[_type == "seoAndOtherPages" && defined(slug.current)]{ _id, "slug.current": slug.current }`
  );

  if (!docs || docs.length === 0) {
    console.log("No seoAndOtherPages documents found in Sanity.");
    process.exit(0);
  }

  console.log(`Found ${docs.length} SEO page(s). Updating bannerSection.title to "${NEW_HERO_SUBTITLE}"...\n`);

  for (const doc of docs) {
    const slug = doc["slug.current"] || doc._id;
    try {
      await client
        .patch(doc._id)
        .set({ "bannerSection.title": NEW_HERO_SUBTITLE })
        .commit();
      console.log(`  ✓ ${slug}`);
    } catch (err) {
      console.error(`  ✗ ${slug}:`, err);
    }
  }

  console.log(`\n✅ Hero subtitle updated to "${NEW_HERO_SUBTITLE}" on all SEO pages.`);
}

patchAllSEOPages()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });
