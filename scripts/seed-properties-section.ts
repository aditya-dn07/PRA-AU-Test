import { createClient } from "@sanity/client";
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

async function seedPropertiesSection() {
  try {
    console.log("Starting Properties section seed...");

    const docId = "homePropertiesSection";

    const data = {
      _id: docId,
      _type: "homePropertiesSection",
      title: "Explore Our Properties",
      subtitle:
        "Discover a curated selection of contemporary homes designed for comfort, style, and long-term value across Christchurch.",
      showProperties: true,
    };

    console.log(`Upserting Properties section with document ID: ${docId}`);

    await client.createOrReplace(data);

    console.log("Properties section upserted successfully!");
  } catch (error) {
    console.error("Error seeding Properties section:", error);
    process.exit(1);
  }
}

seedPropertiesSection()
  .then(() => {
    console.log("Properties section seeding completed!");
    process.exit(0);
  })
  .catch((error) => {
    console.error("Fatal error:", error);
    process.exit(1);
  });


