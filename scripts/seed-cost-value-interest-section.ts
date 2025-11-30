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

async function seedCostValueInterestSection() {
  try {
    console.log("Starting Cost/Value/Interest section seed...");

    // Upload background image
    const imagePath = join(
      process.cwd(),
      "public",
      "homepage",
      "cost-value-interest.webp"
    );
    console.log(`Uploading background image: ${imagePath}`);
    const imageAssetId = await uploadImageToSanity(imagePath);
    console.log(`Image uploaded with ID: ${imageAssetId}`);

    const docId = "homeCostValueInterestSection";

    const data = {
      _id: docId,
      _type: "homeCostValueInterestSection",
      backgroundImage: {
        _type: "image",
        asset: {
          _type: "reference",
          _ref: imageAssetId,
        },
      },
      averagePropertyPrice: "$769,984",
      annualValueGrowth: "5.27%",
      currentMortgageRates: "4.99%",
    };

    console.log(
      `Upserting Cost/Value/Interest section with document ID: ${docId}`
    );

    await client.createOrReplace(data);

    console.log("Cost/Value/Interest section upserted successfully!");
  } catch (error) {
    console.error("Error seeding Cost/Value/Interest section:", error);
    process.exit(1);
  }
}

seedCostValueInterestSection()
  .then(() => {
    console.log("Cost/Value/Interest section seeding completed!");
    process.exit(0);
  })
  .catch((error) => {
    console.error("Fatal error:", error);
    process.exit(1);
  });


