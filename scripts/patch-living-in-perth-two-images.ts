/**
 * Patch LIVING IN PERTH section: add 2 different images (house1 + house2) to all sales pages in Sanity.
 * Uploads images from public/homepage/properties/ and sets livingInCCSection.image + livingInCCSection.image2.
 *
 * Run: pnpm run patch:living-in-perth-two-images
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

const IMAGE1_PATH = join(process.cwd(), "public", "homepage/properties/house1.webp");
const IMAGE2_PATH = join(process.cwd(), "public", "homepage/properties/house2.webp");

async function uploadImage(imagePath: string): Promise<string> {
  const imageBuffer = await readFile(imagePath);
  const filename = basename(imagePath);
  const asset = await client.assets.upload("image", imageBuffer, { filename });
  return asset._id;
}

async function patchLivingInPerthTwoImages() {
  const docs = await client.fetch<
    {
      _id: string;
      "slug.current": string;
      pageVariant?: string;
      livingInCCSection?: { displayType?: string; image?: unknown; image2?: unknown };
    }[]
  >(
    `*[_type == "seoAndOtherPages" && defined(slug.current) && pageVariant == "forSale"]{
      _id,
      "slug.current": slug.current,
      pageVariant,
      livingInCCSection{
        displayType,
        image,
        image2
      }
    }`
  );

  const withLivingInCC = (docs || []).filter(
    (d) =>
      d.livingInCCSection &&
      d.livingInCCSection.displayType !== "map"
  );

  if (withLivingInCC.length === 0) {
    console.log("No sales pages with LIVING IN PERTH (image type) found.");
    process.exit(0);
  }

  console.log(
    `Found ${withLivingInCC.length} sales page(s) with LIVING IN PERTH section.\n`
  );

  // Upload both images once (reuse for all pages)
  console.log("Uploading images to Sanity...");
  let image1AssetId: string;
  let image2AssetId: string;
  try {
    image1AssetId = await uploadImage(IMAGE1_PATH);
    console.log("  ✓ house1.webp uploaded");
    image2AssetId = await uploadImage(IMAGE2_PATH);
    console.log("  ✓ house2.webp uploaded\n");
  } catch (err) {
    console.error("Failed to upload images:", err);
    process.exit(1);
  }

  const image1Ref = {
    _type: "image" as const,
    asset: { _type: "reference" as const, _ref: image1AssetId },
  };
  const image2Ref = {
    _type: "image" as const,
    asset: { _type: "reference" as const, _ref: image2AssetId },
  };

  console.log("Patching LIVING IN PERTH section (image + image2) on each page...\n");

  for (const doc of withLivingInCC) {
    const slug = doc["slug.current"] || doc._id;
    try {
      const hasImage = !!doc.livingInCCSection?.image;
      const hasImage2 = !!doc.livingInCCSection?.image2;

      const patch: Record<string, unknown> = {};
      if (!hasImage) patch["livingInCCSection.image"] = image1Ref;
      if (!hasImage2) patch["livingInCCSection.image2"] = image2Ref;

      if (Object.keys(patch).length > 0) {
        await client.patch(doc._id).set(patch).commit();
        const added = [];
        if (!hasImage) added.push("image");
        if (!hasImage2) added.push("image2");
        console.log(`  ✓ ${slug} (added: ${added.join(", ")})`);
      } else {
        console.log(`  ○ ${slug} (already has both images)`);
      }
    } catch (err) {
      console.error(`  ✗ ${slug}:`, err);
    }
  }

  console.log("\n✅ LIVING IN PERTH: 2 different images added to all sales pages.");
}

patchLivingInPerthTwoImages()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });
