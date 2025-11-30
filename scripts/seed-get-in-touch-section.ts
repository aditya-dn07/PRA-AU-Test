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
  projectId,
  dataset,
  apiVersion: "2024-01-01",
  useCdn: false,
  token: apiToken,
});

async function seedGetInTouchSection() {
  try {
    console.log("Starting Get In Touch section seed...");

    const docId = "homeGetInTouchSection";

    const data = {
      _id: docId,
      _type: "homeGetInTouchSection",
      smallTitle: "GET IN TOUCH",
      heading: "Start the Conversation\nContact Us for More Information",
      description:
        "Get in touch today to explore our premium properties. As leading experts in Property Development Christchurch, we'll help you find your dream home!",
      formTitle: "Don't Miss Out on the Perfect Property",
      formFields: {
        showResidenceType: true,
        showBuyerType: true,
        residenceTypes: [
          "1 Bedroom",
          "2 Bedroom",
          "3 Bedroom",
          "4 Bedroom",
          "Dual Key",
        ],
        buyerTypes: [
          "First Home Buyer",
          "Investor",
          "Owner Occupier",
          "Others",
        ],
      },
    };

    console.log(`Upserting Get In Touch section with document ID: ${docId}`);

    await client.createOrReplace(data);

    console.log("Get In Touch section upserted successfully!");
  } catch (error) {
    console.error("Error seeding Get In Touch section:", error);
    process.exit(1);
  }
}

seedGetInTouchSection()
  .then(() => {
    console.log("Get In Touch section seeding completed!");
    process.exit(0);
  })
  .catch((error) => {
    console.error("Fatal error:", error);
    process.exit(1);
  });


