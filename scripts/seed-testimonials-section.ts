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

async function seedTestimonialsSection() {
  try {
    console.log("Starting Testimonials section seed...");

    const docId = "homeTestimonialsSection";

    const testimonials = [
      {
        name: "Ali",
        role: "",
        content:
          "I’ve known the directors of PRA Developments for many years now. I have to admit they are one of the most humblest, genuine and honest people I’ve come across. Clients and customers always comes first for them and this is articulated through their townhouses, with some of the most stylish and functional townhouses on the market. I would highly recommend PRA Developments to buyers. Trusted directors and absolutely amazing products!",
        rating: 5,
      },
      {
        name: "Sarah",
        role: "",
        content:
          "I've been consistently impressed by the level of service I receive. The attention to detail and the prompt responses make it an absolute pleasure to be a customer.",
        rating: 5,
      },
      {
        name: "Michael",
        role: "",
        content:
          "The team is remarkably efficient and professional. They deliver quality every time and exceed expectations. Their commitment to customer satisfaction is truly commendable.",
        rating: 5,
      },
      {
        name: "John",
        role: "",
        content:
          "I've been using their services for over a year now and it has been a game-changer. The convenience and reliability they offer are unmatched. Truly a top-notch service that I couldn't be happier with.",
        rating: 5,
      },
      {
        name: "Marc Hannington",
        role: "",
        content:
          "I have dealt with PRA Developments having sold a few of their recent projects. One of the biggest pro’s about their builds is they usually don’t go up for sale until the building consent is issued and the slab is in the ground. This means you get the keys for your new home faster. PRA Developments deliver a competitive product to the market place focused on design, spec, affordability and location.",
        rating: 5,
      },
    ];

    const data = {
      _id: docId,
      _type: "homeTestimonialsSection",
      title: "Words from our happy clients",
      testimonials: testimonials.map((t) => ({
        _type: "object",
        name: t.name,
        role: t.role,
        content: t.content,
        rating: t.rating,
      })),
    };

    console.log(`Upserting Testimonials section with document ID: ${docId}`);

    await client.createOrReplace(data);

    console.log("Testimonials section upserted successfully!");
  } catch (error) {
    console.error("Error seeding Testimonials section:", error);
    process.exit(1);
  }
}

seedTestimonialsSection()
  .then(() => {
    console.log("Testimonials section seeding completed!");
    process.exit(0);
  })
  .catch((error) => {
    console.error("Fatal error:", error);
    process.exit(1);
  });





















