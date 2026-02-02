import { createClient } from "@sanity/client";
import { readFile } from "fs/promises";
import { join } from "path";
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

async function uploadImageToSanity(relativePath: string) {
  try {
    const cleanPath = relativePath.startsWith("/")
      ? relativePath.slice(1)
      : relativePath;
    const absolutePath = join(process.cwd(), "public", cleanPath);
    const file = await readFile(absolutePath);
    const asset = await client.assets.upload("image", file, {
      filename: cleanPath.split("/").pop() || "image",
    });
    return {
      _type: "image" as const,
      asset: { _type: "reference" as const, _ref: asset._id },
    };
  } catch (error) {
    console.error(`Failed to upload image "${relativePath}":`, error);
    return null;
  }
}

async function seedSoldOutProperty() {
  const title = "5 Holmes Hanover Lane – Halswell";
  const slug = "5-holmes-hanover-lane-halswell";
  const docId = "property-5-holmes-hanover-halswell";

  console.log(`Seeding sold-out property: ${title}`);

  // Upload main image
  const mainImage =
    (await uploadImageToSanity(
      "/properties/listings/5-Holmes-Hanover-Lane-Halswell/1.webp"
    )) ||
    (await uploadImageToSanity(
      "/portfolio/listings/5-Holmes-Hanover-Lane-Halswell.webp"
    ));

  if (!mainImage) {
    throw new Error("Could not upload main image for property");
  }

  const propertyDoc = {
    _id: docId,
    _type: "property",
    slug: { _type: "slug", current: slug },
    seoSettings: {
      metaTitle: `${title} | Sold | PRA Developments`,
      metaDescription: `5 Holmes Hanover Lane, Halswell – A sold property by PRA Developments. 4 bedroom, 1.5 bathroom, 153m² floor area.`,
      keywords: [title, "PRA Developments", "sold", "Halswell"],
    },
    bannerSection: {
      title,
      backgroundImage: mainImage,
    },
    propertyDetails: {
      status: "sold-out",
      mainImage,
      images: [],
      specs: {
        beds: "4",
        baths: "1.5",
        carparks: "1",
      },
      units: [
        {
          _key: "unit-1",
          name: "4 Bed, 1.5 Bath, 1 Carpark",
          bedroom: 4,
          bathroom: 1.5,
          carpark: 1,
          floorArea: 153,
          price: 0,
        },
      ],
    },
    aboutSection: {
      about: [
        {
          _type: "block",
          _key: "block-1",
          style: "normal",
          markDefs: [],
          children: [
            {
              _type: "span",
              _key: "span-1",
              text: "5 Holmes Hanover Lane, Halswell - A quality 4-bedroom home with 153m² floor area and 206m² lot size. Sold by PRA Developments.",
              marks: [],
            },
          ],
        },
      ],
    },
    neighborhoodSection: {
      image: null,
      text: "",
    },
    distancesSection: {
      restaurants: [],
      shopping: [],
      landmarks: [],
      recreationalActivities: [],
      cityLinksAndTransportation: [],
    },
  };

  await client.createOrReplace(propertyDoc);
  console.log(`✓ Sold-out property "${title}" seeded successfully.`);
  console.log(`  Slug: /properties/${slug}`);
  console.log(`  Status: sold-out`);
}

seedSoldOutProperty()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });
