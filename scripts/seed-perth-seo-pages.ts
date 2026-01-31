/**
 * Seeds three SEO pages so footer links work:
 * - /investment-properties-in-perth
 * - /new-developments-in-perth
 * - /properties-in-perth
 *
 * Run: pnpm exec tsx scripts/seed-perth-seo-pages.ts
 * Or:  pnpm run seed:perth-seo-pages
 */

import { createClient } from "@sanity/client";
import { config } from "dotenv";

config();

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET;
const apiToken = process.env.SANITY_API_TOKEN;
const baseUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://pradevelopments.com.au";

if (!projectId || !dataset || !apiToken) {
  throw new Error(
    "Missing NEXT_PUBLIC_SANITY_PROJECT_ID, NEXT_PUBLIC_SANITY_DATASET or SANITY_API_TOKEN"
  );
}

const client = createClient({
  projectId,
  dataset,
  apiVersion: "2024-01-01",
  useCdn: false,
  token: apiToken,
});

const PAGES: Array<{
  slug: string;
  bannerHeading: string;
  metaTitle: string;
  metaDescription: string;
  boldVisionHeading: string;
  boldVisionText: string;
}> = [
  {
    slug: "investment-properties-in-perth",
    bannerHeading: "Investment Properties in Perth",
    metaTitle: "Investment Properties in Perth | PRA Developments",
    metaDescription:
      "Explore investment properties in Perth with PRA Developments. Quality townhouses and new developments for investors seeking strong returns in Perth and Belmont.",
    boldVisionHeading: "Investment Properties in Perth",
    boldVisionText:
      "PRA Developments offers investment-grade properties in Perth and Belmont. Our townhouses and new developments are designed for strong rental demand and long-term capital growth, with fixed-price contracts and premium inclusions.",
  },
  {
    slug: "new-developments-in-perth",
    bannerHeading: "New Developments in Perth",
    metaTitle: "New Developments in Perth | PRA Developments",
    metaDescription:
      "Discover new developments in Perth by PRA Developments. Thoughtfully designed townhouses and residential projects in Perth and Belmont.",
    boldVisionHeading: "New Developments in Perth",
    boldVisionText:
      "PRA Developments is delivering new residential developments across Perth and Belmont. Our projects combine modern design, quality construction and well-connected locations for homeowners and investors.",
  },
  {
    slug: "properties-in-perth",
    bannerHeading: "Properties in Perth",
    metaTitle: "Properties in Perth | PRA Developments",
    metaDescription:
      "Find properties in Perth with PRA Developments. New townhouses and homes in Perth and Belmont for owner-occupiers and investors.",
    boldVisionHeading: "Properties in Perth",
    boldVisionText:
      "PRA Developments offers a range of properties in Perth and Belmont. From new townhouses to ready-made homes, we deliver quality, fixed-price options for first-home buyers and investors.",
  },
];

async function seedPerthSeoPages() {
  console.log("Seeding Perth SEO pages...\n");

  for (const page of PAGES) {
    const docId = `seo-${page.slug}`;
    const canonicalUrl = `${baseUrl.replace(/\/$/, "")}/${page.slug}`;

    const doc = {
      _id: docId,
      _type: "seoAndOtherPages",
      slug: {
        _type: "slug",
        current: page.slug,
      },
      pageVariant: "developer",
      bannerSection: {
        heading: page.bannerHeading,
        breadcrumbLabel: page.bannerHeading,
      },
      boldVisionSection: {
        heading: page.boldVisionHeading,
        text: page.boldVisionText,
      },
      seoSettings: {
        metaTitle: page.metaTitle,
        metaDescription: page.metaDescription,
        canonicalUrl,
        robotsIndex: "index",
        robotsFollow: "follow",
      },
    };

    await client.createOrReplace(doc);
    console.log(`✓ ${page.slug} -> ${canonicalUrl}`);
  }

  console.log("\nDone. Pages are available at:");
  console.log(`  ${baseUrl}/investment-properties-in-perth`);
  console.log(`  ${baseUrl}/new-developments-in-perth`);
  console.log(`  ${baseUrl}/properties-in-perth`);
}

seedPerthSeoPages().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
