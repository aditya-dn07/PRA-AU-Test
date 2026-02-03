/**
 * Add the TYPES section left-column image to all for-sale SEO pages in Sanity.
 * Uploads public/homepage/properties/house1.webp once and sets it on each page's
 * typesOfTownhousesSection.image. Run once so every sales page shows the image.
 *
 * Run: pnpm run patch:types-section-image
 */

import { createClient } from "@sanity/client";
import { config } from "dotenv";
import { readFile } from "fs/promises";
import { basename, join } from "path";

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

const DEFAULT_IMAGE_PATH = join(
  process.cwd(),
  "public",
  "homepage",
  "properties",
  "house1.webp"
);

async function uploadImage(): Promise<string> {
  const imageBuffer = await readFile(DEFAULT_IMAGE_PATH);
  const filename = basename(DEFAULT_IMAGE_PATH);
  const asset = await client.assets.upload("image", imageBuffer, {
    filename,
  });
  return asset._id;
}

async function patchTypesSectionImage() {
  console.log("Uploading default TYPES section image from public...");
  const assetId = await uploadImage();
  const imageRef = {
    _type: "image" as const,
    asset: { _type: "reference" as const, _ref: assetId },
  };

  console.log("Fetching all for-sale SEO pages that have a TYPES section...");
  const docs = await client.fetch<
    { _id: string; slug: { current: string } | null }[]
  >(
    `*[_type == "seoAndOtherPages" && pageVariant == "forSale" && defined(slug.current) && defined(typesOfTownhousesSection.heading)]{ _id, slug }`
  );

  if (!docs?.length) {
    console.log("No for-sale pages found. Done.");
    return;
  }

  console.log(`Patching ${docs.length} page(s)...`);
  for (const doc of docs) {
    const slug = doc.slug?.current ?? "";
    const docId = doc._id;
    await client
      .patch(docId)
      .set({
        "typesOfTownhousesSection.image": imageRef,
      })
      .commit();
    console.log(`  ✓ ${slug}`);
  }

  console.log("\n✅ TYPES section image added in Sanity for all for-sale pages.");
}

patchTypesSectionImage()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error("Fatal error:", err);
    process.exit(1);
  });
