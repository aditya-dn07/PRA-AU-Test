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

async function seedHowWeBuildPage() {
  try {
    // eslint-disable-next-line no-console
    console.log("Starting How We Build page seed...");

    const basePath = join(process.cwd(), "public", "howwebuild");

    const imagePaths = {
      bannerBg: join(basePath, "banner-bg.webp"),
      phase1: [1, 2, 3].map((i) => join(basePath, "phase1", `${i}.webp`)),
      phase2: [1, 2, 3].map((i) => join(basePath, "phase2", `${i}.webp`)),
      phase3: [1, 2, 3].map((i) => join(basePath, "phase3", `${i}.webp`)),
      phase4: [1, 2, 3].map((i) => join(basePath, "phase4", `${i}.webp`)),
      phase5: [
        join(basePath, "phase5", "1.webp"),
        join(basePath, "phase5", "2.jpeg"),
      ],
    };

    // Upload banner image
    const bannerBgId = await uploadImageToSanity(imagePaths.bannerBg);

    // Upload phase images
    const uploadPhaseImages = async (paths: string[]) =>
      Promise.all(paths.map((p) => uploadImageToSanity(p)));

    const [
      phase1ImageIds,
      phase2ImageIds,
      phase3ImageIds,
      phase4ImageIds,
      phase5ImageIds,
    ] = await Promise.all([
      uploadPhaseImages(imagePaths.phase1),
      uploadPhaseImages(imagePaths.phase2),
      uploadPhaseImages(imagePaths.phase3),
      uploadPhaseImages(imagePaths.phase4),
      uploadPhaseImages(imagePaths.phase5),
    ]);

    // === SEO SETTINGS ===
    const metaDescription =
      "Discover how PRA Developments builds premium-quality homes in Christchurch through a carefully planned, five-phase process from land selection to ongoing support.";

    const seoData = {
      _id: "howWeBuildSEOSettings",
      _type: "howWeBuildSEOSettings",
      metaTitle: "How We Build | PRA Developments",
      metaDescription,
      canonicalUrl: "https://pradevelopments.co.nz/how-we-build",
      ogTitle: "How We Build | PRA Developments",
      ogDescription: metaDescription,
      ogImage: {
        _type: "image",
        asset: {
          _type: "reference",
          _ref: bannerBgId,
        },
      },
      ogImageAltText: "PRA Developments How We Build banner",
      twitterCardType: "summary_large_image",
      robotsIndex: "index",
      robotsFollow: "follow",
      structuredData: JSON.stringify(
        {
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: "How We Build | PRA Developments",
          description: metaDescription,
          url: "https://pradevelopments.co.nz/how-we-build",
        },
        null,
        2,
      ),
    };

    // === BANNER SECTION ===
    const bannerData = {
      _id: "howWeBuildBannerSection",
      _type: "howWeBuildBannerSection",
      title: "How We Build",
      backgroundImage: {
        _type: "image",
        asset: {
          _type: "reference",
          _ref: bannerBgId,
        },
      },
      breadcrumbLabel: "How We Build",
    };

    // === BUILDING PROCESS SECTION ===
    const buildingProcessData = {
      _id: "howWeBuildBuildingProcessSection",
      _type: "howWeBuildBuildingProcessSection",
      heading: "Our Building Process in Christchurch",
    };

    // === PHASES SECTION ===
    const phasesData = {
      _id: "howWeBuildPhasesSection",
      _type: "howWeBuildPhasesSection",
      phases: [
        {
          _type: "object",
          phaseNumber: 1,
          title: "Phase 1: Selecting the Finest Land",
          shortTitle: "Selecting the Finest Land",
          description:
            "We begin by picking premium quality land in Christchurch, ensuring that it meets our high standards. The most important thing we look for when purchasing a land is the potential for it to become more valuable over time for the person who will own it in the future. We also ensure that we choose premium locations so that our homes fit perfectly with their surroundings.",
          images: phase1ImageIds.map((id) => ({
            _type: "image",
            asset: {
              _type: "reference",
              _ref: id,
            },
          })),
        },
        {
          _type: "object",
          phaseNumber: 2,
          title: "Phase 2: From Ideas to Blueprints",
          shortTitle: "From Ideas to Blueprints",
          description:
            "At this stage our skilled architects bring their visions to life. They create designs that maximise space and complement the land's beauty, taking into account the local environment and regulations in Christchurch to ensure your home is not only stunning but also compliant. This phase ensures we're all set before the construction begins.",
          images: phase2ImageIds.map((id) => ({
            _type: "image",
            asset: {
              _type: "reference",
              _ref: id,
            },
          })),
        },
        {
          _type: "object",
          phaseNumber: 3,
          title: "Phase 3: From Build to Finish",
          shortTitle: "From Build to Finish",
          description:
            "Here's where your dream starts to take shape. Our experienced builders and contractors use premium-quality materials to bring the design to life. Our attention to detail ensures that each aspect meets our high standards. Additionally, our interior designers enhance your space's functionality and aesthetics. They create an environment that resonates with your lifestyle.",
          images: phase3ImageIds.map((id) => ({
            _type: "image",
            asset: {
              _type: "reference",
              _ref: id,
            },
          })),
        },
        {
          _type: "object",
          phaseNumber: 4,
          title: "Phase 4: Inspection and Handover to Happy Owner",
          shortTitle: "Inspection and Handover",
          description:
            "Before we hand over the keys, we conduct a thorough inspection to ensure everything is perfect. We address any last-minute details and make sure you're satisfied with the result. Once everything is approved, it's time to celebrate as we hand over the keys to your premium-quality home in Christchurch.",
          images: phase4ImageIds.map((id) => ({
            _type: "image",
            asset: {
              _type: "reference",
              _ref: id,
            },
          })),
        },
        {
          _type: "object",
          phaseNumber: 5,
          title: "Phase 5: Staying in Touch for Ultimate Customer Satisfaction",
          shortTitle: "Staying in Touch",
          description:
            "Our commitment continues even after you move in as we make sure that we are always in touch. Our goal is your long-term happiness and satisfaction. That is why we provide information on maintenance, warranties, and any questions you might have about your new home and stay connected post handover too.",
          images: phase5ImageIds.map((id) => ({
            _type: "image",
            asset: {
              _type: "reference",
              _ref: id,
            },
          })),
        },
      ],
    };

    // === READY TO MAKE THE SHIFT CTA SECTION ===
    const ctaSectionData = {
      _id: "howWeBuildCTASection",
      _type: "howWeBuildCTASection",
      heading: "Ready to make the shift?",
      subtitle:
        "Contact us and begin your journey towards owning your dream house today!",
      email: "paiman@pradevelopments.com.au",
      phone: "+61 424 715 722",
    };

    // Upsert all documents
    // eslint-disable-next-line no-console
    console.log("Upserting How We Build documents into Sanity...");

    await Promise.all([
      client.createOrReplace(seoData),
      client.createOrReplace(bannerData),
      client.createOrReplace(buildingProcessData),
      client.createOrReplace(phasesData),
      client.createOrReplace(ctaSectionData),
    ]);

    // eslint-disable-next-line no-console
    console.log("How We Build page documents seeded successfully!");
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error("Error seeding How We Build page:", error);
    process.exit(1);
  }
}

seedHowWeBuildPage()
  .then(() => {
    // eslint-disable-next-line no-console
    console.log("How We Build page seeding completed!");
    process.exit(0);
  })
  .catch((error) => {
    // eslint-disable-next-line no-console
    console.error("Fatal error:", error);
    process.exit(1);
  });


