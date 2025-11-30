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

async function seedHeroSection() {
  try {
    console.log("Starting Hero section seed...");

    // Upload hero image
    const imagePath = join(process.cwd(), "public", "homepage", "hero.webp");
    console.log("Uploading hero image...");
    const imageAssetId = await uploadImageToSanity(imagePath);
    console.log(`Image uploaded with ID: ${imageAssetId}`);

    // Create or replace the singleton hero section document
    const heroDocId = "homeHeroSection";
    const heroData = {
      _id: heroDocId,
      _type: "homeHeroSection",
      title: "The PRA Standard",
      subtitle: "Experience excellence in property development",
      image: {
        _type: "image",
        asset: {
          _type: "reference",
          _ref: imageAssetId,
        },
      },
      ctaText: "Explore Now",
      ctaLink: "#properties-section",
    };

    console.log(`Upserting hero section with document ID: ${heroDocId}`);

    await client.createOrReplace(heroData);

    console.log("Hero section upserted successfully!");
  } catch (error) {
    console.error("Error seeding hero section:", error);
    process.exit(1);
  }
}

// Run the seed function
seedHeroSection()
  .then(() => {
    console.log("Hero section seeding completed!");
    process.exit(0);
  })
  .catch((error) => {
    console.error("Fatal error:", error);
    process.exit(1);
  });

