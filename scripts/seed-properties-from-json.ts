import { createClient } from "@sanity/client";
import { readFile } from "fs/promises";
import { join } from "path";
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

type DistanceItem = {
  name: string;
  distance_km: number;
};

type UnitItem = {
  name: string;
  bedroom: number;
  bathroom: number;
  carpark: number;
  floorArea: number;
  price: number;
};

type PropertyJsonItem = {
  id: number;
  title: string;
  image: string;
  status: "for-sale" | "sold-out";
  specs?: {
    beds?: string;
    baths?: string;
    carparks?: string;
  };
  about?: string;
  neighborhoodimage?: string;
  neighborhoodtext?: string;
  Restaurants?: DistanceItem[];
  Shopping?: DistanceItem[];
  Landmarks?: DistanceItem[];
  RecreationalActivities?: DistanceItem[];
  CityLinksAndTransportation?: DistanceItem[];
  units?: UnitItem[];
  images?: string[];
};

type PropertiesJson = {
  properties: PropertyJsonItem[];
};

async function uploadImageToSanity(relativePath: string | undefined | null) {
  if (!relativePath) return null;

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
      asset: {
        _type: "reference" as const,
        _ref: asset._id,
      },
    };
  } catch (error) {
    console.error(`Failed to upload image for path "${relativePath}":`, error);
    return null;
  }
}

function slugifyTitle(title: string, id: number) {
  const base = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

  return `${base}-${id}`;
}

async function seedPropertiesFromJson() {
  try {
    console.log("Reading properties from data/properties.json...");

    const jsonPath = join(process.cwd(), "data", "properties.json");
    const jsonRaw = await readFile(jsonPath, "utf-8");
    const parsed: PropertiesJson = JSON.parse(jsonRaw);

    if (!parsed.properties || !Array.isArray(parsed.properties)) {
      throw new Error("Invalid properties.json format: missing properties array");
    }

    console.log(`Found ${parsed.properties.length} properties. Seeding...`);

    for (const property of parsed.properties) {
      const slug = slugifyTitle(property.title, property.id);
      const docId = `property-${property.id}`;

      console.log(`\nSeeding property "${property.title}" (ID: ${docId})`);

      const mainImage = await uploadImageToSanity(property.image);

      const galleryImages =
        property.images && property.images.length > 0
          ? (
              await Promise.all(
                property.images.map((img) => uploadImageToSanity(img)),
              )
            ).filter(Boolean)
          : [];

      const neighborhoodImage = await uploadImageToSanity(
        property.neighborhoodimage,
      );

      const doc = {
        _id: docId,
        _type: "property",
        slug: {
          _type: "slug",
          current: slug,
        },
        seoSettings: {
          title: property.title,
          description: property.about
            ? property.about.slice(0, 157) + "..."
            : `Learn more about ${property.title} by PRA Developments.`,
          keywords: [
            property.title,
            "PRA Developments",
            "Christchurch properties",
          ],
        },
        bannerSection: {
          title: property.title,
          backgroundImage: mainImage,
        },
        propertyDetails: {
          status: property.status,
          mainImage,
          images: galleryImages,
          specs: {
            beds: property.specs?.beds ?? "",
            baths: property.specs?.baths ?? "",
            carparks: property.specs?.carparks ?? "",
          },
          units:
            property.units?.map((unit) => ({
              name: unit.name,
              bedroom: unit.bedroom,
              bathroom: unit.bathroom,
              carpark: unit.carpark,
              floorArea: unit.floorArea,
              price: unit.price,
            })) ?? [],
        },
        aboutSection: {
          about: property.about ?? "",
        },
        neighborhoodSection: {
          image: neighborhoodImage,
          text: property.neighborhoodtext ?? "",
        },
        distancesSection: {
          restaurants: property.Restaurants ?? [],
          shopping: property.Shopping ?? [],
          landmarks: property.Landmarks ?? [],
          recreationalActivities: property.RecreationalActivities ?? [],
          cityLinksAndTransportation: property.CityLinksAndTransportation ?? [],
        },
      };

      await client.createOrReplace(doc);

      console.log(
        `Property "${property.title}" seeded successfully with slug "${slug}"`,
      );
    }

    console.log("\nAll properties seeded successfully!");
  } catch (error) {
    console.error("Error seeding properties from JSON:", error);
    process.exit(1);
  }
}

seedPropertiesFromJson()
  .then(() => {
    console.log("Properties seeding from JSON completed.");
    process.exit(0);
  })
  .catch((error) => {
    console.error("Fatal error while seeding properties from JSON:", error);
    process.exit(1);
  });











