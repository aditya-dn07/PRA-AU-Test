import { createClient } from "@sanity/client";
import { config } from "dotenv";
import { readFile } from "fs/promises";
import { join } from "path";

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

async function uploadImage(path: string): Promise<string> {
  const buffer = await readFile(path);
  const asset = await client.assets.upload("image", buffer, {
    filename: path.split("/").pop() || "image.webp",
  });
  return asset._id;
}

async function seedStandardInclusionsSection() {
  const docId = "homeStandardInclusionsSection";

  const imagePaths = [
    join(process.cwd(), "public", "homepage", "featuredproperties", "kitchen.webp"),
    join(process.cwd(), "public", "homepage", "featuredproperties", "bathroom.webp"),
    join(process.cwd(), "public", "homepage", "featuredproperties", "livingroom.webp"),
  ];

  const rightSideImages: { _type: string; asset: { _type: string; _ref: string } }[] = [];
  for (const p of imagePaths) {
    try {
      const assetId = await uploadImage(p);
      rightSideImages.push({
        _type: "image",
        asset: { _type: "reference", _ref: assetId },
      });
    } catch (err) {
      console.warn("Could not upload", p, err);
    }
  }

  const data = {
    _id: docId,
    _type: "homeStandardInclusionsSection",
    sectionLabel: "STANDARD INCLUSIONS",
    heading: "What's Included in Every Home",
    bullets: [
      "Designer kitchen with cooktop, oven & dishwasher",
      "Driveway & full landscaping",
      "Heat pump & energy‑efficient fittings",
      "Premium bathroom fittings",
      "Turnkey ready (no extra surprise costs)",
    ],
    ctaText: "Download Full Inclusions List",
    ctaLink: "/inclusions-list",
    ...(rightSideImages.length > 0 && { rightSideImages }),
  };

  await client.createOrReplace(data);
  console.log("Standard Inclusions section seeded:", docId);
  if (rightSideImages.length > 0) {
    console.log("  Added", rightSideImages.length, "images. Edit in Sanity: Home Page → Standard Inclusions (images editable here)");
  }
}

seedStandardInclusionsSection()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });
