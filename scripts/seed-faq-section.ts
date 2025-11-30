import { createClient } from "@sanity/client";
import { readFile } from "fs/promises";
import { join } from "path";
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

async function seedFAQSection() {
  try {
    console.log("Starting FAQ section seed...");

    // Read FAQ data from JSON file
    const faqDataPath = join(process.cwd(), "data", "faq.json");
    const faqDataContent = await readFile(faqDataPath, "utf-8");
    const faqData = JSON.parse(faqDataContent);

    // Get general FAQs
    const generalFAQs = faqData.general?.questions || [];

    // Map FAQs to Sanity format
    const customFAQs = generalFAQs.map((faq: { id: number; question: string; answer: string }) => ({
      _type: "object",
      question: faq.question,
      answer: faq.answer,
    }));

    const docId = "homeFAQSection";

    const data = {
      _id: docId,
      _type: "homeFAQSection",
      title: faqData.general?.title || "Frequently Asked Questions",
      subtitle:
        "Find quick answers to common questions about PRA Developments, our process, and our properties.",
      showAllFAQs: false, // Set to false to use customFAQs
      customFAQs: customFAQs,
    };

    console.log(`Upserting FAQ section with document ID: ${docId}`);
    console.log(`Seeding ${customFAQs.length} FAQ questions`);

    await client.createOrReplace(data);

    console.log("FAQ section upserted successfully!");
  } catch (error) {
    console.error("Error seeding FAQ section:", error);
    process.exit(1);
  }
}

seedFAQSection()
  .then(() => {
    console.log("FAQ section seeding completed!");
    process.exit(0);
  })
  .catch((error) => {
    console.error("Fatal error:", error);
    process.exit(1);
  });


