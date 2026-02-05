/**
 * Seeds ONE blog post: "From Blueprint to Reality"
 * Slug: from-blueprint-to-reality
 *
 * Run: pnpm exec tsx scripts/seed-from-blueprint-to-reality-blog.ts
 * Or:  pnpm run seed:from-blueprint-to-reality-blog
 *
 * If the document already exists (by slug), the script skips creation.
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

const SLUG = "from-blueprint-to-reality";
const DOC_ID = `blog-${SLUG}`;

async function uploadImageToSanity(imagePath: string): Promise<string | null> {
  try {
    const normalizedPath = imagePath.startsWith("/")
      ? imagePath.slice(1)
      : imagePath;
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

async function blogExistsBySlug(slug: string): Promise<boolean> {
  const existing = await client.fetch<{ _id: string }[]>(
    `*[_type == "blog" && slug.current == $slug]{ _id }`,
    { slug }
  );
  return Array.isArray(existing) && existing.length > 0;
}

async function seedFromBlueprintToRealityBlog() {
  console.log("Seeding blog: From Blueprint to Reality\n");

  const exists = await blogExistsBySlug(SLUG);
  if (exists) {
    console.log(
      `Blog with slug "${SLUG}" already exists. Updating with createOrReplace...`
    );
  }

  const mainImagePath = "/blogs/blog2.png";
  const mainImageAssetId = await uploadImageToSanity(mainImagePath);

  const title = "From Blueprint to Reality";
  // Intro (below hero): page uses excerpt for the intro section; schema max 300 chars
  const excerpt =
    "From Blueprint to Reality: How New Property Developments in Perth Are Shaping the City's Future. Perth has long been recognised for its scenic beauty, vibrant culture, and steady growth. In recent years, the city has seen a surge in Developments in Perth, which are reshaping its urban landscape. These developments are not just enhancing the skyline but are also transforming infrastructure, boosting the economy, and creating diverse housing options for residents. From modern townhouses to sustainable living spaces, Perth's current developments are paving the way for a bright and prosperous future.".slice(
      0,
      300
    );

  // Content: all blocks rendered in order. Page order: Intro → Content → Key Benefits → Key Features → Limitations → Tips → Conclusion → Author
  const contentBlocks: Record<string, unknown>[] = [
    {
      _type: "contentBlock",
      type: "heading",
      level: 2,
      text: "A Boost to Infrastructure",
    },
    {
      _type: "contentBlock",
      type: "paragraph",
      text: "Perth Developments significantly impact the city's infrastructure. New projects necessitate upgrades in roads, public transport, and utilities. As new townhouses and residential neighbourhoods emerge, local governments prioritise infrastructure improvements to accommodate the growing population. This includes widening roads, adding bus routes, and creating bike lanes for smoother commutes.",
    },
    {
      _type: "contentBlock",
      type: "paragraph",
      text: "Many New Townhouses for Sale in Perth are strategically located near public transport, making them appealing to buyers. Additionally, the city focuses on developing green spaces and parks, ensuring Perth maintains its natural beauty. These enhancements benefit new residents and improve overall living conditions, fostering a more accessible and eco-friendly environment.",
    },
    {
      _type: "contentBlock",
      type: "heading",
      level: 2,
      text: "Economic Growth and Job Creation",
    },
    {
      _type: "contentBlock",
      type: "paragraph",
      text: "The surge in Properties in Perth has significantly boosted the city's economy. New residential and commercial constructions generate thousands of jobs, including roles for builders, architects, electricians, and interior designers. As these developments progress, they attract new businesses catering to residents' needs, further enhancing employment opportunities.",
    },
    {
      _type: "contentBlock",
      type: "paragraph",
      text: "For instance, those who Buy New Properties in Perth often seek nearby amenities like cafes and supermarkets, which stimulates local commerce. Additionally, current developments are drawing both local and international investors, driving property prices up and benefiting local businesses and the wider Perth community.",
    },
    {
      _type: "contentBlock",
      type: "heading",
      level: 2,
      text: "Shaping the Urban Landscape",
    },
    {
      _type: "contentBlock",
      type: "paragraph",
      text: "The architectural styles of New Properties for Sale in Perth are crucial in shaping the city's contemporary aesthetic. With designs ranging from sleek, minimalist looks to eco-friendly structures, these developments bring a modern flair to urban living. Particularly, Townhouses in Perth emphasise functionality and sustainability, incorporating green technologies like solar panels and water recycling systems. These sustainable features not only enhance practicality but also attract buyers who seek homes that reflect their values. By fostering environmentally responsible living, these developments are creating neighbourhoods that blend urban convenience with ecological awareness, significantly influencing Perth's future.",
    },
    {
      _type: "contentBlock",
      type: "heading",
      level: 2,
      text: "Expanding Housing Options",
    },
    {
      _type: "contentBlock",
      type: "paragraph",
      text: "One of the most exciting aspects of Developments in Perth is the variety of housing options now available. Whether you're looking to Buy New Townhouses in Perth or invest in an apartment or townhouse, there are options to suit every lifestyle. New townhouses for sale in Perth are particularly appealing for young families and professionals who want the convenience of urban living without sacrificing space or privacy. Perth offers a diverse range of new properties for sale, including luxury apartments and affordable housing. This inclusivity allows everyone, from first-time buyers to seasoned investors, to find their perfect home in this vibrant city.",
    },
    {
      _type: "contentBlock",
      type: "heading",
      level: 2,
      text: "A Bright Future for Perth",
    },
    {
      _type: "contentBlock",
      type: "paragraph",
      text: "As Properties in Perth evolve, the city is set for a bright future. Improved infrastructure, economic growth, and modern architectural styles make Perth a prime destination for residents and investors alike. Whether you're looking to buy new properties or admire the city's transformation, current Developments in Perth are creating more than just homes—they're shaping a vibrant future. With new residential projects, including New Townhouses for Sale in Perth, the city is becoming a modern, thriving metropolis that will influence how we live for generations.",
    },
  ];

  const keyBenefitsSection = {
    title: "Why It Matters",
    items: [
      {
        heading: "Infrastructure",
        text: "New developments drive upgrades in roads, public transport, and utilities. Wider roads, new bus routes, bike lanes, and green spaces improve living conditions and make Perth more accessible and eco-friendly.",
      },
      {
        heading: "Economy & jobs",
        text: "Residential and commercial construction creates thousands of jobs for builders, architects, electricians, and designers. New businesses follow, catering to residents and boosting local commerce.",
      },
      {
        heading: "Urban landscape",
        text: "Modern designs — from sleek minimalist to eco-friendly — bring a contemporary aesthetic. Townhouses in Perth emphasise functionality and sustainability with solar panels and water recycling.",
      },
    ],
  };

  const keyFeaturesSection = {
    title: "Key Features",
    items: [
      {
        heading: "Transport & location",
        points: [
          "New townhouses near public transport",
          "Widened roads and new bus routes",
          "Bike lanes and walkable neighbourhoods",
        ],
        description: "Strategic locations make Perth developments appealing to buyers and renters.",
      },
      {
        heading: "Sustainability",
        points: [
          "Solar panels and green tech",
          "Water recycling systems",
          "Parks and green spaces",
        ],
      },
    ],
  };

  const limitationsSection = {
    title: "Considerations Before You Decide",
    intro:
      "New developments offer plenty of upside — but it pays to be aware of a few realities:",
    items: [
      {
        title: "Construction and settlement timing",
        body: "Off-the-plan and new builds can face delays. Check contract terms for sunset clauses and build timelines so you know what you're signing up for.",
        icon: "warning",
      },
      {
        title: "Market fluctuations",
        body: "Property values can move with interest rates and supply. Buy with a medium- to long-term view and ensure repayments fit your budget.",
        icon: "info",
      },
      {
        title: "Due diligence on developer and area",
        body: "Research the developer's track record and the area's infrastructure plans. Visit the site and neighbouring suburbs to get a feel for the location.",
        icon: "wrench",
      },
    ],
  };

  const tipsSection = {
    title: "How to Get the Most Value",
    items: [
      {
        title: "Research the area",
        description:
          "Check infrastructure plans, schools, transport, and amenities. Areas with planned upgrades often see strong long-term growth.",
      },
      {
        title: "Compare developments",
        description:
          "Look at finishes, inclusions, and layout across several projects. Quality and value vary — compare like for like before you decide.",
      },
      {
        title: "Work with local experts",
        description:
          "Agents and builders who know Perth and Belmont can help you find the right development and avoid common pitfalls.",
      },
    ],
  };

  const conclusionSection = {
    title: "Conclusion: A Bright Future for Perth",
    body: "As Properties in Perth evolve, the city is set for a bright future. Improved infrastructure, economic growth, and modern architectural styles make Perth a prime destination for residents and investors alike. Whether you're looking to buy new properties or admire the city's transformation, current Developments in Perth are creating more than just homes — they're shaping a vibrant future. With new residential projects, including New Townhouses for Sale in Perth, the city is becoming a modern, thriving metropolis that will influence how we live for generations.",
  };

  const authorBusinessBlock = {
    companyName: "PRA Developments",
    address: "Perth, Western Australia",
    email: "hello@pradevelopments.com.au",
    phone: "+61 (0) 123 456 789",
    servicesLinkUrl: "https://pradevelopments.com.au/properties",
    servicesLinkLabel: "View Our Properties",
  };

  const blogDocument: Record<string, unknown> = {
    _id: DOC_ID,
    _type: "blog",
    title,
    slug: {
      _type: "slug",
      current: SLUG,
    },
    publishedAt: new Date().toISOString(),
    excerpt,
    category: "belmont-perth-locations",
    featured: false,
    content: contentBlocks,
    keyBenefitsSection,
    keyFeaturesSection,
    limitationsSection,
    tipsSection,
    conclusionSection,
    authorBusinessBlock,
    seo: {
      metaTitle: `${title} | PRA Developments`,
      metaDescription: excerpt.substring(0, 160),
      robotsIndex: "index",
      robotsFollow: "follow",
    },
  };

  if (mainImageAssetId) {
    blogDocument.mainImage = createImageReference(mainImageAssetId);
  }

  await client.createOrReplace(blogDocument);

  console.log(`\n✓ Blog created successfully!`);
  console.log(`  Slug: ${SLUG}`);
  console.log(`  URL: https://pradevelopments.com.au/blogs/${SLUG}`);
}

seedFromBlueprintToRealityBlog().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
