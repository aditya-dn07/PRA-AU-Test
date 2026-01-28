import { createClient } from "@sanity/client";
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

async function seedStandardInclusionsSection() {
  const docId = "homeStandardInclusionsSection";
  const data = {
    _id: docId,
    _type: "homeStandardInclusionsSection",
    sectionLabel: "STANDARD INCLUSIONS (VALUE SECTION)",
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
  };

  await client.createOrReplace(data);
  console.log("Standard Inclusions section seeded:", docId);
}

seedStandardInclusionsSection()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });
