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

async function seedBuyerPathwaysSection() {
  const docId = "homeBuyerPathwaysSection";
  const data = {
    _id: docId,
    _type: "homeBuyerPathwaysSection",
    sectionLabel: "Buying pathways",
    heading: "Buying Pathways for Different Buyers",
    buyerTypes: [
      {
        _key: "first-home-buyers",
        title: "First-Home Buyers",
        points: [
          "Fixed pricing with no hidden costs, so budgeting is clear from day one",
          "Practical, low-maintenance layouts designed for everyday living",
          "Turnkey inclusions meaning you can move in immediately after settlement",
          "Straightforward contracts and a guided buying process",
          "Support from trusted partners for finance and purchasing guidance",
        ],
      },
      {
        _key: "property-investors",
        title: "Property Investors",
        points: [
          "Properties designed around rental demand and tenant appeal",
          "Low-maintenance materials to reduce ongoing ownership costs",
          "Suburb selection based on growth fundamentals, not speculation",
          "Clear yield potential with realistic pricing and inclusions",
          "Guidance on comparing properties and understanding long-term performance",
        ],
      },
    ],
  };

  await client.createOrReplace(data);
  console.log("Buyer Pathways section seeded:", docId);
}

seedBuyerPathwaysSection()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });
