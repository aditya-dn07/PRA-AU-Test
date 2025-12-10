import { createClient } from "@sanity/client";
import { readFile } from "fs/promises";
import { basename, join } from "path";
import { config } from "dotenv";

// Load environment variables from .env file
config();

// Validate required environment variables
const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET;
const apiToken = process.env.SANITY_API_TOKEN;

if (!projectId) {
  throw new Error("Missing NEXT_PUBLIC_SANITY_PROJECT_ID environment variable");
}

if (!dataset) {
  throw new Error("Missing NEXT_PUBLIC_SANITY_DATASET environment variable");
}

if (!apiToken) {
  throw new Error("Missing SANITY_API_TOKEN environment variable");
}

const client = createClient({
  projectId,
  dataset,
  apiVersion: "2024-01-01",
  useCdn: false,
  token: apiToken,
});

async function uploadImageToSanity(imagePath: string): Promise<string> {
  try {
    const imageBuffer = await readFile(imagePath);
    const filename = basename(imagePath);
    const asset = await client.assets.upload("image", imageBuffer, {
      filename,
    });
    return asset._id;
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error(`Error uploading image ${imagePath}:`, error);
    throw error;
  }
}

async function seedPortfolioPage() {
  try {
    // eslint-disable-next-line no-console
    console.log("Starting Portfolio page seed...");

    const basePath = join(process.cwd(), "public", "portfolio");

    // Upload banner image
    const imagePaths = {
      bannerBg: join(basePath, "banner-bg.webp"),
    };

    // eslint-disable-next-line no-console
    console.log("Uploading Portfolio page images...");

    const bannerBgId = await uploadImageToSanity(imagePaths.bannerBg);

    const imageRef = (id: string) => ({
      _type: "image",
      asset: {
        _type: "reference",
        _ref: id,
      },
    });

    const baseUrl =
      process.env.NEXT_PUBLIC_SITE_URL || "https://pradevelopments.co.nz";

    // === SEO SETTINGS ===
    const portfolioDescription =
      "View our portfolio of completed and sold-out properties. Explore successful developments by PRA Developments across New Zealand and Australia.";

    const seoData = {
      _id: "portfolioSEOSettings",
      _type: "portfolioSEOSettings",
      metaTitle: "Portfolio | PRA Developments",
      metaDescription: portfolioDescription,
      canonicalUrl: `${baseUrl}/portfolio`,
      ogTitle: "Portfolio | PRA Developments",
      ogDescription: portfolioDescription,
      ogImage: imageRef(bannerBgId),
      ogImageAltText: "Portfolio page banner - PRA Developments",
      twitterCardType: "summary_large_image",
      robotsIndex: "index",
    };

    // === BANNER SECTION ===
    const bannerData = {
      _id: "portfolioBannerSection",
      _type: "portfolioBannerSection",
      title: "Portfolio",
      backgroundImage: imageRef(bannerBgId),
      breadcrumbLabel: "Portfolio",
    };

    // Upsert all documents
    // eslint-disable-next-line no-console
    console.log("Upserting Portfolio page documents into Sanity...");

    await Promise.all([
      client.createOrReplace(seoData),
      client.createOrReplace(bannerData),
    ]);

    // eslint-disable-next-line no-console
    console.log("Portfolio page documents seeded successfully!");
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error("Error seeding Portfolio page:", error);
    process.exit(1);
  }
}

seedPortfolioPage()
  .then(() => {
    // eslint-disable-next-line no-console
    console.log("Portfolio page seeding completed!");
    process.exit(0);
  })
  .catch((error) => {
    // eslint-disable-next-line no-console
    console.error("Fatal error:", error);
    process.exit(1);
  });

