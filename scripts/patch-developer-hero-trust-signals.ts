/**
 * Patch hero section: add trustSignals to all developer pages in Sanity.
 * Reads trustSignals from data/*-developers.json files.
 *
 * Run: pnpm run patch:developer-hero-trust-signals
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

const DEVELOPER_PAGE_SLUGS = [
  "perth-townhouse-developers",
  "perth-homes-developers",
  "perth-turnkey-homes-developers",
  "perth-apartment-developers",
  "perth-investment-property-developers",
  "belmont-property-developers",
  "belmont-townhouse-developers",
  "belmont-homes-developers",
  "belmont-turnkey-homes-developers",
  "belmont-investment-property-developers",
  "belmont-apartment-developers",
];

const DEFAULT_TRUST_SIGNALS = [
  "Fixed‑Price Contracts",
  "Australian‑Standard Warranties",
  "Proven Track Record",
];

async function patchDeveloperHeroTrustSignals() {
  console.log("Patching hero trustSignals on developer pages...\n");

  for (const slug of DEVELOPER_PAGE_SLUGS) {
    const jsonPath = join(DATA_DIR, `${slug}.json`);
    let trustSignals: string[] | undefined;
    try {
      const raw = await readFile(jsonPath, "utf-8");
      const data = JSON.parse(raw);
      trustSignals = data?.bannerSection?.trustSignals;
    } catch {
      trustSignals = DEFAULT_TRUST_SIGNALS;
    }

    const signals =
      Array.isArray(trustSignals) && trustSignals.length > 0
        ? trustSignals.filter((s) => typeof s === "string" && s.trim())
        : DEFAULT_TRUST_SIGNALS;

    const docId = `seoPage-${slug}`;
    try {
      const doc = await client.getDocument(docId);
      if (!doc) {
        console.log(`  ○ ${slug}: document not found, skip`);
        continue;
      }

      await client
        .patch(docId)
        .set({ "bannerSection.trustSignals": signals })
        .commit();
      console.log(`  ✓ ${slug}`);
    } catch (err) {
      console.error(`  ✗ ${slug}:`, err);
    }
  }

  console.log("\n✅ Developer hero trustSignals patch complete.");
}

patchDeveloperHeroTrustSignals()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });
