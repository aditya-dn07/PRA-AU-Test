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

async function seedHowWeWorkSection() {
  const docId = "homeHowWeWorkSection";
  const data = {
    _id: docId,
    _type: "homeHowWeWorkSection",
    sectionLabel: "HOW WE WORK (PROCESS SECTION)",
    heading: "Simple 3‑Step Buying Process",
    steps: [
      {
        _key: "step1",
        title: "Step 1 — Contact Us",
        description:
          "Our team shares the available homes, pricing and timeline.",
      },
      {
        _key: "step2",
        title: "Step 2 — Review & Sign Sales Agreement",
        description: "Clear conditions, no hidden clauses.",
      },
      {
        _key: "step3",
        title: "Step 3 — Settlement & Move‑In",
        description:
          "We deliver your new home exactly as promised.",
      },
    ],
  };

  await client.createOrReplace(data);
  console.log("How We Work section seeded:", docId);
}

seedHowWeWorkSection()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });
