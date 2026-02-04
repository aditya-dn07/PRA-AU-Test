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

async function seedTeamPage() {
  try {
    // eslint-disable-next-line no-console
    console.log("Starting Meet The Team page seed...");

    const basePath = join(process.cwd(), "public", "meettheteam");

    const imagePaths = {
      bannerBg: join(process.cwd(), "public", "about", "apartment_3-1.webp"),
      ceo: join(basePath, "ceo.webp"),
      cfo: join(basePath, "cfo.webp"),
    };

    // Upload images
    // eslint-disable-next-line no-console
    console.log("Uploading Meet The Team images...");

    const [bannerBgId, ceoImageId, cfoImageId] = await Promise.all([
      uploadImageToSanity(imagePaths.bannerBg),
      uploadImageToSanity(imagePaths.ceo),
      uploadImageToSanity(imagePaths.cfo),
    ]);

    // === SEO SETTINGS ===
    const metaDescription =
      "Meet the executive team behind PRA Developments, including CEO Paiman Nazari and CFO Arman Nazari, leading premium real estate projects across Australia.";

    const seoData = {
      _id: "teamSEOSettings",
      _type: "teamSEOSettings",
      metaTitle: "Meet The Team | PRA Developments",
      metaDescription,
      ogTitle: "Meet The Team at PRA Developments",
      ogDescription: metaDescription,
      ogImage: {
        _type: "image",
        asset: {
          _type: "reference",
          _ref: bannerBgId,
        },
      },
      ogImageAltText: "Meet the PRA Developments team banner background",
      twitterCardType: "summary_large_image",
      robotsIndex: "index",
      robotsFollow: "follow",
      structuredData: JSON.stringify(
        {
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: "Meet The Team | PRA Developments",
          description: metaDescription,
          url: "/meet-the-team",
        },
        null,
        2,
      ),
    };

    // === BANNER SECTION ===
    const bannerData = {
      _id: "teamBannerSection",
      _type: "teamBannerSection",
      title: "Meet The Team",
      backgroundImage: {
        _type: "image",
        asset: {
          _type: "reference",
          _ref: bannerBgId,
        },
      },
      breadcrumbLabel: "Meet The Team",
    };

    // === EXECUTIVE TEAM SECTION ===
    const executiveTeamData = {
      _id: "teamExecutiveTeamSection",
      _type: "teamExecutiveTeamSection",
      sectionTitle: "Meet Our Executive Team",
      teamMembers: [
        {
          _type: "object",
          name: "Paiman Nazari",
          role: "CEO",
          image: {
            _type: "image",
            asset: {
              _type: "reference",
              _ref: ceoImageId,
            },
          },
          phone: "+61 424 715 722",
          email: "paiman@pradevelopments.com.au",
        },
        {
          _type: "object",
          name: "Arman Nazari",
          role: "CFO",
          image: {
            _type: "image",
            asset: {
              _type: "reference",
              _ref: cfoImageId,
            },
          },
          phone: "+61 424 247 051",
          email: "arman@pradevelopments.com.au",
        },
      ],
    };

    // Upsert all documents
    // eslint-disable-next-line no-console
    console.log("Upserting Meet The Team documents into Sanity...");

    await Promise.all([
      client.createOrReplace(seoData),
      client.createOrReplace(bannerData),
      client.createOrReplace(executiveTeamData),
    ]);

    // eslint-disable-next-line no-console
    console.log("Meet The Team page documents seeded successfully!");
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error("Error seeding Meet The Team page:", error);
    process.exit(1);
  }
}

seedTeamPage()
  .then(() => {
    // eslint-disable-next-line no-console
    console.log("Meet The Team page seeding completed!");
    process.exit(0);
  })
  .catch((error) => {
    // eslint-disable-next-line no-console
    console.error("Fatal error:", error);
    process.exit(1);
  });


