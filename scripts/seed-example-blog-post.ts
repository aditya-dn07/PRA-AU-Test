/**
 * Seeds ONE example blog post in Sanity with full content so all internal-page
 * sections are visible: Hero, Intro, "What is [Topic]", rest of article.
 *
 * Run: npx ts-node --compiler-options '{"module":"CommonJS"}' scripts/seed-example-blog-post.ts
 *
 * Then open: http://localhost:3000/blogs/example-blog-post
 */
import { createClient } from "@sanity/client";
import { config } from "dotenv";
import * as fs from "fs";
import * as path from "path";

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

async function uploadImageToSanity(imagePath: string): Promise<string | null> {
  try {
    const normalizedPath = imagePath.startsWith("/") ? imagePath.slice(1) : imagePath;
    const publicPath = path.join(process.cwd(), "public", normalizedPath);
    if (!fs.existsSync(publicPath)) {
      console.warn(`Image not found: ${publicPath}`);
      return null;
    }
    const imageBuffer = fs.readFileSync(publicPath);
    const asset = await client.assets.upload("image", imageBuffer, {
      filename: path.basename(imagePath),
    });
    console.log(`✓ Uploaded image: ${imagePath}`);
    return asset._id;
  } catch (error) {
    console.error(`Error uploading image ${imagePath}:`, error);
    return null;
  }
}

function createImageReference(assetId: string) {
  return {
    _type: "image",
    asset: { _type: "reference", _ref: assetId },
  };
}

const SLUG = "example-blog-post";
const DOC_ID = `blog-${SLUG}`;

async function seedExampleBlogPost() {
  console.log("Seeding example blog post...\n");

  const mainImagePath = "/blogs/banner-bg.webp";
  const mainImageAssetId = await uploadImageToSanity(mainImagePath);

  const title =
    "What is a Luxury Bedroom Space? A Guide for Perth & Belmont Buyers";
  const excerpt = `A luxury bedroom space is more than a place to sleep — it's a retreat that balances comfort, quality finishes and smart layout. For Perth and Belmont buyers, it often means generous proportions, good natural light and finishes that stand the test of time without constant upkeep.

Unlike a basic bedroom that only fits a bed and a wardrobe, a well-designed bedroom can include a reading nook, better storage and a layout that suits your routine. In this article we look at what to expect from a luxury bedroom in a new build and why it matters for resale and day-to-day living.`;

  const contentBlocks = [
    {
      _type: "contentBlock",
      type: "heading",
      level: 2,
      text: "What is a Luxury Bedroom Space?",
    },
    {
      _type: "contentBlock",
      type: "paragraph",
      text: "A luxury bedroom space is more than a place to sleep — it's a retreat that balances comfort, quality finishes and smart layout. For Perth and Belmont buyers, it often means generous proportions, good natural light and finishes that stand the test of time without constant upkeep.",
    },
    {
      _type: "contentBlock",
      type: "paragraph",
      text: "Unlike a basic bedroom that only fits a bed and a wardrobe, a well-designed bedroom can include a reading nook, better storage and a layout that suits your routine. In this article we look at what to expect from a luxury bedroom in a new build and why it matters for resale and day-to-day living.",
    },
    {
      _type: "contentBlock",
      type: "heading",
      level: 2,
      text: "Why this matters for buyers",
    },
    {
      _type: "contentBlock",
      type: "paragraph",
      text: "Choosing the right property or development in Perth and Belmont comes down to clarity on pricing, timelines and what's included. Our team works with buyers every day to explain options and match them with the right project. A bedroom that feels like a retreat also adds real value when it's time to sell.",
    },
    {
      _type: "contentBlock",
      type: "heading",
      level: 2,
      text: "What to consider",
    },
    {
      _type: "contentBlock",
      type: "paragraph",
      text: "Location, floor plan, inclusions and settlement dates all play a part. We recommend visiting display homes, reviewing documentation and asking questions early — so there are no surprises down the track. Look for bedrooms with good natural light, practical storage and finishes that are easy to maintain.",
    },
  ];

  const keyBenefitsSection = {
    title: "Why It Matters",
    items: [
      {
        text: "Boasting spacious layouts, soaring ceilings, and sun-drenched interiors. Premium finishes, custom shelving, and designer furnishings elevate sophistication, crafting stylish, luxurious homes that feel open, inviting, and effortlessly refined.",
      },
      {
        heading: "Bedrooms",
        text: "Experience peace with High End Property Developers, crafting bedrooms with spacious proportions, natural light and quality finishes. A well-designed bedroom adds real value for resale and day-to-day living — a retreat that balances comfort and practicality.",
      },
    ],
  };

  const keyFeaturesSection = {
    title: "Key Features / Checklist / Examples",
    items: [
      {
        heading: "Bedroom Design",
        points: [
          "Spacious Layout",
          "Natural Light & Windows",
          "Storage Solutions",
          "Quality Finishes & Easy Maintenance",
        ],
      },
      {
        heading: "Living & Entertaining",
        description:
          "Lounge in the sun and take in the views, with added bonuses such as outdoor spaces, private cabanas, and open-plan living.",
        points: [
          "Open-Plan Layout",
          "Indoor-Outdoor Flow",
          "Premium Fixtures",
        ],
      },
    ],
  };

  const limitationsSection = {
    title: "Considerations Before You Decide",
    intro:
      "While a luxury bedroom space may sound like the best idea, it does have some pitfalls:",
    items: [
      {
        title: "Consideration 1",
        body: "Not every development includes the same level of finishes. Inspect display homes and inclusions lists carefully — what looks premium in marketing may vary on delivery. Always clarify what is standard versus optional and get it in writing.",
        icon: "warning",
      },
      {
        title: "Consideration 2",
        body: "Quality and design vary between builders and projects. Some focus on volume, others on higher-end finishes. Do your research, visit multiple display homes, and compare floor plans and inclusions so you know what you are paying for.",
        icon: "wrench",
      },
      {
        title: "Who might not need it",
        body: "If you are on a tight budget or plan to sell soon, splashing out on every upgrade may not pay off. Focus on the features that matter most to you and to future buyers in your area — often location and layout outweigh premium bedroom finishes.",
        icon: "info",
      },
    ],
  };

  const tipsSection = {
    title: "Tips to Maximize Your Design",
    items: [
      {
        title: "Tip 1",
        description:
          "Prioritise natural light and window placement when choosing a floor plan. Bedrooms and living areas that face north or capture morning sun feel larger and more inviting, and can add real value when it's time to sell.",
      },
      {
        title: "Tip 2",
        description:
          "Invest in storage solutions early — built-in robes, under-stair storage, and clever cabinetry keep spaces uncluttered and make daily living easier. Buyers notice thoughtful storage; it's one of the top features they look for.",
      },
      {
        title: "Tip 3",
        description:
          "Stick to a consistent finish palette (e.g. same tapware, door handles, and tile style) across wet areas and living spaces. Cohesive finishes look more premium and are easier to maintain than a mix of styles.",
      },
    ],
  };

  const conclusionSection = {
    title: "Conclusion",
    body:
      "Yes — a well-planned bedroom layout is worth the investment. Good design boosts comfort, functionality, and resale value. For Perth and Belmont buyers, focusing on natural light, storage, and quality finishes pays off both day to day and when it's time to sell.",
  };

  const authorBusinessBlock = {
    companyName: "PRA Developments",
    address: "Perth, Western Australia",
    email: "hello@pradevelopments.com.au",
    phone: "+61 (0) 123 456 789",
    servicesLinkUrl: "https://pradevelopments.com.au/properties",
    servicesLinkLabel: "View Our Projects",
  };

  const doc: any = {
    _id: DOC_ID,
    _type: "blog",
    title,
    slug: { _type: "slug", current: SLUG },
    publishedAt: new Date().toISOString(),
    excerpt,
    content: contentBlocks,
    keyBenefitsSection,
    keyFeaturesSection,
    limitationsSection,
    tipsSection,
    conclusionSection,
    authorBusinessBlock,
    category: "townhouses",
    seo: {
      metaTitle: title,
      metaDescription: excerpt.substring(0, 160).replace(/\n/g, " "),
      robotsIndex: "index",
      robotsFollow: "follow",
    },
  };

  if (mainImageAssetId) {
    doc.mainImage = createImageReference(mainImageAssetId);
  }

  await client.createOrReplace(doc);

  console.log(`\n✅ Example blog post created/updated.`);
  console.log(`   Slug: ${SLUG}`);
  console.log(`   URL:  http://localhost:3000/blogs/${SLUG}`);
  console.log(`\n   In Sanity: Blogs Page → Blog Posts → "${title}"`);
}

seedExampleBlogPost()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });
