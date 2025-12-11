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

    const headerDocId = "headerSettings";
    
    // Fetch existing document to preserve data
    console.log("\n=== Fetching Existing Header Settings ===");
    let existingDoc = null;
    try {
      existingDoc = await client.fetch(`*[_id == $id][0]`, { id: headerDocId });
      if (existingDoc) {
        console.log("✓ Found existing header settings document");
      } else {
        console.log("⚠ No existing document found, will create new one");
      }
    } catch (fetchError) {
      console.log("⚠ Error fetching existing document (will create new):", fetchError);
    }

    // Upload logo image (only if not exists or if we're creating new)
    let logoAssetId: string | undefined;
    if (!existingDoc?.logo?.asset?._ref) {
      const logoPath = join(process.cwd(), "public", "main-logo-black.png");
      console.log("\n=== Uploading Logo Image ===");
      console.log("Logo path:", logoPath);
      logoAssetId = await uploadImageToSanity(logoPath);
      console.log(`✓ Logo uploaded successfully with ID: ${logoAssetId}`);
    } else {
      logoAssetId = existingDoc.logo.asset._ref;
      console.log("\n=== Using Existing Logo ===");
      console.log(`✓ Logo already exists with ID: ${logoAssetId}`);
    }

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

    // Upload sidebar logo image
    console.log("\n=== Uploading Sidebar Logo Image ===");
    const sidebarLogoPath = join(process.cwd(), "public", "main-logo-white.png");
    console.log("Sidebar logo path:", sidebarLogoPath);
    let sidebarLogoAssetId: string | undefined;
    try {
      sidebarLogoAssetId = await uploadImageToSanity(sidebarLogoPath);
      console.log(`✓ Sidebar logo uploaded successfully with ID: ${sidebarLogoAssetId}`);
    } catch (error) {
      console.warn("⚠ Could not upload sidebar logo (may not exist), continuing without it");
    }

    // Upload sidebar hover images
    console.log("\n=== Uploading Sidebar Hover Images ===");
    const hoverImageMap: { [key: string]: string } = {};
    const hoverImageFiles = [
      { label: "HOME", filename: "home.webp" },
      { label: "ABOUT", filename: "about.webp" },
      { label: "PROPERTIES", filename: "properties.webp" },
      { label: "PORTFOLIO", filename: "portfolio.webp" },
      { label: "RESOURCES", filename: "resources.webp" },
      { label: "AUSTRALIA", filename: "australia.webp" },
    ];

    for (const { label, filename } of hoverImageFiles) {
      const imagePath = join(process.cwd(), "public", "sidebar", filename);
      try {
        const assetId = await uploadImageToSanity(imagePath);
        hoverImageMap[label] = assetId;
        console.log(`✓ Uploaded ${filename} for ${label} (ID: ${assetId})`);
      } catch (error) {
        console.warn(`⚠ Could not upload ${filename} for ${label}, continuing without it`);
      }
    }

    // Create sidebar structure based on Sidebar.tsx defaultSettings
    console.log("\n=== Creating Sidebar Structure ===");
    const sidebarNavigationLinks = [
      {
        label: "HOME",
        url: "/",
        isExternal: false,
        hoverImage: hoverImageMap["HOME"] ? {
          _type: "image",
          asset: {
            _type: "reference",
            _ref: hoverImageMap["HOME"],
          },
        } : undefined,
      },
      {
        label: "ABOUT",
        url: "/about",
        isExternal: false,
        hoverImage: hoverImageMap["ABOUT"] ? {
          _type: "image",
          asset: {
            _type: "reference",
            _ref: hoverImageMap["ABOUT"],
          },
        } : undefined,
      },
      {
        label: "PROPERTIES",
        url: "/properties",
        isExternal: false,
        hoverImage: hoverImageMap["PROPERTIES"] ? {
          _type: "image",
          asset: {
            _type: "reference",
            _ref: hoverImageMap["PROPERTIES"],
          },
        } : undefined,
      },
      {
        label: "PORTFOLIO",
        url: "/portfolio",
        isExternal: false,
        hoverImage: hoverImageMap["PORTFOLIO"] ? {
          _type: "image",
          asset: {
            _type: "reference",
            _ref: hoverImageMap["PORTFOLIO"],
          },
        } : undefined,
      },
      {
        label: "RESOURCES",
        url: "/resources",
        isExternal: false,
        hoverImage: hoverImageMap["RESOURCES"] ? {
          _type: "image",
          asset: {
            _type: "reference",
            _ref: hoverImageMap["RESOURCES"],
          },
        } : undefined,
      },
      {
        label: "AUSTRALIA",
        url: "https://pradevelopments.com.au/",
        isExternal: true,
        hoverImage: hoverImageMap["AUSTRALIA"] ? {
          _type: "image",
          asset: {
            _type: "reference",
            _ref: hoverImageMap["AUSTRALIA"],
          },
        } : undefined,
      },
    ].map((link) => {
      // Remove hoverImage if it's undefined to keep the data clean
      const { hoverImage, ...rest } = link;
      return hoverImage ? { ...rest, hoverImage } : rest;
    });
    console.log(`✓ Created ${sidebarNavigationLinks.length} sidebar navigation links with hover images`);

    const sidebarData: any = {
      logoAlt: "PRA Developments Logo",
      navigationLinks: sidebarNavigationLinks,
      contactLink: {
        label: "Contact Us",
        url: "/contact",
        isExternal: false,
      },
    };

    // Only add logo if we have an asset ID
    if (sidebarLogoAssetId) {
      sidebarData.logo = {
        _type: "image",
        asset: {
          _type: "reference",
          _ref: sidebarLogoAssetId,
        },
      };
    }

    // Merge existing data with new sidebar data
    console.log("\n=== Merging Header Settings Data ===");
    const headerData = {
      _id: headerDocId,
      _type: "headerSettings",
      // Preserve existing fields or use defaults
      logo: existingDoc?.logo || (logoAssetId ? {
        _type: "image",
        asset: {
          _type: "reference",
          _ref: logoAssetId,
        },
      } : undefined),
      logoAlt: existingDoc?.logoAlt || "PRA Developments Logo",
      navigationLinks: existingDoc?.navigationLinks || navigationLinks,
      callUsButton: existingDoc?.callUsButton || {
        enabled: true,
        label: "CALL US",
        phoneNumber: "+64272696357",
      },
      // Add sidebar data (will update if exists, add if doesn't)
      sidebar: sidebarData,
    };

    console.log("\n=== Upserting to Sanity ===");
    console.log(
      "Header data preview:",
      {
        navigationLinksCount: headerData.navigationLinks?.length || 0,
        sidebarLinksCount: headerData.sidebar?.navigationLinks?.length || 0,
        hasSidebar: !!headerData.sidebar,
      }
    );

    try {
      await client.createOrReplace(headerData);
      console.log("✓ Header settings upserted successfully with sidebar data!");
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
