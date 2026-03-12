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

  const rawFaqs = data.contentSection?.faqs || [];

  function answerToPlainText(answer: string | unknown[]): string {
    if (typeof answer === "string") return answer;
    if (!Array.isArray(answer)) return "";
    return answer
      .map((block: { children?: Array<{ text?: string }> }) =>
        block?.children?.map((c) => c?.text ?? "").join("") ?? ""
      )
      .join("\n");
  }

  function stringToBlocks(text: string, index: number) {
    return [
      {
        _type: "block",
        _key: `faq-${index}`,
        children: [{ _type: "span", text }],
      },
    ];
  }

  const structuredData = JSON.stringify(
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: rawFaqs.map(
        (q: { question: string; answer: string | unknown[] }) => ({
          "@type": "Question",
          name: q.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: answerToPlainText(q.answer),
          },
        })
      ),
    },
    null,
    2
  );

  const faqsForSanity = rawFaqs.map(
    (q: { question: string; answer: string | unknown[] }, i: number) => ({
      question: q.question,
      answer:
        typeof q.answer === "string"
          ? stringToBlocks(q.answer, i)
          : Array.isArray(q.answer) && q.answer.length > 0
            ? q.answer
            : stringToBlocks("", i),
    })
  );

  const contentSection = {
    ...data.contentSection,
    faqs: faqsForSanity,
  };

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

  // Seed Content Section (answers as rich text blocks)
  await client.createOrReplace({
    _id: "faqPageContentSection",
    _type: "faqPageContentSection",
    ...contentSection,
  });

  console.log("✓ FAQ page seeded successfully!");
  console.log("Visit:", pageUrl);
}

function isSanityPermissionError(err: unknown): boolean {
  const body = err && typeof err === "object" && "responseBody" in err
    ? String((err as { responseBody?: string }).responseBody)
    : "";
  return (
    body.includes("insufficientPermissionsError") ||
    body.includes("permission") ||
    (err instanceof Error && err.message.includes("Insufficient permissions"))
  );
}

seedFAQPage()
  .then(() => process.exit(0))
  .catch((err) => {
    if (isSanityPermissionError(err)) {
      console.error("\n❌ Sanity API permission error.");
      console.error("Your SANITY_API_TOKEN does not have create/update permissions.");
      console.error("\nFix:");
      console.error("  1. Open https://www.sanity.io/manage → your project → API → Tokens");
      console.error("  2. Create a token with role \"Editor\" (or at least create + update), or");
      console.error("  3. Use an existing token that has document create/update (and optionally asset create for banner upload).");
      console.error("\nThen set SANITY_API_TOKEN in .env or .env.local and run pnpm seed:faq-page again.\n");
    } else {
      console.error("Fatal error:", err);
    }
    process.exit(1);
  });
