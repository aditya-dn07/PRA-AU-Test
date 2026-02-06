/**
 * Patch quickAnswerSection onto all forSale (sales) pages that don't have it.
 * Uses banner heading to derive default content.
 *
 * Run: pnpm exec tsx scripts/patch-quick-answer-sales-pages.ts
 *
 * Or add to package.json: "patch:quick-answer-sales": "tsx scripts/patch-quick-answer-sales-pages.ts"
 */

import { createClient } from "@sanity/client";
import { config } from "dotenv";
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

type Doc = {
  _id: string;
  slug?: { current?: string };
  pageVariant?: string;
  bannerSection?: { heading?: string };
  quickAnswerSection?: { heading?: string };
};

async function main() {
  const docs = await client.fetch<Doc[]>(
    `*[_type == "seoAndOtherPages" && pageVariant == "forSale"]{
      _id,
      slug{current},
      pageVariant,
      bannerSection{heading},
      quickAnswerSection{heading}
    }`
  );

  const toPatch = docs.filter(
    (d) => !d.quickAnswerSection?.heading && d.bannerSection?.heading
  );

  if (toPatch.length === 0) {
    console.log("No sales pages need quickAnswerSection patch.");
    return;
  }

  console.log(`Patching quickAnswerSection on ${toPatch.length} sales page(s)...`);

  const tx = client.transaction();

  for (const doc of toPatch) {
    const heading = doc.bannerSection?.heading ?? "Properties for Sale in Perth";
    const text =
      "PRA Developments offers quality properties for sale in Perth, delivering well-designed homes in well-connected suburbs. Our properties are designed for owner-occupiers and investors seeking modern layouts, fixed pricing, and long-term value backed by Australian building standards.";

    tx.patch(doc._id, {
      set: {
        quickAnswerSection: {
          _type: "object",
          showSection: true,
          smallHeading: "QUICK ANSWER",
          heading,
          text,
        },
      },
    });
    console.log(`  ✓ ${doc.slug?.current ?? doc._id}`);
  }

  await tx.commit();
  console.log("Done.");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
