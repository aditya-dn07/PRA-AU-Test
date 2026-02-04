/**
 * Patch the Quick Answer heading for perth-townhouse-developers to remove ellipsis.
 * Run: pnpm tsx scripts/patch-quick-answer-heading.ts
 */

import { createClient } from "@sanity/client";
import { config } from "dotenv";
import { resolve } from "path";

config({ path: resolve(process.cwd(), ".env") });
config({ path: resolve(process.cwd(), ".env.local") });

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET;
const apiToken = process.env.SANITY_API_TOKEN;

if (!projectId || !dataset || !apiToken) {
  throw new Error("Missing env: NEXT_PUBLIC_SANITY_PROJECT_ID, NEXT_PUBLIC_SANITY_DATASET, SANITY_API_TOKEN");
}

const client = createClient({
  projectId,
  dataset,
  token: apiToken,
  apiVersion: "2024-01-01",
  useCdn: false,
});

const SLUG = "perth-townhouse-developers";
const CORRECT_HEADING = "Townhouse Developers in Perth";

async function patch() {
  // Patch both the seed document ID and any document found by slug (e.g. drafts)
  const docIds = new Set<string>();

  // 1. Seed script uses this fixed ID
  docIds.add("seoPage-perth-townhouse-developers");

  // 2. Find by slug (may return draft or published)
  const bySlug = await client.fetch<Array<{ _id: string }>>(
    `*[_type == "seoAndOtherPages" && slug.current == $slug]{ _id }`,
    { slug: SLUG }
  );
  bySlug?.forEach((d) => docIds.add(d._id));

  for (const docId of docIds) {
    try {
      console.log(`Patching document ${docId}...`);
      await client
        .patch(docId)
        .set({
          "quickAnswerSection.heading": CORRECT_HEADING,
        })
        .commit();
      console.log(`✓ Updated ${docId}`);
    } catch (e) {
      console.warn(`Could not patch ${docId}:`, (e as Error).message);
    }
  }

  console.log(`\n✓ quickAnswerSection.heading set to: "${CORRECT_HEADING}"`);
  console.log("Refresh http://localhost:3000/perth-townhouse-developers");
}

patch().catch((err) => {
  console.error(err);
  process.exit(1);
});
