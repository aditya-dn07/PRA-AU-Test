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

async function seedSellYourLandPage() {
  try {
    // eslint-disable-next-line no-console
    console.log("Starting Sell Your Land page seed...");

    const basePath = join(process.cwd(), "public", "sellyourland");

    const imagePaths = {
      bannerBg: join(basePath, "banner-bg.webp"),
      section1: join(basePath, "section1.webp"),
      section2: join(basePath, "section2.webp"),
      svg1: join(basePath, "svg1.svg"),
      svg2: join(basePath, "svg2.svg"),
      svg3: join(basePath, "svg3.svg"),
      svg4: join(basePath, "svg4.svg"),
    };

    // Upload images
    // eslint-disable-next-line no-console
    console.log("Uploading Sell Your Land images...");

    const [
      bannerBgId,
      section1Id,
      section2Id,
      svg1Id,
      svg2Id,
      svg3Id,
      svg4Id,
    ] = await Promise.all([
      uploadImageToSanity(imagePaths.bannerBg),
      uploadImageToSanity(imagePaths.section1),
      uploadImageToSanity(imagePaths.section2),
      uploadImageToSanity(imagePaths.svg1),
      uploadImageToSanity(imagePaths.svg2),
      uploadImageToSanity(imagePaths.svg3),
      uploadImageToSanity(imagePaths.svg4),
    ]);

    // === SEO SETTINGS ===
    const metaDescription =
      "Sell your land to PRA Developments. We are actively seeking land for sale in Western Australia. Contact us today to discuss opportunities and receive a fair, no-obligation offer.";

    const seoStructuredData = JSON.stringify(
      {
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: "Sell Your Land | PRA Developments",
        description: metaDescription,
        url: "https://pradevelopments.com.au/sell-your-land",
        mainEntity: {
          "@type": "Service",
          name: "Land Purchase Service",
          description: metaDescription,
        },
      },
      null,
      2,
    );

    const seoData = {
      _id: "sellYourLandSEOSettings",
      _type: "sellYourLandSEOSettings",
      metaTitle: "Sell Your Land | PRA Developments",
      metaDescription,
      canonicalUrl: "https://pradevelopments.com.au/sell-your-land",
      ogTitle: "Sell Your Land to PRA Developments",
      ogDescription: metaDescription,
      ogImage: {
        _type: "image",
        asset: {
          _type: "reference",
          _ref: bannerBgId,
        },
      },
      ogImageAltText: "Sell Your Land to PRA Developments",
      twitterCardType: "summary_large_image",
      robotsIndex: "index",
      robotsFollow: "follow",
      structuredData: seoStructuredData,
    };

    // === BANNER SECTION ===
    const bannerData = {
      _id: "sellYourLandBannerSection",
      _type: "sellYourLandBannerSection",
      title: "Sell Your Land",
      backgroundImage: {
        _type: "image",
        asset: {
          _type: "reference",
          _ref: bannerBgId,
        },
      },
      breadcrumbLabel: "Sell Your Land",
    };

    // === MAIN CONTENT SECTION ===
    const mainContentData = {
      _id: "sellYourLandMainContentSection",
      _type: "sellYourLandMainContentSection",
      heading: "Sell Your Land to Us",
      description:
        "Are you looking to sell your land? Look no further! At PRA Developments we are actively seeking land for sale and would love to discuss opportunities with you. Reach out to us and start the conversation today.",
      email: "paiman@pradevelopments.com.au",
      phone: "+61 424 715 722",
      image: {
        _type: "image",
        asset: {
          _type: "reference",
          _ref: section1Id,
        },
      },
    };

    // === HOW IT WORKS SECTION ===
    const howItWorksData = {
      _id: "sellYourLandHowItWorksSection",
      _type: "sellYourLandHowItWorksSection",
      sectionTitle: "How It Works",
      steps: [
        {
          _type: "object",
          icon: {
            _type: "image",
            asset: {
              _type: "reference",
              _ref: svg1Id,
            },
          },
          title: "Submit Your Information",
          description:
            "Share the basic details about your land, such as location and size.",
        },
        {
          _type: "object",
          icon: {
            _type: "image",
            asset: {
              _type: "reference",
              _ref: svg2Id,
            },
          },
          title: "Evaluation",
          description:
            "We will assess your land based on market trends and other factors.",
        },
        {
          _type: "object",
          icon: {
            _type: "image",
            asset: {
              _type: "reference",
              _ref: svg3Id,
            },
          },
          title: "Receive Our Offer",
          description:
            "We will present you with a fair, no-obligation offer for your land.",
        },
        {
          _type: "object",
          icon: {
            _type: "image",
            asset: {
              _type: "reference",
              _ref: svg4Id,
            },
          },
          title: "Closing",
          description:
            "If you accept our offer, we will handle the paperwork for a smooth closing process.",
        },
      ],
    };

    // === CONTACT FORM SECTION ===
    const contactFormData = {
      _id: "sellYourLandContactFormSection",
      _type: "sellYourLandContactFormSection",
      formTitle: "Why Wait? Contact Us Today!",
      image: {
        _type: "image",
        asset: {
          _type: "reference",
          _ref: section2Id,
        },
      },
    };

    // Upsert all documents
    // eslint-disable-next-line no-console
    console.log("Upserting Sell Your Land documents into Sanity...");

    await Promise.all([
      client.createOrReplace(seoData),
      client.createOrReplace(bannerData),
      client.createOrReplace(mainContentData),
      client.createOrReplace(howItWorksData),
      client.createOrReplace(contactFormData),
    ]);

    // eslint-disable-next-line no-console
    console.log("Sell Your Land page documents seeded successfully!");
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error("Error seeding Sell Your Land page:", error);
    process.exit(1);
  }
}

seedSellYourLandPage()
  .then(() => {
    // eslint-disable-next-line no-console
    console.log("Sell Your Land page seeding completed!");
    process.exit(0);
  })
  .catch((error) => {
    // eslint-disable-next-line no-console
    console.error("Fatal error:", error);
    process.exit(1);
  });

