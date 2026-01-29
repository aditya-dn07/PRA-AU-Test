/**
 * Seed the Building Features section (buildingPhilosophySection) in Sanity.
 * Matches the layout from the UI reference: BUILDING FEATURES label, big title, 3 feature cards with images.
 * Uses images from public/heiglight_section/ (game-room.jpg, play.jpg, sauna.jpg).
 *
 * Run: pnpm seed:building-philosophy
 */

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
    "Missing NEXT_PUBLIC_SANITY_PROJECT_ID, NEXT_PUBLIC_SANITY_DATASET, or SANITY_API_TOKEN"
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

// Images from public/heiglight_section/ (cinema-style, lifestyle, interiors-style)
const FEATURE_IMAGES = [
  "game-room.jpg",
  "play.jpg",
  "sauna.jpg",
] as const;

// Content matching the BUILDING FEATURES reference: 3 cards with title + description
const FEATURES = [
  {
    title: "World-class Amenities",
    description:
      "With world-class private amenities and services right at your fingertips, and residents-only access to premium facilities.",
  },
  {
    title: "Luxury Lifestyle",
    description:
      "Experience life in one of the most innovative, well-connected and exciting neighborhoods — designed for those who demand more.",
  },
  {
    title: "Brilliantly Designed Interiors",
    description:
      "Every detail is thoughtfully considered, featuring high-end finishes and functional spaces that redefine modern luxury living.",
  },
] as const;

async function seedBuildingPhilosophySection() {
  console.log("Seeding Building Features section (from public images)...");

  const sectionPath = join(process.cwd(), "public", "heiglight_section");
  const imageIds: string[] = [];

  for (const filename of FEATURE_IMAGES) {
    const imagePath = join(sectionPath, filename);
    try {
      const assetId = await uploadImageToSanity(imagePath);
      imageIds.push(assetId);
      console.log(`  Uploaded ${filename} -> ${assetId}`);
    } catch (err) {
      console.warn(`  Skipped ${filename}:`, err);
      imageIds.push("");
    }
  }

  const docId = "buildingPhilosophySection";

  const data = {
    _id: docId,
    _type: "buildingPhilosophySection",
    sectionTitle: "BUILDING FEATURES",
    heading:
      "A thoughtfully designed world of functional spaces and breathtaking details",
    bodyText:
      "Functional spaces and breathtaking details designed for modern living.",
    features: FEATURES.map((f, i) => {
      const base: Record<string, unknown> = {
        _type: "object",
        _key: `feature-${i}`,
        title: f.title,
        description: f.description,
      };
      if (imageIds[i]) {
        base.icon = {
          _type: "image",
          asset: { _type: "reference", _ref: imageIds[i] },
        };
      }
      return base;
    }),
    linkText: "Explore More Features",
    linkUrl: "/how-we-build",
  };

  await client.createOrReplace(data);
  console.log(`✓ Seeded: ${docId}`);
  console.log(
    "✅ Done. Edit in Sanity: Structure → Home → Building Philosophy Section."
  );
}

seedBuildingPhilosophySection()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });
