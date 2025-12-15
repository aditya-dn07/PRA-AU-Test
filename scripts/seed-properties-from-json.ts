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

// Helper to convert plain text to rich text block format
function textToBlocks(text: string | undefined | null) {
  if (!text) return [];

  // Split by sentences and create blocks
  const sentences = text.split(". ").filter((s) => s.trim().length > 0);

  if (sentences.length === 0) return [];

  // Create paragraph blocks
  return sentences.map((sentence, index) => {
    // Add period back if it's not the last sentence or if original text ended with period
    const sentenceText =
      index < sentences.length - 1 || text.endsWith(".")
        ? sentence.trim() + "."
        : sentence.trim();

    return {
      _type: "block",
      _key: `block-${index}`,
      style: "normal",
      markDefs: [],
      children: [
        {
          _type: "span",
          _key: `span-${index}`,
          text: sentenceText,
          marks: [],
        },
      ],
    };
  });
}

function slugifyTitle(title: string, id: number) {
  const base = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

  return `${base}-${id}`;
}

// Default townhouse features data
const DEFAULT_TOWNHOUSE_FEATURES = [
  {
    icon: "/properties/townhouse/1.svg",
    title: "Premium Location",
    description:
      "Convenient access to shops, restaurants, public transportation, and parks.",
  },
  {
    icon: "/properties/townhouse/2.svg",
    title: "High-Quality Finish",
    description: "Designed with premium quality materials and finishes.",
  },
  {
    icon: "/properties/townhouse/3.svg",
    title: "Sustainability",
    description: "Eco-friendly construction and energy efficient systems.",
  },
  {
    icon: "/properties/townhouse/4.svg",
    title: "Low Maintenance",
    description: "Designed for easy upkeep and hassle-free living.",
  },
];

// Default process steps data
const DEFAULT_PROCESS_STEPS = [
  {
    id: 1,
    title: "Initial Contact",
    description:
      "Connect with us or one of our agents to discuss your property needs and learn more about your selected property. Besides our advertised properties and those being built, we also have some exciting new projects in the pipeline. These upcoming developments are still in the planning and consent phase and are not yet public, offering you the opportunity to explore unique options early.",
    icon: "/properties/process/1.svg",
    iconType: "image",
  },
  {
    id: 2,
    title: "Sales Agreement",
    description:
      "Once you've found the ideal property, the following step is to create a sales agreement with our agent. It's wise to have your solicitor examine the agreement prior to signing any documents, ensuring you are fully aware of the terms and conditions. Afterwards, you can request the agent to add any suggested conditions or changes from your solicitor to your offer for our evaluation.",
    icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="0.5" stroke="currentColor" class="size-16">
        <path stroke-linecap="round" stroke-linejoin="round" d="M12 7.5h1.5m-1.5 3h1.5m-7.5 3h7.5m-7.5 3h7.5m3-9h3.375c.621 0 1.125.504 1.125 1.125V18a2.25 2.25 0 0 1-2.25 2.25M16.5 7.5V18a2.25 2.25 0 0 0 2.25 2.25M16.5 7.5V4.875c0-.621-.504-1.125-1.125-1.125H4.125C3.504 3.75 3 4.254 3 4.875V18a2.25 2.25 0 0 0 2.25 2.25h13.5M6 7.5h3v3H6v-3Z" />
      </svg>`,
    iconType: "svg",
  },
  {
    id: 3,
    title: "Condition Fulfilment",
    description:
      "In the event that you choose to add conditions to your agreement, such as Finance, Insurance, or Due Diligence clauses, it's crucial that these are satisfied by the date set in the sales agreement. After fulfilling these requirements, your solicitor will inform our solicitor that the contract is unconditional. Consequently, the deposit amount stated in the sales agreement will then be due for payment.",
    icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="0.5" stroke="currentColor" class="size-16">
        <path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 0 1-1.043 3.296 3.745 3.745 0 0 1-3.296 1.043A3.745 3.745 0 0 1 12 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 0 1-3.296-1.043 3.745 3.745 0 0 1-1.043-3.296A3.745 3.745 0 0 1 3 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 0 1 1.043-3.296 3.746 3.746 0 0 1 3.296-1.043A3.746 3.746 0 0 1 12 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 0 1 3.296 1.043 3.746 3.746 0 0 1 1.043 3.296A3.745 3.745 0 0 1 21 12Z" />
      </svg>`,
    iconType: "svg",
  },
  {
    id: 4,
    title: "Final Settlement",
    description:
      "This is the day when you will settle the remaining balance for your property. After we confirm that the payment has been made, our agent will provide you with the keys, so you can officially move in and make it your own. Usually, this takes place about 10 working days after the code of compliance and/or title is issued. Additionally, you have the right to conduct a 'pre-settlement inspection' within 3 working days of the settlement to ensure everything is in order.",
    icon: "/properties/process/4.svg",
    iconType: "image",
  },
];

async function seedPropertiesFromJson() {
  try {
    console.log("Reading properties from data/properties.json...");

    const jsonPath = join(process.cwd(), "data", "properties.json");
    const jsonRaw = await readFile(jsonPath, "utf-8");
    const parsed: PropertiesJson = JSON.parse(jsonRaw);

    if (!parsed.properties || !Array.isArray(parsed.properties)) {
      throw new Error(
        "Invalid properties.json format: missing properties array"
      );
    }

    console.log(`Found ${parsed.properties.length} properties. Seeding...`);

    // Upload default townhouse feature icons
    console.log("\nUploading default townhouse feature icons...");
    const townhouseFeatureIcons = await Promise.all(
      DEFAULT_TOWNHOUSE_FEATURES.map(async (feature) => ({
        ...feature,
        iconAsset: await uploadImageToSanity(feature.icon),
      }))
    );

    // Upload default process icons (only image types)
    console.log("Uploading default process step icons...");
    const processStepsWithIcons = await Promise.all(
      DEFAULT_PROCESS_STEPS.map(async (step) => ({
        ...step,
        iconAsset:
          step.iconType === "image"
            ? await uploadImageToSanity(step.icon)
            : null,
      }))
    );

    for (const property of parsed.properties) {
      const slug = slugifyTitle(property.title, property.id);
      const docId = `property-${property.id}`;

      console.log(`\nProcessing property "${property.title}" (ID: ${docId})`);

      // Fetch existing property to preserve filled fields
      const existingProperty = await client.fetch(
        `*[_type == "property" && _id == $docId][0]`,
        { docId }
      );

      // Upload images only if needed
      const mainImage = existingProperty?.propertyDetails?.mainImage
        ? existingProperty.propertyDetails.mainImage
        : await uploadImageToSanity(property.image);

      const galleryImages =
        existingProperty?.propertyDetails?.images?.length > 0
          ? existingProperty.propertyDetails.images
          : property.images && property.images.length > 0
            ? (
                await Promise.all(
                  property.images.map((img) => uploadImageToSanity(img))
                )
              ).filter(Boolean)
            : [];

      const neighborhoodImage = existingProperty?.neighborhoodSection?.image
        ? existingProperty.neighborhoodSection.image
        : await uploadImageToSanity(property.neighborhoodimage);

      // Build update document - only include fields that need updating
      const updateDoc: any = {
        _id: docId,
        _type: "property",
      };

      // Slug - always update
      updateDoc.slug = {
        _type: "slug",
        current: slug,
      };

      // SEO Settings - only update if missing
      if (!existingProperty?.seoSettings) {
        updateDoc.seoSettings = {
          metaTitle: property.title,
          metaDescription: property.about
            ? property.about.slice(0, 157) + "..."
            : `Learn more about ${property.title} by PRA Developments.`,
          keywords: [
            property.title,
            "PRA Developments",
            "Christchurch properties",
          ],
        };
      }

      // Banner Section - only update if missing
      if (!existingProperty?.bannerSection) {
        updateDoc.bannerSection = {
          title: property.title,
          backgroundImage: mainImage,
        };
      }

      // Property Details - merge with existing
      updateDoc.propertyDetails = {
        status: existingProperty?.propertyDetails?.status ?? property.status,
        mainImage: mainImage || existingProperty?.propertyDetails?.mainImage,
        images:
          galleryImages.length > 0
            ? galleryImages
            : (existingProperty?.propertyDetails?.images ?? []),
        specs: {
          beds:
            existingProperty?.propertyDetails?.specs?.beds ??
            property.specs?.beds ??
            "",
          baths:
            existingProperty?.propertyDetails?.specs?.baths ??
            property.specs?.baths ??
            "",
          carparks:
            existingProperty?.propertyDetails?.specs?.carparks ??
            property.specs?.carparks ??
            "",
        },
        units:
          existingProperty?.propertyDetails?.units?.length > 0
            ? existingProperty.propertyDetails.units
            : (property.units?.map((unit) => ({
                name: unit.name,
                bedroom: unit.bedroom,
                bathroom: unit.bathroom,
                carpark: unit.carpark,
                floorArea: unit.floorArea,
                price: unit.price,
              })) ?? []),
      };

      // About Section - only update if missing, convert text to blocks
      // Check if aboutSection exists and has content (could be text from old schema or blocks from new)
      const hasExistingAbout =
        existingProperty?.aboutSection?.about &&
        (typeof existingProperty.aboutSection.about === "string"
          ? existingProperty.aboutSection.about.trim().length > 0
          : Array.isArray(existingProperty.aboutSection.about) &&
            existingProperty.aboutSection.about.length > 0);

      if (!hasExistingAbout && property.about) {
        const aboutBlocks = textToBlocks(property.about);
        if (aboutBlocks.length > 0) {
          updateDoc.aboutSection = {
            about: aboutBlocks,
          };
        }
      } else if (
        hasExistingAbout &&
        typeof existingProperty.aboutSection.about === "string"
      ) {
        // Convert existing text to blocks format (migration from old schema)
        const aboutBlocks = textToBlocks(existingProperty.aboutSection.about);
        if (aboutBlocks.length > 0) {
          updateDoc.aboutSection = {
            about: aboutBlocks,
          };
        }
      }

      // Neighborhood Section - merge with existing
      updateDoc.neighborhoodSection = {
        image:
          neighborhoodImage || existingProperty?.neighborhoodSection?.image,
        text:
          existingProperty?.neighborhoodSection?.text ??
          property.neighborhoodtext ??
          "",
      };

      // Distances Section - merge with existing, prefer existing if present
      updateDoc.distancesSection = {
        restaurants:
          existingProperty?.distancesSection?.restaurants?.length > 0
            ? existingProperty.distancesSection.restaurants
            : (property.Restaurants ?? []),
        shopping:
          existingProperty?.distancesSection?.shopping?.length > 0
            ? existingProperty.distancesSection.shopping
            : (property.Shopping ?? []),
        landmarks:
          existingProperty?.distancesSection?.landmarks?.length > 0
            ? existingProperty.distancesSection.landmarks
            : (property.Landmarks ?? []),
        recreationalActivities:
          existingProperty?.distancesSection?.recreationalActivities?.length > 0
            ? existingProperty.distancesSection.recreationalActivities
            : (property.RecreationalActivities ?? []),
        cityLinksAndTransportation:
          existingProperty?.distancesSection?.cityLinksAndTransportation
            ?.length > 0
            ? existingProperty.distancesSection.cityLinksAndTransportation
            : (property.CityLinksAndTransportation ?? []),
      };

      // Townhouse Features Section - only add if missing
      if (!existingProperty?.townhouseFeaturesSection) {
        const townhouseFeatures = await Promise.all(
          townhouseFeatureIcons.map(async (feature) => ({
            icon: feature.iconAsset,
            title: feature.title,
            description: feature.description,
          }))
        );

        updateDoc.townhouseFeaturesSection = {
          heading: "Townhouse Features",
          description:
            "Our townhouses are designed with a focus on comfort, quality and sustainability providing the perfect blend of modern living and convenience. Each feature is thoughtfully integrated to provide a premium lifestyle experience in an ideal location.",
          features: townhouseFeatures.filter((f) => f.icon), // Only include features with uploaded icons
        };
      }

      // Process Section - only add if missing
      if (!existingProperty?.processSection) {
        const processSteps = processStepsWithIcons.map((step) => {
          const stepObj: any = {
            id: step.id,
            title: step.title,
            description: step.description,
            iconType: step.iconType,
          };

          if (step.iconType === "image" && step.iconAsset) {
            stepObj.icon = step.iconAsset;
          } else if (step.iconType === "svg") {
            stepObj.svgCode = step.icon;
          }

          return stepObj;
        });

        updateDoc.processSection = {
          heading: "Our Streamlined Sales Process",
          steps: processSteps.filter((s) => s.icon || s.svgCode), // Only include steps with icons
        };
      }

      // Merge existing property with updateDoc to preserve all fields
      // For nested objects in updateDoc, they already contain merged data
      // For fields not in updateDoc, preserve from existingProperty
      const finalDoc = existingProperty
        ? {
            ...existingProperty,
            ...updateDoc,
            // Ensure nested objects are properly merged
            propertyDetails:
              updateDoc.propertyDetails || existingProperty.propertyDetails,
            neighborhoodSection:
              updateDoc.neighborhoodSection ||
              existingProperty.neighborhoodSection,
            distancesSection:
              updateDoc.distancesSection || existingProperty.distancesSection,
            // Preserve other sections if not being updated
            townhouseFeaturesSection:
              updateDoc.townhouseFeaturesSection ||
              existingProperty.townhouseFeaturesSection,
            processSection:
              updateDoc.processSection || existingProperty.processSection,
            aboutSection:
              updateDoc.aboutSection || existingProperty.aboutSection,
            seoSettings: updateDoc.seoSettings || existingProperty.seoSettings,
            bannerSection:
              updateDoc.bannerSection || existingProperty.bannerSection,
            _id: docId,
            _type: "property",
          }
        : updateDoc;

      // Use createOrReplace to update or create the document
      await client.createOrReplace(finalDoc);

      if (existingProperty) {
        console.log(
          `Property "${property.title}" updated successfully with slug "${slug}"`
        );
      } else {
        console.log(
          `Property "${property.title}" created successfully with slug "${slug}"`
        );
      }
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
