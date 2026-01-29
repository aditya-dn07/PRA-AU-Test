/**
 * Seed new SEO fields for existing `seoAndOtherPages` documents without
 * overwriting any existing data.
 *
 * Run with:
 *   npx ts-node scripts/seed-seo-and-other-pages.ts
 *
 * Requirements:
 * - SANITY_PROJECT_ID, SANITY_DATASET, SANITY_API_VERSION, SANITY_TOKEN
 *   must be available in environment (same as app uses).
 */

import { client } from "@/sanity/lib/client";

type Doc = {
  _id: string;
  slug?: { current?: string };
  bannerSection?: { heading?: string };
  boldVisionSection?: { text?: string };
  seoSettings?: {
    metaTitle?: string;
    metaDescription?: string;
    canonicalUrl?: string;
    ogTitle?: string;
    ogDescription?: string;
    ogImageAltText?: string;
    twitterCardType?: string;
    twitterSite?: string;
    twitterCreator?: string;
    robotsIndex?: string;
    robotsFollow?: string;
    keywords?: string[];
  };
};

async function main() {
  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL || "https://pradevelopments.com.au";

  const docs = await client.fetch<Doc[]>(
    `*[_type == "seoAndOtherPages"]{
      _id,
      slug{current},
      bannerSection{heading},
      boldVisionSection{text},
      seoSettings
    }`
  );

  const tx = client.transaction();
  let patched = 0;

  for (const doc of docs) {
    const updates: Record<string, any> = {};
    const slug = doc.slug?.current || "";
    const heading = doc.bannerSection?.heading;
    const bodyText = doc.boldVisionSection?.text;
    const seo = doc.seoSettings || {};

    const normalizedBase = baseUrl.replace(/\/$/, "");
    const canonical = slug ? `${normalizedBase}/${slug}` : baseUrl;

    if (!seo.metaTitle && heading) updates["seoSettings.metaTitle"] = heading;
    if (!seo.metaDescription && bodyText)
      updates["seoSettings.metaDescription"] = bodyText;
    if (!seo.canonicalUrl) updates["seoSettings.canonicalUrl"] = canonical;
    if (!seo.ogTitle && (seo.metaTitle || heading))
      updates["seoSettings.ogTitle"] = seo.metaTitle || heading;
    if (!seo.ogDescription && (seo.metaDescription || bodyText))
      updates["seoSettings.ogDescription"] = seo.metaDescription || bodyText;
    if (!seo.ogImageAltText && (seo.metaTitle || heading))
      updates["seoSettings.ogImageAltText"] = seo.metaTitle || heading;
    if (!seo.twitterCardType)
      updates["seoSettings.twitterCardType"] = "summary_large_image";
    if (!seo.robotsIndex) updates["seoSettings.robotsIndex"] = "index";
    if (!seo.robotsFollow) updates["seoSettings.robotsFollow"] = "follow";

    if (Object.keys(updates).length > 0) {
      tx.patch(doc._id, { set: updates, setIfMissing: { seoSettings: {} } });
      patched += 1;
    }
  }

  if (patched === 0) {
    console.log("No documents required SEO seeding.");
    return;
  }

  await tx.commit();
  console.log(`Seeded SEO fields on ${patched} document(s).`);
}

main().catch((err) => {
  console.error("Seeding failed:", err);
  process.exit(1);
});

