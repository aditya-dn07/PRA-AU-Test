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
    sectionLabel: "First-home buyer and investor pathways",
    heading: "Choose the path that fits you",
    governmentSupportHeading:
      "Government Support for First Home Buyers in Perth",
    governmentSupportIntro:
      "The Western Australian Government offers various incentives to help first-time buyers enter the market:",
    governmentSupportItems: [
      {
        _key: "fhog",
        title: "First Home Owner Grant (FHOG)",
        points: [
          "$10,000 grant for new homes up to $750,000",
          "If you buy North of Perth (e.g. Broome) you can receive a grant of $10,000 for new homes up to $1,000,000",
        ],
      },
      {
        _key: "stamp",
        title: "Stamp Duty Exemptions",
        points: [
          "No stamp duty for properties under $500,000",
          "Discounted stamp duty for homes between $500,000 and $600,000",
        ],
      },
      {
        _key: "fhg",
        title: "First Home Guarantee (FHG)",
        points: [
          "Eligible buyers can purchase a home with just 5% deposit, without the need for LMI.",
        ],
      },
      {
        _key: "keystart",
        title: "Keystart Home Loans (Exclusive to WA)",
        points: [
          "Low-deposit home loans designed to help first home buyers with smaller savings.",
          "Eligible First Home Buyers need just a 5% deposit",
        ],
      },
    ],
    tiles: [
      {
        _key: "first-home",
        title: "First-home buyers",
        copy: "Transparent pricing, practical layouts, move-in ready inclusions, and a clear buying process.",
        buttonText: "First-home buyer guide",
        href: "/first-home-buyer-guide",
      },
      {
        _key: "investors",
        title: "Investors",
        copy: "Learn what to check before buying, what impacts rental demand, and how to compare suburbs fairly.",
        buttonText: "Investment guide",
        href: "/investment-guide",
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
