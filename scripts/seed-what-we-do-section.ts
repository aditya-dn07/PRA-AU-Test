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

async function seedWhatWeDoSection() {
  try {
    console.log("Starting What We Do section seed...");

    // Upload section image
    const imagePath = join(
      process.cwd(),
      "public",
      "homepage",
      "welcome",
      "house1.webp"
    );

    let imageAssetId: string | undefined;
    try {
      console.log(`Uploading What We Do section image: ${imagePath}`);
      imageAssetId = await uploadImageToSanity(imagePath);
      console.log(`Image uploaded with ID: ${imageAssetId}`);
    } catch (error) {
      console.error("Error uploading image, continuing without image:", error);
    }

    const docId = "whatWeDoSection";

    const data = {
      _id: docId,
      _type: "whatWeDoSection",
      sectionTitle: "What We Do",
      heading: "Our property development services",
      image: imageAssetId
        ? {
            _type: "image",
            asset: {
              _type: "reference",
              _ref: imageAssetId,
            },
          }
        : undefined,
      services: [
        {
          title: "House developments",
          description:
            "We develop ready-made houses across Perth that are suitable for first-home buyers and investors. These homes are fully planned, built and sold as complete properties.",
        },
        {
          title: "Townhouse developments",
          description:
            "Our townhouse developments are designed for practical living and long term value. Buyers can purchase completed or near-completion townhouses without managing the build themselves.",
        },
        {
          title: "Turn key properties",
          description:
            "Our turn key properties are sold ready to move into. Landscaping, fixtures and finishes are already completed, so there are no hidden costs after purchase.",
        },
        {
          title: "Investment properties",
          description:
            "We develop investment-ready properties designed for rental demand, low maintenance and long-term performance.",
        },
      ],
      internalLinks: [
        {
          label: "Townhouse Developers Perth",
          url: "/properties#townhouse-developments",
        },
        {
          label: "Turn Key Homes Perth",
          url: "/properties#turn-key-homes",
        },
        {
          label: "Investment Property Developers Perth",
          url: "/properties#investment-properties",
        },
      ],
    };

    // Remove image field if it's undefined to keep data clean
    if (!data.image) {
      delete (data as any).image;
    }

    console.log(`Upserting What We Do section with document ID: ${docId}`);

    await client.createOrReplace(data);

    console.log("What We Do section upserted successfully!");
  } catch (error) {
    console.error("Error seeding What We Do section:", error);
    process.exit(1);
  }
}

seedWhatWeDoSection()
  .then(() => {
    console.log("What We Do section seeding completed successfully!");
    process.exit(0);
  })
  .catch((error) => {
    console.error("What We Do section seeding failed:", error);
    process.exit(1);
  });
