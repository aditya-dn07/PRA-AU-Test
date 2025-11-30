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

async function seedFooterSettings() {
  try {
    console.log("=== Starting Footer Settings seed ===");
    console.log("Current working directory:", process.cwd());
    console.log("Project ID:", projectId ? `${projectId.substring(0, 8)}...` : "MISSING");
    console.log("Dataset:", dataset || "MISSING");
    console.log("API Token present:", !!apiToken);

    // Create address section
    console.log("\n=== Creating Address Section ===");
    const addressSection = {
      heading: "Address",
      location: "Christchurch, New Zealand",
      contacts: [
        {
          phoneNumber: "+64272696357",
          email: "paiman@pradevelopments.co.nz",
        },
        {
          phoneNumber: "+64272470511",
          email: "arman@pradevelopments.co.nz",
        },
      ],
      socialMediaLinks: [
        {
          platform: "facebook",
          url: "https://www.facebook.com/pradevelopments?mibextid=9R9pXO",
        },
        {
          platform: "instagram",
          url: "https://www.instagram.com/pra_developments/",
        },
        {
          platform: "linkedin",
          url: "https://www.linkedin.com/company/pra-developments/",
        },
        {
          platform: "youtube",
          url: "https://www.youtube.com/@PRADevelopments",
        },
      ],
    };
    console.log(`✓ Address section created with ${addressSection.contacts.length} contacts and ${addressSection.socialMediaLinks.length} social links`);

    // Create link columns
    console.log("\n=== Creating Link Columns ===");
    const linkColumns = [
      {
        heading: "Quick Links",
        topMargin: false,
        links: [
          {
            label: "About Us",
            url: "/about",
            isExternal: false,
          },
          {
            label: "How We Build",
            url: "/how-we-build",
            isExternal: false,
          },
          {
            label: "Sell Your Land",
            url: "/sell-your-land",
            isExternal: false,
          },
          {
            label: "Work With Us",
            url: "/work-with-us",
            isExternal: false,
          },
          {
            label: "Resources",
            url: "/resources",
            isExternal: false,
          },
          {
            label: "Contact Us",
            url: "/contact-us",
            isExternal: false,
          },
        ],
      },
      {
        heading: "",
        topMargin: true,
        links: [
          {
            label: "Off the Plan",
            url: "/off-the-plan-properties-in-christchurch",
            isExternal: false,
          },
          {
            label: "Townhouses",
            url: "/townhouses-in-christchurch",
            isExternal: false,
          },
          {
            label: "Properties",
            url: "/properties",
            isExternal: false,
          },
          {
            label: "New Build Homes",
            url: "/new-build-homes-in-christchurch",
            isExternal: false,
          },
          {
            label: "2-Bedroom Houses in Christchurch",
            url: "/2-bedroom-houses-in-christchurch",
            isExternal: false,
          },
        ],
      },
      {
        heading: "",
        topMargin: true,
        links: [
          {
            label: "Investment Properties",
            url: "/investment-properties-in-christchurch",
            isExternal: false,
          },
          {
            label: "Terraced Houses",
            url: "#",
            isExternal: false,
          },
          {
            label: "New Developments",
            url: "/new-developments-in-christchurch",
            isExternal: false,
          },
          {
            label: "Properties In Christchurch",
            url: "/properties-in-christchurch",
            isExternal: false,
          },
        ],
      },
    ];
    console.log(`✓ Created ${linkColumns.length} link columns`);

    // Create large logo
    console.log("\n=== Creating Large Logo ===");
    const largeLogo = {
      enabled: true,
      text: "pra",
    };
    console.log("✓ Large logo configured");

    // Create bottom section
    console.log("\n=== Creating Bottom Section ===");
    const bottomSection = {
      copyright: {
        companyName: "PRA Developments",
        designerCredit: "Design by Digital Neighbour",
      },
      backToTop: {
        enabled: true,
        label: "BACK TO TOP",
      },
      legalLinks: [
        {
          label: "ACCESSIBILITY",
          url: "/accessibility",
        },
        {
          label: "LEGAL",
          url: "/legal",
        },
        {
          label: "PRIVACY POLICY",
          url: "/privacy-policy",
        },
      ],
    };
    console.log("✓ Bottom section created");

    // Create or replace the singleton footer settings document
    const footerDocId = "footerSettings";
    console.log("\n=== Creating Footer Settings Document ===");
    console.log("Document ID:", footerDocId);
    
    const footerData = {
      _id: footerDocId,
      _type: "footerSettings",
      addressSection,
      linkColumns,
      largeLogo,
      bottomSection,
    };

    console.log("\n=== Upserting to Sanity ===");
    console.log("Footer data preview:");
    console.log(`  - Address section: ${addressSection.contacts.length} contacts`);
    console.log(`  - Link columns: ${linkColumns.length} columns`);
    console.log(`  - Large logo: ${largeLogo.enabled ? "enabled" : "disabled"}`);
    console.log(`  - Legal links: ${bottomSection.legalLinks.length} links`);

    try {
      await client.createOrReplace(footerData);
      console.log("✓ Footer settings upserted successfully!");
    } catch (createError: any) {
      console.error("\n✗ Error during createOrReplace:");
      console.error("Error message:", createError.message);
      if (createError.response) {
        console.error("Status:", createError.response.statusCode);
        console.error("Response body:", JSON.stringify(createError.response.body, null, 2));
      }
      throw createError;
    }

    // Debug: fetch and log the stored document to verify fields
    console.log("\n=== Verifying Stored Document ===");
    const stored = await client.fetch(`*[_id == $id][0]`, { id: footerDocId });
    console.log(
      "Stored Footer Settings document:",
      JSON.stringify(stored, null, 2)
    );
  } catch (error: any) {
    console.error("\n✗ Error seeding footer settings:", error);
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
seedFooterSettings()
  .then(() => {
    console.log("\n=== Footer settings seeding completed! ===");
    process.exit(0);
  })
  .catch((error) => {
    console.error("Fatal error:", error);
    process.exit(1);
  });

