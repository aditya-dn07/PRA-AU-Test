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

async function seedFeaturedPropertiesSection() {
  try {
    console.log("Starting Featured Properties section seed...");

    const basePath = join(process.cwd(), "public", "homepage", "featuredproperties");

    const imageFiles = {
      livingroom: "livingroom.webp",
      bedroom: "bedroom.webp",
      kitchen: "kitchen.webp",
      bathroom: "bathroom.webp",
      heroHouse: "house1.webp",
    };

    const uploadedImages: Record<string, string> = {};

    for (const [key, file] of Object.entries(imageFiles)) {
      const fullPath = join(basePath, file);
      console.log(`Uploading featured properties image (${key}): ${fullPath}`);
      const assetId = await uploadImageToSanity(fullPath);
      console.log(`Uploaded ${key} with asset ID: ${assetId}`);
      uploadedImages[key] = assetId;
    }

    const docId = "homeFeaturedPropertiesSection";

    const data = {
      _id: docId,
      _type: "homeFeaturedPropertiesSection",
      smallTitle: "Featured Properties",
      heading: "Step Inside Your Future Home",
      description:
        "Discover modern luxury on Cashel Street – five beautifully designed units, featuring sleek aesthetics and versatile layouts in Christchurch's vibrant CBD.",
      heroImage: {
        _type: "image",
        asset: { _type: "reference", _ref: uploadedImages.heroHouse },
      },
      sections: [
        {
          _type: "object",
          title: "Living Rooms",
          image: {
            _type: "image",
            asset: { _type: "reference", _ref: uploadedImages.livingroom },
          },
          description:
            "High End Property Development in Christchurch redefines modern living with elegant townhouses boasting spacious layouts, soaring ceilings, and sun-drenched interiors. Premium finishes, custom shelving, and designer furnishings elevate sophistication, crafting stylish, luxurious homes that feel open, inviting, and effortlessly refined.",
        },
        {
          _type: "object",
          title: "Bedrooms",
          image: {
            _type: "image",
            asset: { _type: "reference", _ref: uploadedImages.bedroom },
          },
          description:
            "Experience peace with High End Property Developers, crafting bedrooms with spacious layouts, premium finishes, and abundant natural light. Blending classic elegance with modern comfort, our designs offer low-maintenance luxury—perfect for those seeking high-end property development that redefines sophisticated living.",
        },
        {
          _type: "object",
          title: "Kitchens",
          image: {
            _type: "image",
            asset: { _type: "reference", _ref: uploadedImages.kitchen },
          },
          description:
            "Experience high-end living with a leading Property Developer in Christchurch. We design residential properties with premium kitchens that perfectly blend modern elegance and everyday practicality—ideal for hosting vibrant gatherings or creating cosy family meals.",
        },
        {
          _type: "object",
          title: "Bathrooms",
          image: {
            _type: "image",
            asset: { _type: "reference", _ref: uploadedImages.bathroom },
          },
          description:
            "Indulge in luxury with our meticulously designed bathrooms featuring premium fixtures, elegant finishes, and spa-like amenities. Our Property Developers in Christchurch create serene retreats that combine functionality with sophisticated design, offering the perfect sanctuary for relaxation and rejuvenation.",
        },
      ],
    };

    console.log(
      `Upserting Featured Properties section with document ID: ${docId}`,
    );

    await client.createOrReplace(data);
    console.log("Featured Properties section upserted successfully!");

    // Debug: fetch and log the stored document to verify fields
    const stored = await client.fetch(
      `*[_id == $id][0]`,
      { id: docId },
    );
    console.log("Stored Featured Properties document:", JSON.stringify(stored, null, 2));
  } catch (error) {
    console.error("Error seeding Featured Properties section:", error);
    process.exit(1);
  }
}

seedFeaturedPropertiesSection()
  .then(() => {
    console.log("Featured Properties section seeding completed!");
    process.exit(0);
  })
  .catch((error) => {
    console.error("Fatal error:", error);
    process.exit(1);
  });


