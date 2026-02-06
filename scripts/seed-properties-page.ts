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

async function seedPropertiesPage() {
  try {
    // eslint-disable-next-line no-console
    console.log("Starting Properties page seed...");

    const basePath = join(process.cwd(), "public", "properties");

    // Upload banner image
    const imagePaths = {
      bannerBg: join(basePath, "banner-bg.jpg"),
    };

    // eslint-disable-next-line no-console
    console.log("Uploading Properties page images...");

    const bannerBgId = await uploadImageToSanity(imagePaths.bannerBg);

    const imageRef = (id: string) => ({
      _type: "image",
      asset: {
        _type: "reference",
        _ref: id,
      },
    });

    const baseUrl =
      process.env.NEXT_PUBLIC_SITE_URL || "https://pradevelopments.com.au";

    // === SEO SETTINGS ===
    const propertiesDescription =
      "Explore our premium properties for sale in Perth and Western Australia. Browse available homes, townhouses, and developments from PRA Developments.";

    const seoData = {
      _id: "propertiesSEOSettings",
      _type: "propertiesSEOSettings",
      metaTitle: "Properties | PRA Developments",
      metaDescription: propertiesDescription,
      canonicalUrl: `${baseUrl}/properties`,
      ogTitle: "Properties | PRA Developments",
      ogDescription: propertiesDescription,
      ogImage: imageRef(bannerBgId),
      ogImageAltText: "Properties page banner - PRA Developments",
      twitterCardType: "summary_large_image",
      robotsIndex: "index",
    };

    // === BANNER SECTION ===
    const bannerData = {
      _id: "propertiesBannerSection",
      _type: "propertiesBannerSection",
      title: "Properties",
      backgroundImage: imageRef(bannerBgId),
      breadcrumbLabel: "Properties",
      viewPropertyButtonText: "View Property",
    };

    // === INQUIRE SECTION (property detail pages) ===
    const inquireData = {
      _id: "propertiesInquireSection",
      _type: "propertiesInquireSection",
      propertiesLabel: "Properties",
      propertiesLink: "/properties",
      portfolioLabel: "Portfolio",
      portfolioLink: "/portfolio",
      inquireEmail: "paiman@pradevelopments.com.au",
    };

    // Upsert all documents
    // eslint-disable-next-line no-console
    console.log("Upserting Properties page documents into Sanity...");

    await Promise.all([
      client.createOrReplace(seoData),
      client.createOrReplace(bannerData),
      client.createOrReplace(inquireData),
    ]);

    // eslint-disable-next-line no-console
    console.log("Properties page documents seeded successfully!");
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error("Error seeding Properties page:", error);
    process.exit(1);
  }
}

seedPropertiesPage()
  .then(() => {
    // eslint-disable-next-line no-console
    console.log("Properties page seeding completed!");
    process.exit(0);
  })
  .catch((error) => {
    // eslint-disable-next-line no-console
    console.error("Fatal error:", error);
    process.exit(1);
  });

