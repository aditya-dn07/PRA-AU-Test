/**
 * Seed the FAQ page from data/faq-page.json
 * Run: pnpm seed:faq-page
 * Then visit: http://localhost:3000/faqs
 */

import { createClient } from "@sanity/client";
import { config } from "dotenv";
import { readFile } from "fs/promises";
import { basename, join } from "path";

config({ path: join(process.cwd(), ".env") });
config({ path: join(process.cwd(), ".env.local") });

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET;
const apiToken = process.env.SANITY_API_TOKEN;

if (!projectId || !dataset || !apiToken) {
  throw new Error("Missing SANITY environment variables");
}

const client = createClient({
  projectId,
  dataset,
  apiVersion: "2024-01-01",
  useCdn: false,
  token: apiToken,
});

async function uploadImage(imagePath: string): Promise<string> {
  const imageBuffer = await readFile(imagePath);
  const filename = basename(imagePath);
  const asset = await client.assets.upload("image", imageBuffer, { filename });
  return asset._id;
}

async function seedFAQPage() {
  console.log("Loading data from data/faq-page.json...");
  const raw = await readFile(join(process.cwd(), "data", "faq-page.json"), "utf-8");
  const data = JSON.parse(raw);

  // Upload banner image
  let bannerImageRef;
  if (data.bannerSection?.backgroundImagePath) {
    const fullPath = join(process.cwd(), "public", data.bannerSection.backgroundImagePath);
    try {
      console.log("Uploading banner image...");
      const assetId = await uploadImage(fullPath);
      bannerImageRef = { _type: "image", asset: { _type: "reference", _ref: assetId } };
    } catch (err) {
      console.warn("Could not upload banner image:", err);
    }
  }

  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://pradevelopments.com.au";
  const pageUrl = `${baseUrl}/faqs`;

  const structuredData = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: data.contentSection?.faqCategories?.flatMap((cat: any) =>
      cat.questions.map((q: any) => ({
        "@type": "Question",
        name: q.question,
        acceptedAnswer: { "@type": "Answer", text: q.answer },
      }))
    ) || [],
  }, null, 2);

  // Seed SEO Settings
  await client.createOrReplace({
    _id: "faqPageSEOSettings",
    _type: "faqPageSEOSettings",
    ...data.seoSettings,
    canonicalUrl: pageUrl,
    structuredData,
  });

  // Seed Banner Section
  await client.createOrReplace({
    _id: "faqPageBannerSection",
    _type: "faqPageBannerSection",
    title: data.bannerSection.title,
    ...(bannerImageRef && { backgroundImage: bannerImageRef }),
    breadcrumbLabel: data.bannerSection.breadcrumbLabel,
  });

  // Seed Content Section
  await client.createOrReplace({
    _id: "faqPageContentSection",
    _type: "faqPageContentSection",
    ...data.contentSection,
  });

  console.log("✓ FAQ page seeded successfully!");
  console.log("Visit:", pageUrl);
}

seedFAQPage()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error("Fatal error:", err);
    process.exit(1);
  });
