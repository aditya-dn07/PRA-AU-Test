/**
 * One-time migration: fix SEO/developer pages that have string in
 * livingInCCSection.bodyText or getInTouchSection.description (schema expects blocks).
 * Run once so Publish works in Sanity Studio for all those pages.
 *
 * Run: pnpm migrate:seo-string-to-blocks
 * Requires: NEXT_PUBLIC_SANITY_PROJECT_ID, NEXT_PUBLIC_SANITY_DATASET, SANITY_API_TOKEN
 */

import { createClient } from "@sanity/client";
import { config } from "dotenv";
import * as path from "path";

config({ path: path.resolve(process.cwd(), ".env") });
config({ path: path.resolve(process.cwd(), ".env.local") });

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET;
const apiToken = process.env.SANITY_API_TOKEN;

if (!projectId || !dataset || !apiToken) {
  throw new Error(
    "Missing env: set NEXT_PUBLIC_SANITY_PROJECT_ID, NEXT_PUBLIC_SANITY_DATASET, and SANITY_API_TOKEN in .env or .env.local"
  );
}

const client = createClient({
  projectId,
  dataset,
  token: apiToken,
  apiVersion: "2024-01-01",
  useCdn: false,
});

function stringToBlocks(text: string) {
  if (!text || !String(text).trim()) return [];
  return [
    {
      _type: "block" as const,
      _key: "block-0",
      style: "normal",
      markDefs: [] as unknown[],
      children: [
        {
          _type: "span" as const,
          _key: "span-0",
          text: String(text).trim(),
          marks: [] as string[],
        },
      ],
    },
  ];
}

function isPortableText(value: unknown): value is unknown[] {
  return Array.isArray(value) && value.length > 0 && value.some((x) => x && typeof x === "object" && "_type" in x && (x as { _type: string })._type === "block");
}

async function run() {
  console.log("Fetching all SEO/Other pages...");
  const docs = await client.fetch<
    Array<{
      _id: string;
      _type: string;
      slug?: string;
      livingInCCSection?: { bodyText?: unknown };
      getInTouchSection?: { description?: unknown };
    }>
  >(
    `*[_type == "seoAndOtherPages"]{ _id, _type, "slug": slug.current, livingInCCSection{ bodyText }, getInTouchSection{ description } }`
  );

  let updated = 0;
  for (const doc of docs) {
    const slug = doc.slug ?? doc._id;
    const sets: Record<string, unknown> = {};

    if (doc.livingInCCSection && typeof doc.livingInCCSection.bodyText === "string") {
      sets["livingInCCSection.bodyText"] = stringToBlocks(doc.livingInCCSection.bodyText);
      console.log(`  [${slug}] converting livingInCCSection.bodyText (string → blocks)`);
    } else if (
      doc.livingInCCSection?.bodyText != null &&
      !isPortableText(doc.livingInCCSection.bodyText)
    ) {
      sets["livingInCCSection.bodyText"] = stringToBlocks(
        String(doc.livingInCCSection.bodyText)
      );
      console.log(`  [${slug}] converting livingInCCSection.bodyText (non-blocks → blocks)`);
    }

    if (doc.getInTouchSection && typeof doc.getInTouchSection.description === "string") {
      sets["getInTouchSection.description"] = stringToBlocks(
        doc.getInTouchSection.description
      );
      console.log(`  [${slug}] converting getInTouchSection.description (string → blocks)`);
    } else if (
      doc.getInTouchSection?.description != null &&
      !isPortableText(doc.getInTouchSection.description)
    ) {
      sets["getInTouchSection.description"] = stringToBlocks(
        String(doc.getInTouchSection.description)
      );
      console.log(`  [${slug}] converting getInTouchSection.description (non-blocks → blocks)`);
    }

    if (Object.keys(sets).length === 0) continue;

    try {
      await client.patch(doc._id).set(sets).commit();
      updated += 1;
    } catch (e) {
      console.error(`  [${slug}] patch failed:`, e);
    }
  }

  console.log(`\nDone. Updated ${updated} document(s). You can now Publish in Sanity Studio.`);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
