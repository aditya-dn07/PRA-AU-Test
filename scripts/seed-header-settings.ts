import { createClient } from "@sanity/client";
import { readFile } from "fs/promises";
import { join, basename } from "path";
import { config } from "dotenv";

// Load environment variables from .env file
console.log("=== Loading Environment Variables ===");
const envResult = config();
if (envResult.error) {
  console.warn("⚠ Warning loading .env:", envResult.error.message);
} else {
  console.log("✓ .env file loaded");
}

// Validate required environment variables
const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET;
const apiToken = process.env.SANITY_API_TOKEN;

console.log("Environment variables:");
console.log(
  "  NEXT_PUBLIC_SANITY_PROJECT_ID:",
  projectId ? "✓ Set" : "✗ Missing"
);
console.log(
  "  NEXT_PUBLIC_SANITY_DATASET:",
  dataset ? `✓ Set (${dataset})` : "✗ Missing"
);
console.log("  SANITY_API_TOKEN:", apiToken ? "✓ Set" : "✗ Missing");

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
  projectId: projectId,
  dataset: dataset,
  apiVersion: "2024-01-01",
  useCdn: false,
  token: apiToken,
});

async function uploadImageToSanity(imagePath: string): Promise<string> {
  try {
    const imageBuffer = await readFile(imagePath);
    const filename = basename(imagePath);
    const asset = await client.assets.upload("image", imageBuffer, {
      filename: filename,
    });
    return asset._id;
  } catch (error) {
    console.error(`Error uploading image ${imagePath}:`, error);
    throw error;
  }
}

async function seedHeaderSettings() {
  try {
    console.log("=== Starting Header Settings seed ===");
    console.log("Current working directory:", process.cwd());
    console.log(
      "Project ID:",
      projectId ? `${projectId.substring(0, 8)}...` : "MISSING"
    );
    console.log("Dataset:", dataset || "MISSING");
    console.log("API Token present:", !!apiToken);

    // Upload logo image
    const logoPath = join(process.cwd(), "public", "main-logo-black.png");
    console.log("\n=== Uploading Logo Image ===");
    console.log("Logo path:", logoPath);

    const logoAssetId = await uploadImageToSanity(logoPath);
    console.log(`✓ Logo uploaded successfully with ID: ${logoAssetId}`);

    // Create navigation links structure
    console.log("\n=== Creating Navigation Links Structure ===");
    const navigationLinks = [
      {
        label: "HOME",
        url: "/",
        hasDropdown: false,
      },
      {
        label: "ABOUT US",
        url: "",
        hasDropdown: true,
        dropdownItems: [
          {
            label: "Our Story",
            url: "/about",
            isExternal: false,
            hasSubDropdown: false,
          },
          {
            label: "Meet the Team",
            url: "/meet-the-team",
            isExternal: false,
            hasSubDropdown: false,
          },
          {
            label: "Media",
            url: "/media",
            isExternal: false,
            hasSubDropdown: false,
          },
        ],
      },
      {
        label: "PROPERTIES",
        url: "/properties",
        hasDropdown: false,
      },
      {
        label: "PORTFOLIO",
        url: "/portfolio",
        hasDropdown: false,
      },
      {
        label: "WORK WITH US",
        url: "/work-with-us",
        hasDropdown: false,
      },
      {
        label: "RESOURCES",
        url: "/resources",
        hasDropdown: true,
        dropdownItems: [
          {
            label: "How We Build",
            url: "/how-we-build",
            isExternal: false,
            hasSubDropdown: false,
          },
          {
            label: "Sell Your Land",
            url: "/sell-your-land",
            isExternal: false,
            hasSubDropdown: false,
          },
          {
            label: "Blogs",
            url: "/blogs",
            isExternal: false,
            hasSubDropdown: false,
          },
          {
            label: "3D Walkthrough",
            url: "/resources",
            isExternal: false,
            hasSubDropdown: true,
            subDropdownItems: [
              {
                label: "2 Bed Unit",
                url: "https://my.matterport.com/show/?m=yVPBMRAT1pq",
                isExternal: true,
              },
              {
                label: "3 Bed Unit",
                url: "https://my.matterport.com/show/?m=anh1aChEsKx",
                isExternal: true,
              },
            ],
          },
        ],
      },
    ];
    console.log(`✓ Created ${navigationLinks.length} navigation links`);

    // Create or replace the singleton header settings document
    const headerDocId = "headerSettings";
    console.log("\n=== Creating Header Settings Document ===");
    console.log("Document ID:", headerDocId);
    const headerData = {
      _id: headerDocId,
      _type: "headerSettings",
      logo: {
        _type: "image",
        asset: {
          _type: "reference",
          _ref: logoAssetId,
        },
      },
      logoAlt: "PRA Developments Logo",
      navigationLinks,
      callUsButton: {
        enabled: true,
        label: "CALL US",
        phoneNumber: "+64272696357",
      },
    };

    console.log("\n=== Upserting to Sanity ===");
    console.log(
      "Header data preview (navigation links count):",
      navigationLinks.length
    );

    try {
      await client.createOrReplace(headerData);
      console.log("✓ Header settings upserted successfully!");
    } catch (createError: any) {
      console.error("\n✗ Error during createOrReplace:");
      console.error("Error message:", createError.message);
      if (createError.response) {
        console.error("Status:", createError.response.statusCode);
        console.error(
          "Response body:",
          JSON.stringify(createError.response.body, null, 2)
        );
      }
      throw createError;
    }

    // Debug: fetch and log the stored document to verify fields
    console.log("\n=== Verifying Stored Document ===");
    const stored = await client.fetch(`*[_id == $id][0]`, { id: headerDocId });
    console.log(
      "Stored Header Settings document:",
      JSON.stringify(stored, null, 2)
    );
  } catch (error: any) {
    console.error("Error seeding header settings:", error);
    if (error.message) {
      console.error("Error message:", error.message);
    }
    if (error.response) {
      console.error("Error response:", JSON.stringify(error.response, null, 2));
    }
    process.exit(1);
  }
}

// Run the seed function
seedHeaderSettings()
  .then(() => {
    console.log("Header settings seeding completed!");
    process.exit(0);
  })
  .catch((error) => {
    console.error("Fatal error:", error);
    process.exit(1);
  });
