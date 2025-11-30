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
  projectId: projectId,
  dataset: dataset,
  apiVersion: "2024-01-01",
  useCdn: false,
  token: apiToken,
});

async function uploadImageToSanity(imagePath: string): Promise<string> {
  try {
    const imageBuffer = await readFile(imagePath);
    const filename = basename(imagePath);
    const asset = await client.assets.upload("image", imageBuffer, {
      filename: filename,
    });
    return asset._id;
  } catch (error) {
    console.error(`Error uploading image ${imagePath}:`, error);
    throw error;
  }
}

async function seedWelcomeSection() {
  try {
    console.log("Starting Welcome section seed...");

    // Upload welcome images (max 2 as per schema)
    const imagePaths = [
      join(process.cwd(), "public", "homepage", "welcome", "house1.webp"),
      join(process.cwd(), "public", "homepage", "welcome", "house2.webp"),
    ];

    const imageAssetIds: string[] = [];

    for (const imagePath of imagePaths) {
      console.log(`Uploading welcome image: ${imagePath}`);
      const assetId = await uploadImageToSanity(imagePath);
      console.log(`Image uploaded with ID: ${assetId}`);
      imageAssetIds.push(assetId);
    }

    const welcomeDocId = "homeWelcomeSection";

    const welcomeData = {
      _id: welcomeDocId,
      _type: "homeWelcomeSection",
      smallTitle: "Welcome to PRA Developments",
      heading: "Find a Home that Elevates Your Lifestyle",
      paragraphs: [
        "At PRA Developments, we're more than just builders—we're dream-makers. As a Property Developer in Christchurch, we turn your vision into reality, crafting homes that are more than just structures—they're the heart of your story. From concept to completion, we create spaces where memories are made and futures take shape.",
        "With the expertise of our Property Developers Christchurch, you're not just buying a house; you're investing in a lifestyle. Experience the perfect blend of city convenience and natural beauty, local markets, friendly neighbourhoods, and tranquil parks. Choose PRA Developments for a home that promises happiness, stability, endless possibilities, high-quality finishes, and low-maintenance living. Welcome to your dream home!",
      ],
      ctaText: "Explore More",
      ctaLink: "/properties",
      images: imageAssetIds.map((id) => ({
        _type: "image",
        asset: {
          _type: "reference",
          _ref: id,
        },
      })),
    };

    console.log(`Upserting welcome section with document ID: ${welcomeDocId}`);

    await client.createOrReplace(welcomeData);

    console.log("Welcome section upserted successfully!");
  } catch (error) {
    console.error("Error seeding welcome section:", error);
    process.exit(1);
  }
}

seedWelcomeSection()
  .then(() => {
    console.log("Welcome section seeding completed!");
    process.exit(0);
  })
  .catch((error) => {
    console.error("Fatal error:", error);
    process.exit(1);
  });


