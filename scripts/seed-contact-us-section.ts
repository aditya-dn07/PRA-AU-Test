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

async function seedContactUsSection() {
  try {
    console.log("Starting Contact Us section seed...");

    // Upload all carousel images
    const basePath = join(process.cwd(), "public", "homepage", "contactus");
    const imageFiles = ["1.webp", "2.webp", "3.webp", "4.webp"];

    const imageAssetIds: string[] = [];

    for (const file of imageFiles) {
      const fullPath = join(basePath, file);
      console.log(`Uploading contact carousel image: ${fullPath}`);
      const assetId = await uploadImageToSanity(fullPath);
      console.log(`Uploaded with asset ID: ${assetId}`);
      imageAssetIds.push(assetId);
    }

    const docId = "homeContactUsSection";

    const data = {
      _id: docId,
      _type: "homeContactUsSection",
      title: "Contact Us",
      subtitle:
        "Contact us today to schedule a viewing and take the first step towards your dream house.",
      contactInfo: {
        phone: "+64 27 269 6357",
        email: "paiman@pradevelopments.com.au",
        address: "Perth, Western Australia",
      },
      images: imageAssetIds.map((id) => ({
        _type: "image",
        asset: {
          _type: "reference",
          _ref: id,
        },
      })),
    };

    console.log(`Upserting Contact Us section with document ID: ${docId}`);

    await client.createOrReplace(data);

    console.log("Contact Us section upserted successfully!");
  } catch (error) {
    console.error("Error seeding Contact Us section:", error);
    process.exit(1);
  }
}

seedContactUsSection()
  .then(() => {
    console.log("Contact Us section seeding completed!");
    process.exit(0);
  })
  .catch((error) => {
    console.error("Fatal error:", error);
    process.exit(1);
  });


