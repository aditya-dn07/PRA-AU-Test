import { createClient } from "@sanity/client";
import { readFile } from "fs/promises";
import { join, basename } from "path";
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
    console.error(`Error uploading image ${imagePath}:`, error);
    throw error;
  }
}

async function seedWhyChooseUsSection() {
  try {
    console.log("Starting Why Choose Us section seed...");

    const basePath = join(process.cwd(), "public", "homepage", "whychooseus");
    const iconFiles = {
      localExpertise: "1.svg",
      premiumFinishes: "2.svg",
      kiwiOwned: "3.svg",
      customerCentric: "4.svg",
      innovativeSolutions: "5.svg",
      competitivePricing: "6.svg",
    };

    const uploadedIcons: Record<string, string> = {};

    for (const [key, file] of Object.entries(iconFiles)) {
      const fullPath = join(basePath, file);
      console.log(`Uploading Why Choose Us icon (${key}): ${fullPath}`);
      const assetId = await uploadImageToSanity(fullPath);
      console.log(`Uploaded ${key} with asset ID: ${assetId}`);
      uploadedIcons[key] = assetId;
    }

    const docId = "homeWhyChooseUsSection";

    const data = {
      _id: docId,
      _type: "homeWhyChooseUsSection",
      title: "Why Choose Us",
      subtitle: "Experience Excellence With Us!",
      features: [
        {
          _type: "object",
          title: "Local Expertise",
          description:
            "PRA Development's High End Property Developers in Christchurch ensure your investment flourishes. As leading experts, we navigate the local market, aligning projects with Christchurch's growth potential for a smart, future-proof investment.",
          icon: {
            _type: "image",
            asset: { _type: "reference", _ref: uploadedIcons.localExpertise },
          },
        },
        {
          _type: "object",
          title: "Premium Finishes",
          description:
            "As leading Property Developers in Christchurch, we create timeless, high-quality homes that blend exceptional design with enduring craftsmanship, setting the standard for excellence in construction and innovation.",
          icon: {
            _type: "image",
            asset: { _type: "reference", _ref: uploadedIcons.premiumFinishes },
          },
        },
        {
          _type: "object",
          title: "Kiwi Owned",
          description:
            "As specialists in Property Development Christchurch, we create luxurious homes that seamlessly blend Kiwi style with innovation, ensuring each residence is a masterpiece of quality, comfort, and community-inspired design.",
          icon: {
            _type: "image",
            asset: { _type: "reference", _ref: uploadedIcons.kiwiOwned },
          },
        },
        {
          _type: "object",
          title: "Customer Centric",
          description:
            "As a leading name in High-End Property Development in Christchurch, we put you first. With bespoke service and meticulous attention to detail, we bring your vision to life—seamlessly, stylishly, and without stress.",
          icon: {
            _type: "image",
            asset: { _type: "reference", _ref: uploadedIcons.customerCentric },
          },
        },
        {
          _type: "object",
          title: "Innovative Solutions",
          description:
            "As leading High End Property Developers, we design modern, elegant homes by blending advanced technology with contemporary trends—creating stylish, functional spaces that redefine comfort and sophistication.",
          icon: {
            _type: "image",
            asset: {
              _type: "reference",
              _ref: uploadedIcons.innovativeSolutions,
            },
          },
        },
        {
          _type: "object",
          title: "Competitive Pricing",
          description:
            "Our Property Developer in Christchurch team crafts high-quality homes in prime locations at competitive prices, blending affordability with excellence to bring your dream home to life.",
          icon: {
            _type: "image",
            asset: {
              _type: "reference",
              _ref: uploadedIcons.competitivePricing,
            },
          },
        },
      ],
    };

    console.log(
      `Upserting Why Choose Us section with document ID: ${docId}`,
    );

    await client.createOrReplace(data);

    console.log("Why Choose Us section upserted successfully!");
  } catch (error) {
    console.error("Error seeding Why Choose Us section:", error);
    process.exit(1);
  }
}

seedWhyChooseUsSection()
  .then(() => {
    console.log("Why Choose Us section seeding completed!");
    process.exit(0);
  })
  .catch((error) => {
    console.error("Fatal error:", error);
    process.exit(1);
  });





















