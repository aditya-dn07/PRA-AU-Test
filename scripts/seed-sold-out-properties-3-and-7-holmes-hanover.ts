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

type PropertyInput = {
  title: string;
  slug: string;
  docId: string;
  imagePath: string;
  fallbackImagePath: string;
  beds: string;
  baths: string;
  carparks: string;
  floorArea: number;
  aboutText: string;
};

async function seedSoldOutProperty(input: PropertyInput) {
  const mainImage =
    (await uploadImageToSanity(input.imagePath)) ||
    (await uploadImageToSanity(input.fallbackImagePath));

  if (!mainImage) {
    throw new Error(`Could not upload main image for ${input.title}`);
  }

  const propertyDoc = {
    _id: input.docId,
    _type: "property",
    slug: { _type: "slug", current: input.slug },
    seoSettings: {
      metaTitle: `${input.title} | Sold | PRA Developments`,
      metaDescription: `${input.title} – A sold property by PRA Developments. ${input.beds} bedroom, ${input.baths} bathroom, ${input.floorArea}m² floor area.`,
      keywords: [input.title, "PRA Developments", "sold", "Halswell"],
    },
    bannerSection: {
      title: input.title,
      backgroundImage: mainImage,
    },
    propertyDetails: {
      status: "sold-out",
      mainImage,
      images: [],
      specs: {
        beds: input.beds,
        baths: input.baths,
        carparks: input.carparks,
      },
      units: [
        {
          _key: "unit-1",
          name: `${input.beds} Bed, ${input.baths} Bath, ${input.carparks} Carpark`,
          bedroom: parseFloat(input.beds),
          bathroom: parseFloat(input.baths),
          carpark: parseInt(input.carparks, 10),
          floorArea: input.floorArea,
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
              text: input.aboutText,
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
  console.log(`✓ Sold-out property "${input.title}" seeded successfully.`);
  console.log(`  Slug: /properties/${input.slug}`);
}

async function seedAll() {
  const properties: PropertyInput[] = [
    {
      title: "7 Holmes Hanover Lane – Halswell",
      slug: "7-holmes-hanover-lane-halswell",
      docId: "property-7-holmes-hanover-halswell",
      imagePath: "/properties/listings/7-Holmes-Hanover-Lane-Halswell/1.webp",
      fallbackImagePath: "/portfolio/listings/7-Holmes-Hanover-Lane-Halswell.webp",
      beds: "4",
      baths: "1.5",
      carparks: "1",
      floorArea: 153,
      aboutText:
        "7 Holmes Hanover Lane, Halswell – A quality 4-bedroom home with 153m² floor area. Sold by PRA Developments.",
    },
    {
      title: "3 Holmes Hanover Lane – Halswell",
      slug: "3-holmes-hanover-lane-halswell",
      docId: "property-3-holmes-hanover-halswell",
      imagePath: "/properties/listings/3-Holmes-Hanover-Lane-Halswell/1.webp",
      fallbackImagePath: "/portfolio/listings/3-Holmes-Hanover-Lane-Halswell.webp",
      beds: "4",
      baths: "2.5",
      carparks: "1",
      floorArea: 160,
      aboutText:
        "3 Holmes Hanover Lane, Halswell – A quality 4-bedroom home with 160m² floor area. Sold by PRA Developments.",
    },
  ];

  for (const prop of properties) {
    await seedSoldOutProperty(prop);
  }

  console.log("\n✓ All sold-out properties seeded successfully.");
}

seedAll()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });
