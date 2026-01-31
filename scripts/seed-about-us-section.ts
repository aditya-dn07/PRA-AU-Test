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

async function seedAboutUsSection() {
  try {
    console.log("Starting About Us section seed...");

    const basePath = join(process.cwd(), "public", "homepage", "aboutus");
    const imageFiles = ["middle.webp", "side.webp"];

    const imageAssetIds: string[] = [];

    for (const file of imageFiles) {
      const fullPath = join(basePath, file);
      console.log(`Uploading About Us image: ${fullPath}`);
      const assetId = await uploadImageToSanity(fullPath);
      console.log(`Uploaded with asset ID: ${assetId}`);
      imageAssetIds.push(assetId);
    }

    const docId = "homeAboutUsSection";

    const data = {
      _id: docId,
      _type: "homeAboutUsSection",
      title: "About Us",
      subtitle: "People behind the creation",
      description:
        "Welcome to PRA Developments, a dynamic, family-owned real estate development firm operating across New Zealand and Australia. Founded by Ali and his two sons, Paiman and Arman, our trio combines a wealth of entrepreneurial experience with a shared passion for delivering the best real estate experiences possible.",
      images: imageAssetIds.map((id) => ({
        _type: "image",
        asset: {
          _type: "reference",
          _ref: id,
        },
      })),
      ctaText: "Learn More",
      ctaLink: "/about",
    };

    console.log(`Upserting About Us section with document ID: ${docId}`);

    await client.createOrReplace(data);

    console.log("About Us section upserted successfully!");
  } catch (error) {
    console.error("Error seeding About Us section:", error);
    process.exit(1);
  }
}

seedAboutUsSection()
  .then(() => {
    console.log("About Us section seeding completed!");
    process.exit(0);
  })
  .catch((error) => {
    console.error("Fatal error:", error);
    process.exit(1);
  });





















