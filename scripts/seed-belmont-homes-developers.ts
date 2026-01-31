import { createClient } from "@sanity/client";
import { config } from "dotenv";
import * as path from "path";
import * as fs from "fs/promises";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load .env then .env.local from project root (either may contain Sanity vars)
config({ path: path.resolve(process.cwd(), ".env") });
config({ path: path.resolve(process.cwd(), ".env.local") });

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET;
const apiToken = process.env.SANITY_API_TOKEN;

if (!projectId || !dataset || !apiToken) {
  throw new Error(
    "Missing env: set NEXT_PUBLIC_SANITY_PROJECT_ID, NEXT_PUBLIC_SANITY_DATASET, and SANITY_API_TOKEN in .env.local"
  );
}

const client = createClient({
  projectId,
  dataset,
  token: apiToken,
  apiVersion: "2024-01-01",
  useCdn: false,
});

async function uploadImageFromPath(imagePath: string): Promise<string> {
  const fullPath = path.resolve(__dirname, "..", imagePath);
  const imageBuffer = await fs.readFile(fullPath);
  const asset = await client.assets.upload("image", imageBuffer, {
    filename: path.basename(imagePath),
  });
  return asset._id;
}

async function seedBelmontHomesDevelopers() {
  try {
    console.log("Starting Belmont Homes Developers page seeding...");

    // Read the JSON data file
    const dataPath = path.resolve(
      __dirname,
      "../data/belmont-homes-developers.json"
    );
    const jsonData = JSON.parse(await fs.readFile(dataPath, "utf-8"));

    // Check if the page already exists
    const existingPage = await client.fetch(
      `*[_type == "seoAndOtherPages" && slug.current == $slug][0]`,
      { slug: jsonData.slug }
    );

    // Upload images if they exist in the data
    // Note: Add image upload logic here if your data includes image paths

    // Prepare the document
    const document: any = {
      _type: "seoAndOtherPages",
      slug: {
        _type: "slug",
        current: jsonData.slug,
      },
      pageVariant: jsonData.pageVariant,
      seoSettings: jsonData.seoSettings,
      bannerSection: jsonData.bannerSection,
      quickAnswerSection: jsonData.quickAnswerSection,
      whyTownhousesSection: jsonData.whyTownhousesSection,
      buildingFeaturesSection: jsonData.buildingFeaturesSection,
      currentTownhouseDevelopmentsSection:
        jsonData.currentTownhouseDevelopmentsSection,
      boldVisionSection: jsonData.boldVisionSection,
      propertiesSection: jsonData.propertiesSection,
      contactUsSection: jsonData.contactUsSection,
      homeownersInvestorsSection: jsonData.homeownersInvestorsSection,
      offPlanConfidenceSection: jsonData.offPlanConfidenceSection,
      buyingProcessSection: jsonData.buyingProcessSection,
      finalCtaSection: jsonData.finalCtaSection,
      livingInCCSection: jsonData.livingInCCSection,
      whyBuySection: jsonData.whyBuySection,
      faqSection: jsonData.faqSection,
      getInTouchSection: jsonData.getInTouchSection,
    };

    let result;
    if (existingPage) {
      console.log(
        `Updating existing page with slug: ${jsonData.slug} (ID: ${existingPage._id})`
      );
      result = await client
        .patch(existingPage._id)
        .set(document)
        .commit({ autoGenerateArrayKeys: true });
      console.log("Page updated successfully!");
    } else {
      console.log(`Creating new page with slug: ${jsonData.slug}`);
      result = await client.create(document, { autoGenerateArrayKeys: true });
      console.log("Page created successfully!");
    }

    console.log("Document ID:", result._id);
    console.log("✅ Belmont Homes Developers page seeding completed!");
  } catch (error) {
    console.error("Error seeding Belmont Homes Developers page:", error);
    throw error;
  }
}

seedBelmontHomesDevelopers();
