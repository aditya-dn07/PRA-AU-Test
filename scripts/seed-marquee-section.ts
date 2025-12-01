import { createClient } from "@sanity/client";
import { readFile } from "fs/promises";
import { join, basename } from "path";
import { config } from "dotenv";

// Load environment variables from .env file
config();

// Validate required environment variables
const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET;
const apiToken = process.env.SANITY_API_TOKEN;

if (!projectId) {
  throw new Error("Missing NEXT_PUBLIC_SANITY_PROJECT_ID environment variable");
}

if (!dataset) {
  throw new Error("Missing NEXT_PUBLIC_SANITY_DATASET environment variable");
}

if (!apiToken) {
  throw new Error("Missing SANITY_API_TOKEN environment variable");
}

const client = createClient({
  projectId,
  dataset,
  apiVersion: "2024-01-01",
  useCdn: false,
  token: apiToken,
});

async function uploadImageToSanity(imagePath: string): Promise<string> {
  try {
    const imageBuffer = await readFile(imagePath);
    const filename = basename(imagePath);
    const asset = await client.assets.upload("image", imageBuffer, {
      filename,
    });
    return asset._id;
  } catch (error) {
    console.error(`Error uploading image ${imagePath}:`, error);
    throw error;
  }
}

async function seedMarqueeSection() {
  try {
    console.log("Starting Marquee section seed...");

    const bgPath = join(process.cwd(), "public", "homepage", "marquee", "bg.webp");
    console.log(`Uploading marquee background image: ${bgPath}`);
    const bgAssetId = await uploadImageToSanity(bgPath);
    console.log(`Background image uploaded with ID: ${bgAssetId}`);

    const docId = "homeMarqueeSection";

    const item = {
      _type: "object",
      text: "PRA DEVELOPMENTS",
      image: {
        _type: "image",
        asset: {
          _type: "reference",
          _ref: bgAssetId,
        },
      },
    };

    const data = {
      _id: docId,
      _type: "homeMarqueeSection",
      items: [item, item, item, item],
    };

    console.log(`Upserting Marquee section with document ID: ${docId}`);

    await client.createOrReplace(data);

    console.log("Marquee section upserted successfully!");
  } catch (error) {
    console.error("Error seeding Marquee section:", error);
    process.exit(1);
  }
}

seedMarqueeSection()
  .then(() => {
    console.log("Marquee section seeding completed!");
    process.exit(0);
  })
  .catch((error) => {
    console.error("Fatal error:", error);
    process.exit(1);
  });




