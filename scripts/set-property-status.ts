/**
 * Update a property's propertyDetails.status without opening Studio.
 *
 * Usage:
 *   pnpm exec tsx scripts/set-property-status.ts <slug> <for-sale|coming-soon|sold-out>
 *
 * Requires SANITY_API_TOKEN with Editor (or write) permissions in .env
 */
import { createClient } from "@sanity/client";
import { config } from "dotenv";

config();

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET;
const apiToken = process.env.SANITY_API_TOKEN;

const ALLOWED = new Set(["for-sale", "coming-soon", "sold-out"]);

async function main() {
  const slug = process.argv[2];
  const status = process.argv[3];

  if (!projectId || !dataset || !apiToken) {
    console.error(
      "Missing env: NEXT_PUBLIC_SANITY_PROJECT_ID, NEXT_PUBLIC_SANITY_DATASET, SANITY_API_TOKEN"
    );
    process.exit(1);
  }

  if (!slug || !status) {
    console.error(
      "Usage: pnpm exec tsx scripts/set-property-status.ts <slug> <for-sale|coming-soon|sold-out>"
    );
    process.exit(1);
  }

  if (!ALLOWED.has(status)) {
    console.error(`Invalid status. Use one of: ${[...ALLOWED].join(", ")}`);
    process.exit(1);
  }

  const client = createClient({
    projectId,
    dataset,
    apiVersion: "2024-01-01",
    useCdn: false,
    token: apiToken,
  });

  const doc = await client.fetch<{ _id: string; title?: string } | null>(
    `*[_type == "property" && slug.current == $slug][0]{ _id, "title": bannerSection.title }`,
    { slug }
  );

  if (!doc?._id) {
    console.error(`No property found with slug.current == "${slug}"`);
    process.exit(1);
  }

  await client
    .patch(doc._id)
    .set({ "propertyDetails.status": status })
    .commit();

  console.log(
    `OK — "${doc.title ?? doc._id}" (${doc._id}) → propertyDetails.status = "${status}"`
  );
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
