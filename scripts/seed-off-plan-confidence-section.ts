import { createClient } from "@sanity/client";
import { readFile } from "fs/promises";
import { join, basename } from "path";
import { config } from "dotenv";

config();

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET;
const apiToken = process.env.SANITY_API_TOKEN;

if (!projectId || !dataset || !apiToken) {
  throw new Error(
    "Missing NEXT_PUBLIC_SANITY_PROJECT_ID, NEXT_PUBLIC_SANITY_DATASET or SANITY_API_TOKEN"
  );
}

const client = createClient({
  projectId,
  dataset,
  apiVersion: "2024-01-01",
  useCdn: false,
  token: apiToken,
});

async function uploadImageToSanity(imagePath: string): Promise<string> {
  const imageBuffer = await readFile(imagePath);
  const filename = basename(imagePath);
  const asset = await client.assets.upload("image", imageBuffer, {
    filename,
  });
  return asset._id;
}

async function seedOffPlanConfidenceSection() {
  const docId = "homeOffPlanConfidenceSection";

  // Upload dummy image from public (same as component fallback)
  const imagePath = join(process.cwd(), "public", "howwebuild", "banner-bg.webp");
  console.log("Uploading off-the-plan section image...");
  const imageAssetId = await uploadImageToSanity(imagePath);
  console.log("Image uploaded:", imageAssetId);

  const data = {
    _id: docId,
    _type: "homeOffPlanConfidenceSection",
    sectionLabel: "Off-the-plan confidence (fear handling)",
    heading: "Buying off the plan should feel structured, not risky",
    copy: "Some buyers prefer not to purchase off the plan. That is completely understandable. If you are considering off-the-plan opportunities, we keep the process clear with written documentation, realistic timelines, and structured milestones. If you want maximum certainty, we will guide you towards homes that are already built or already under construction.",
    buttonText: "Learn about buying off the plan",
    buttonLink: "/how-we-build#off-the-plan",
    secondaryLinkText: "How we build",
    secondaryLinkUrl: "/how-we-build",
    image: {
      _type: "image",
      asset: {
        _type: "reference",
        _ref: imageAssetId,
      },
    },
  };

  await client.createOrReplace(data);
  console.log("Off-the-Plan Confidence section seeded:", docId);
}

seedOffPlanConfidenceSection()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });
