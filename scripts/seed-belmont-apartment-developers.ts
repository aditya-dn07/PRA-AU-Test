/**
 * Seed the "Belmont Apartment Developers" page from data/belmont-apartment-developers.json.
 * Creates/updates the document in Sanity. The app serves /belmont-apartment-developers via [slug] route.
 *
 * Run: pnpm seed:belmont-apartment-developers
 * Then visit: http://localhost:3000/belmont-apartment-developers
 */

import { createClient } from "@sanity/client";
import { config } from "dotenv";
import * as path from "path";
import * as fs from "fs/promises";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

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

/** Convert plain string to Sanity portable text (array of blocks) so schema validation passes. */
function textToBlocks(text: string): Array<{
  _type: "block";
  _key: string;
  style: string;
  markDefs: unknown[];
  children: Array<{ _type: "span"; _key: string; text: string; marks: string[] }>;
}> {
  if (!text || !String(text).trim()) return [];
  return [
    {
      _type: "block",
      _key: "block-0",
      style: "normal",
      markDefs: [],
      children: [
        {
          _type: "span",
          _key: "span-0",
          text: String(text).trim(),
          marks: [],
        },
      ],
    },
  ];
}

async function seedBelmontApartmentDevelopers() {
  try {
    console.log("Starting Belmont Apartment Developers page seeding...");

    const dataPath = path.resolve(
      __dirname,
      "../data/belmont-apartment-developers.json"
    );
    const jsonData = JSON.parse(await fs.readFile(dataPath, "utf-8"));

    const existingPage = await client.fetch(
      `*[_type == "seoAndOtherPages" && slug.current == $slug][0]`,
      { slug: jsonData.slug }
    );

    const raw = jsonData as {
      slug: string;
      pageVariant: string;
      livingInCCSection?: { bodyText?: string; [k: string]: unknown };
      getInTouchSection?: { description?: string; [k: string]: unknown };
      [k: string]: unknown;
    };

    const livingInCCSection =
      raw.livingInCCSection != null
        ? {
            ...raw.livingInCCSection,
            bodyText: textToBlocks(
              raw.livingInCCSection.bodyText ?? ""
            ),
          }
        : undefined;

    const getInTouchSection =
      raw.getInTouchSection != null
        ? {
            ...raw.getInTouchSection,
            description: textToBlocks(
              raw.getInTouchSection.description ?? ""
            ),
          }
        : undefined;

    const document: Record<string, unknown> = {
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
      livingInCCSection,
      whyBuySection: jsonData.whyBuySection,
      faqSection: jsonData.faqSection,
      getInTouchSection,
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
    console.log(
      "✅ Belmont Apartment Developers page seeding completed!"
    );
  } catch (error) {
    console.error(
      "Error seeding Belmont Apartment Developers page:",
      error
    );
    throw error;
  }
}

seedBelmontApartmentDevelopers();
