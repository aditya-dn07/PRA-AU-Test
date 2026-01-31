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

const MALL_IMAGE_URL =
  "https://pradevelopments.com.au/wp-content/uploads/2024/10/mall.webp";

async function uploadImageFromUrl(imageUrl: string): Promise<string> {
  const res = await fetch(imageUrl);
  if (!res.ok) throw new Error(`Failed to fetch ${imageUrl}: ${res.status}`);
  const buffer = Buffer.from(await res.arrayBuffer());
  const filename = imageUrl.split("/").pop() || "image.webp";
  const asset = await client.assets.upload("image", buffer, { filename });
  return asset._id;
}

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

async function seedNeighborhoodSection() {
  try {
    console.log("Starting Neighborhood section seed...");

    const basePath = join(process.cwd(), "public", "homepage", "neighborhood");

    // First image: mall from PRA website (matches Elementor slideshow)
    console.log("Uploading mall image from URL:", MALL_IMAGE_URL);
    const mallsAssetId = await uploadImageFromUrl(MALL_IMAGE_URL);
    console.log(`Uploaded malls image with asset ID: ${mallsAssetId}`);

    // Second and third: local images from public
    const imageFiles = {
      restaurants: "2.webp",
      parks: "3.webp",
    };
    const uploadedImages: Record<string, string> = { malls: mallsAssetId };
    for (const [key, file] of Object.entries(imageFiles)) {
      const fullPath = join(basePath, file);
      console.log(`Uploading neighborhood image (${key}): ${fullPath}`);
      const assetId = await uploadImageToSanity(fullPath);
      console.log(`Uploaded ${key} with asset ID: ${assetId}`);
      uploadedImages[key] = assetId;
    }

    const docId = "homeNeighborhoodSection";

    const data = {
      _id: docId,
      _type: "homeNeighborhoodSection",
      title: "Neighbourhood",
      subtitle:
        "Uncover the Hidden Gems of Perth: Where Every Day Feels Like a New Adventure",
      neighborhoods: [
        {
          _type: "object",
          name: "Malls",
          image: {
            _type: "image",
            asset: { _type: "reference", _ref: uploadedImages.malls },
          },
          description:
            "Exciting shopping, dining, and entertainment options are just around the corner.",
        },
        {
          _type: "object",
          name: "Restaurants",
          image: {
            _type: "image",
            asset: { _type: "reference", _ref: uploadedImages.restaurants },
          },
          description:
            "Savour diverse cuisines in a vibrant, welcoming atmosphere.",
        },
        {
          _type: "object",
          name: "Parks",
          image: {
            _type: "image",
            asset: { _type: "reference", _ref: uploadedImages.parks },
          },
          description:
            "Serene green spaces for relaxation, recreation, and enjoyment.",
        },
      ],
    };

    console.log(
      `Upserting Neighborhood section with document ID: ${docId}`,
    );

    await client.createOrReplace(data);

    console.log("Neighborhood section upserted successfully!");
  } catch (error) {
    console.error("Error seeding Neighborhood section:", error);
    process.exit(1);
  }
}

seedNeighborhoodSection()
  .then(() => {
    console.log("Neighborhood section seeding completed!");
    process.exit(0);
  })
  .catch((error) => {
    console.error("Fatal error:", error);
    process.exit(1);
  });





















