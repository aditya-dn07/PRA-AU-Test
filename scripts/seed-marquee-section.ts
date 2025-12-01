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

    // Upload background image
    const bgPath = join(process.cwd(), "public", "homepage", "marquee", "bg.webp");
    console.log(`Uploading marquee background image: ${bgPath}`);
    const bgAssetId = await uploadImageToSanity(bgPath);
    console.log(`Background image uploaded with ID: ${bgAssetId}`);

    // Upload icon images (Live, Work, Play)
    // Note: These icons should be uploaded as image files (PNG/SVG)
    // For now, we'll create placeholder structure - icons should be added manually in Sanity Studio
    // Or create icon files at: public/homepage/marquee/live.svg, work.svg, play.svg
    
    const iconPaths = [
      { label: "Live", path: join(process.cwd(), "public", "homepage", "whychooseus", "1.svg") },
      { label: "Work", path: join(process.cwd(), "public", "homepage", "whychooseus", "2.svg") },
      { label: "Play", path: join(process.cwd(), "public", "homepage", "whychooseus", "3.svg") },
    ];

    const iconItems: Array<{ label: string; iconAssetId: string }> = [];

    for (const icon of iconPaths) {
      try {
        console.log(`Uploading icon for ${icon.label}: ${icon.path}`);
        const iconAssetId = await uploadImageToSanity(icon.path);
        console.log(`Icon ${icon.label} uploaded with ID: ${iconAssetId}`);
        iconItems.push({
          label: icon.label,
          iconAssetId,
        });
      } catch (error) {
        console.warn(`Failed to upload icon for ${icon.label}, skipping...`);
      }
    }

    const docId = "homeMarqueeSection";

    const data: any = {
      _id: docId,
      _type: "homeMarqueeSection",
      backgroundImage: {
        _type: "image",
        asset: {
          _type: "reference",
          _ref: bgAssetId,
        },
      },
      marqueeText: "PRA DEVELOPMENTS",
      iconItems: iconItems.map((item) => ({
        _type: "object",
        label: item.label,
        icon: {
          _type: "image",
          asset: {
            _type: "reference",
            _ref: item.iconAssetId,
          },
        },
      })),
    };

    console.log(`Upserting Marquee section with document ID: ${docId}`);
    console.log(`- Background image: ${bgAssetId}`);
    console.log(`- Marquee text: ${data.marqueeText}`);
    console.log(`- Icon items: ${iconItems.length} items`);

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




