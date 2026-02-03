/**
 * Patch Contact Us section on all Developer and Sales SEO pages in Sanity.
 * Sets minimal heading text (same as homepage style). Preserves existing
 * email, phone, and images.
 *
 * Run after component changes: pnpm run patch:seo-contact-us
 */

import { createClient } from "@sanity/client";
import { config } from "dotenv";

config();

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

const MINIMAL_SMALL_HEADING = "Contact Us";
const MINIMAL_HEADING = "Contact us to book a visit.";

type Doc = { _id: string; slug?: string; pageVariant?: string };

async function patchAllSEOContactUs() {
  const docs = await client.fetch<Doc[]>(
    `*[_type == "seoAndOtherPages" && (pageVariant == "developer" || pageVariant == "forSale")]{ _id, "slug": slug.current, pageVariant }`
  );

  if (!docs?.length) {
    console.log("No developer or sales SEO pages found in Sanity.");
    return;
  }

  console.log(
    `Found ${docs.length} page(s). Updating Contact Us section to minimal content...\n`
  );

  for (const doc of docs) {
    const slug = doc.slug || doc._id.replace(/^seoPage-/, "");
    await client
      .patch(doc._id)
      .set({
        "contactUsSection.smallHeading": MINIMAL_SMALL_HEADING,
        "contactUsSection.heading": MINIMAL_HEADING,
      })
      .commit();

    console.log(`  ✓ ${slug} (${doc.pageVariant})`);
  }

  console.log("\n✅ Done. Contact Us section updated in Sanity for all listed pages.");
  console.log("   Email, phone and images were left unchanged.");
}

patchAllSEOContactUs()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });
