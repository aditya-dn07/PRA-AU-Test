import { createClient } from "@sanity/client";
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

async function seedLatestBlogsSection() {
  try {
    console.log("Starting Latest Blogs section seed...");

    const docId = "homeLatestBlogsSection";

    const data = {
      _id: docId,
      _type: "homeLatestBlogsSection",
      title: "Our Latest Blogs",
      subtitle: "",
      selectedBlogIds: [1, 2, 3], // Select first 3 blogs by default
      showAllBlogs: false,
    };

    console.log(
      `Upserting Latest Blogs section with document ID: ${docId}`,
    );
    console.log(`- Title: ${data.title}`);
    console.log(`- Selected Blog IDs: ${data.selectedBlogIds.join(", ")}`);
    console.log(`- Show All Blogs: ${data.showAllBlogs}`);

    await client.createOrReplace(data);

    console.log("Latest Blogs section upserted successfully!");
  } catch (error) {
    console.error("Error seeding Latest Blogs section:", error);
    process.exit(1);
  }
}

seedLatestBlogsSection()
  .then(() => {
    console.log("Latest Blogs section seeding completed!");
    process.exit(0);
  })
  .catch((error) => {
    console.error("Fatal error:", error);
    process.exit(1);
  });

