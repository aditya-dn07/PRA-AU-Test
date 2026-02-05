/**
 * Patch WHY READY-MADE section: add bodyText (intro paragraph) to all sales pages in Sanity.
 * Reads bodyText from data/*.json files and patches documents that are missing it.
 *
 * Run: pnpm run patch:why-ready-made-bodytext
 */

import { createClient } from "@sanity/client";
import { config } from "dotenv";
import { readFile } from "fs/promises";
import { join } from "path";

config({ path: join(process.cwd(), ".env") });
config({ path: join(process.cwd(), ".env.local") });

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET;
const apiToken = process.env.SANITY_API_TOKEN;

if (!projectId || !dataset || !apiToken) {
  throw new Error(
    "Missing NEXT_PUBLIC_SANITY_PROJECT_ID, NEXT_PUBLIC_SANITY_DATASET, or SANITY_API_TOKEN"
  );
}

const client = createClient({
  projectId,
  dataset,
  apiVersion: "2024-01-01",
  useCdn: false,
  token: apiToken,
});

const DATA_DIR = join(process.cwd(), "data");

const SALES_PAGE_SLUGS = [
  "perth-homes",
  "perth-1-bedroom-properties",
  "perth-2-bedroom-properties",
  "perth-3-bedroom-properties",
  "perth-4-bedroom-properties",
  "perth-apartments",
  "perth-townhouses",
  "perth-developments",
  "perth-investment-properties",
  "belmont-homes",
  "belmont-1-bedroom-properties",
  "belmont-2-bedroom-properties",
  "belmont-3-bedroom-properties",
  "belmont-4-bedroom-properties",
  "belmont-apartments",
  "belmont-townhouses",
  "belmont-developments",
  "belmont-investment-properties",
];

async function patchWhyReadyMadeBodyText() {
  console.log("Patching WHY READY-MADE bodyText on sales pages...\n");

  for (const slug of SALES_PAGE_SLUGS) {
    const jsonPath = join(DATA_DIR, `${slug}.json`);
    let bodyText: string | undefined;
    try {
      const raw = await readFile(jsonPath, "utf-8");
      const data = JSON.parse(raw);
      bodyText = data?.whyBuyReadyMadeSection?.bodyText;
    } catch {
      console.log(`  ○ ${slug}: no JSON file or no bodyText, skip`);
      continue;
    }

    if (!bodyText || typeof bodyText !== "string" || !bodyText.trim()) {
      console.log(`  ○ ${slug}: no bodyText in JSON, skip`);
      continue;
    }

    const docId = `seoPage-${slug}`;
    try {
      const doc = await client.getDocument(docId);
      if (!doc) {
        console.log(`  ○ ${slug}: document not found, skip`);
        continue;
      }

      const existing = (doc as { whyBuyReadyMadeSection?: { bodyText?: string } })
        ?.whyBuyReadyMadeSection?.bodyText;
      if (existing && existing.trim()) {
        console.log(`  ○ ${slug}: already has bodyText`);
        continue;
      }

      await client
        .patch(docId)
        .set({ "whyBuyReadyMadeSection.bodyText": bodyText })
        .commit();
      console.log(`  ✓ ${slug}: bodyText added`);
    } catch (err) {
      console.error(`  ✗ ${slug}:`, err);
    }
  }

  console.log("\n✅ WHY READY-MADE bodyText patch complete.");
}

patchWhyReadyMadeBodyText()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });
