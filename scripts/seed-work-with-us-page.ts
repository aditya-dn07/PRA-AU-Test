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

async function seedWorkWithUsPage() {
  try {
    // eslint-disable-next-line no-console
    console.log("Starting Work With Us page seed...");

    const basePath = join(process.cwd(), "public", "workwithus");

    const imagePaths = {
      bannerBg: join(basePath, "banner-bg.webp"),
      whyWorkWithUsImage: join(basePath, "whyworkwithus", "image.webp"),
      benefitIcon1: join(basePath, "whyworkwithus", "icon1.svg"),
      benefitIcon2: join(basePath, "whyworkwithus", "icon2.svg"),
      benefitIcon3: join(basePath, "whyworkwithus", "icon3.svg"),
    };

    // Upload images
    // eslint-disable-next-line no-console
    console.log("Uploading Work With Us images...");

    const [
      bannerBgId,
      whyWorkWithUsImageId,
      benefitIcon1Id,
      benefitIcon2Id,
      benefitIcon3Id,
    ] = await Promise.all([
      uploadImageToSanity(imagePaths.bannerBg),
      uploadImageToSanity(imagePaths.whyWorkWithUsImage),
      uploadImageToSanity(imagePaths.benefitIcon1),
      uploadImageToSanity(imagePaths.benefitIcon2),
      uploadImageToSanity(imagePaths.benefitIcon3),
    ]);

    // === BANNER SECTION ===
    const bannerData = {
      _id: "workWithUsBannerSection",
      _type: "workWithUsBannerSection",
      title: "Work With Us",
      backgroundImage: {
        _type: "image",
        asset: {
          _type: "reference",
          _ref: bannerBgId,
        },
      },
      breadcrumbLabel: "Work With Us",
    };

    // === WHY WORK WITH US SECTION ===
    const whyWorkWithUsData = {
      _id: "workWithUsWhyWorkWithUsSection",
      _type: "workWithUsWhyWorkWithUsSection",
      smallTitle: "Why Work With Us",
      mainHeading:
        "Embrace a work culture that thrives on teamwork, innovation, and inclusivity.",
      description:
        "Collaborating with us means partnering with a team dedicated to excellence in every aspect of real estate development. Our commitment to providing premium quality results, while building strong partnerships, ensures a mutually beneficial relationship to everyone involved. We prioritise:",
      benefits: [
        {
          _type: "object",
          title: "Transparent Communication",
          icon: {
            _type: "image",
            asset: {
              _type: "reference",
              _ref: benefitIcon1Id,
            },
          },
        },
        {
          _type: "object",
          title: "Fair Compensation",
          icon: {
            _type: "image",
            asset: {
              _type: "reference",
              _ref: benefitIcon2Id,
            },
          },
        },
        {
          _type: "object",
          title: "Timely Project Completion",
          icon: {
            _type: "image",
            asset: {
              _type: "reference",
              _ref: benefitIcon3Id,
            },
          },
        },
      ],
      image: {
        _type: "image",
        asset: {
          _type: "reference",
          _ref: whyWorkWithUsImageId,
        },
      },
    };

    // === BECOME CONTRACTOR SECTION ===
    const becomeContractorData = {
      _id: "workWithUsBecomeContractorSection",
      _type: "workWithUsBecomeContractorSection",
      title: "Become a Contractor",
      description:
        "At PRA Developments we are continuously looking for dedicated and skilled builders and contractors to help us bring our visions to life. So, if you are a construction professional committed to excellence and quality, we invite you to register your company's interest with us. Please take a moment to complete the form below, and our team will get back to you soon.",
      callToActionButtonText: "CALL NOW",
      phoneNumber: "+61 424 715 722",
    };

    // === RAISING THE BAR SECTION ===
    const raisingTheBarData = {
      _id: "workWithUsRaisingTheBarSection",
      _type: "workWithUsRaisingTheBarSection",
      heading: "Raising the bar in construction through trusted relationships",
      description:
        "Our team at PRA Developments believes in having partnerships with contractors and customers which is built on trust. Our vision is to create a more thriving landscape, ensuring attention to detail, and catering to the needs of both our clients and contractors.",
      email: "paiman@pradevelopments.com.au",
      phone: "+61 424 715 722",
    };

    // Upsert all documents
    // eslint-disable-next-line no-console
    console.log("Upserting Work With Us documents into Sanity...");

    await Promise.all([
      client.createOrReplace(bannerData),
      client.createOrReplace(whyWorkWithUsData),
      client.createOrReplace(becomeContractorData),
      client.createOrReplace(raisingTheBarData),
    ]);

    // eslint-disable-next-line no-console
    console.log("Work With Us page documents seeded successfully!");
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error("Error seeding Work With Us page:", error);
    process.exit(1);
  }
}

seedWorkWithUsPage()
  .then(() => {
    // eslint-disable-next-line no-console
    console.log("Work With Us page seeding completed!");
    process.exit(0);
  })
  .catch((error) => {
    // eslint-disable-next-line no-console
    console.error("Fatal error:", error);
    process.exit(1);
  });


