/**
 * Seeds ONE blog post: "The Evolving Landscape of Perth Homes"
 * Slug: the-evolving-landscape-of-perth-homes
 *
 * Run: pnpm exec tsx scripts/seed-evolving-landscape-perth-homes-blog.ts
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

const SLUG = "the-evolving-landscape-of-perth-homes";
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

async function seedEvolvingLandscapeBlog() {
  console.log("Seeding blog: The Evolving Landscape of Perth Homes\n");

  const exists = await blogExistsBySlug(SLUG);
  if (exists) {
    console.log(
      `Blog with slug "${SLUG}" already exists. Updating with createOrReplace...`
    );
  }

  const mainImagePath = "/blogs/blog1.png";
  const midContentImagePath = "/blogs/banner-bg.webp";

  const mainImageAssetId = await uploadImageToSanity(mainImagePath);
  const midImageAssetId = await uploadImageToSanity(midContentImagePath);

  const title = "The Evolving Landscape of Perth Homes";
  // Intro (below hero): page uses excerpt split by \n\n for the intro section
  const excerpt =
    "Perth, with its stunning beaches and vibrant culture, continues to evolve as one of Australia's most desirable places to live. As the real estate market adapts to changing lifestyles, potential homeowners are faced with an important decision: choosing between 2, 3, or 4-bedroom properties. Each option comes with its unique benefits and caters to various lifestyle needs, making it essential to understand what fits best for you.";

  // Content: first block must be a heading so "first section" = first heading + blocks until next heading; "rest" = remainder (then conclusion is last on page)
  const contentBlocks: Record<string, unknown>[] = [
    {
      _type: "contentBlock",
      type: "heading",
      level: 2,
      text: "The Allure of 2-Bedroom Houses and Townhouses",
    },
    {
      _type: "contentBlock",
      type: "paragraph",
      text: "2-Bedroom Houses for Sale in Perth are an ideal entry point for singles, couples, and small families, offering a blend of space and affordability. These homes provide young professionals and downsizers with the benefits of homeownership without overwhelming maintenance.",
    },
    {
      _type: "contentBlock",
      type: "paragraph",
      text: "Additionally, 2-Bedroom Townhouses for Sale in Perth are perfect for those who appreciate community living, featuring modern designs and low-maintenance yards. Their proximity to amenities and public transport enhances convenience, appealing to younger buyers who value vibrant neighbourhoods. With demand for compact living increasing, these properties are also a smart investment, often appreciating in value over time.",
    },
  ];

  if (midImageAssetId) {
    contentBlocks.push({
      _type: "contentBlock",
      type: "image",
      image: createImageReference(midImageAssetId),
      alt: "Perth homes and townhouses",
      caption: "",
    });
  }

  contentBlocks.push(
    {
      _type: "contentBlock",
      type: "heading",
      level: 2,
      text: "The Versatility of 3-Bedroom Homes",
    },
    {
      _type: "contentBlock",
      type: "paragraph",
      text: "As families grow, so do their housing needs. 3-Bedroom Houses for Sale in Perth provide an ideal solution, offering ample space for a growing family or a home office without the commitment of a larger property.",
    },
    {
      _type: "contentBlock",
      type: "paragraph",
      text: "3-Bedroom Townhouses for Sale in Perth combine community living with privacy, featuring open-plan designs that encourage family interaction while maintaining private bedrooms. With outdoor areas for children to play and entertaining spaces, these homes cater to modern family lifestyles. Additionally, many 3-Bedroom Properties for Sale in Perth boast updated kitchens and energy-efficient appliances, often situated in family-friendly neighbourhoods with nearby schools and parks.",
    },
    {
      _type: "contentBlock",
      type: "heading",
      level: 2,
      text: "The Space and Comfort of 4-Bedroom Properties",
    },
    {
      _type: "contentBlock",
      type: "paragraph",
      text: "For larger families or those seeking extra space, 4-Bedroom Houses for Sale in Perth are perfect. These homes offer ample room for family members, whether for children, guests, or a home office, with versatile extra bedrooms that can serve as studies or playrooms.",
    },
    {
      _type: "contentBlock",
      type: "paragraph",
      text: "4-Bedroom Townhouses for Sale in Perth blend low-maintenance living with additional space, ideal for families needing room for activities. Often featuring multiple bathrooms and larger living areas, these properties provide enhanced comfort. With high-quality finishes and modern amenities, they are located near schools and shopping centres, making them a valuable long-term investment.",
    }
  );

  const keyBenefitsSection = {
    title: "Why It Matters",
    items: [
      {
        heading: "2-Bedroom",
        text: "An ideal entry point for singles, couples, and small families — a blend of space and affordability with low-maintenance living and strong appeal for first-home buyers and downsizers.",
      },
      {
        heading: "3-Bedroom",
        text: "Ample space for a growing family or a home office without the commitment of a larger property. Open-plan designs, outdoor areas, and family-friendly neighbourhoods with schools and parks.",
      },
      {
        heading: "4-Bedroom",
        text: "Room for children, guests, or a home office with versatile extra bedrooms. Multiple bathrooms, larger living areas, and high-quality finishes — a valuable long-term investment.",
      },
    ],
  };

  const keyFeaturesSection = {
    title: "Key Features",
    items: [
      {
        heading: "Bedroom configurations",
        points: [
          "2-bed: compact, affordable, low maintenance",
          "3-bed: family-friendly, flexible layout",
          "4-bed: extra space for guests or home office",
        ],
        description: "Each configuration suits different lifestyles and budgets.",
      },
      {
        heading: "Location & amenities",
        points: [
          "Proximity to transport and schools",
          "Parks and green spaces",
          "Shopping and entertainment nearby",
        ],
      },
    ],
  };

  const limitationsSection = {
    title: "Considerations Before You Decide",
    intro:
      "Choosing the right bedroom count is important — here are a few things to keep in mind:",
    items: [
      {
        title: "Budget vs space",
        body: "Larger homes mean higher purchase price and ongoing costs (rates, utilities, maintenance). Make sure the extra space fits your budget and lifestyle, not just your wish list.",
        icon: "warning",
      },
      {
        title: "Who might not need 4 bedrooms",
        body: "If you are a couple or small family with no plans for more children or live-in relatives, a 3-bedroom may offer better value. The extra room can still work as a study or guest room.",
        icon: "info",
      },
      {
        title: "Resale and demand",
        body: "In some suburbs 3-bedroom homes sell fastest; in others 4-bedroom is in higher demand. Check local sales data with your agent so you buy with resale in mind.",
        icon: "wrench",
      },
    ],
  };

  const tipsSection = {
    title: "How to Get the Most Value",
    items: [
      {
        title: "Visit display homes",
        description:
          "Walk through 2, 3, and 4-bedroom layouts to see how space actually feels. Room sizes and storage vary a lot between developments.",
      },
      {
        title: "Compare inclusions",
        description:
          "Check what's standard (flooring, fixtures, landscaping) so you can compare like for like and avoid surprise upgrades.",
      },
      {
        title: "Think long-term",
        description:
          "Consider the next 5–10 years: family size, working from home, or downsizing. Choose a configuration that will still suit you.",
      },
    ],
  };

  const conclusionSection = {
    title: "Conclusion: Finding Your Perfect Fit",
    body: "Choosing between 2, 3, or 4-bedroom properties in Perth ultimately hinges on your lifestyle needs and future aspirations. Whether you're seeking the simplicity of a 2-bedroom townhouse or the spaciousness of a 4-Bedroom Properties for Sale in Perth, Perth's evolving landscape offers diverse options to cater to every preference.\n\nAs you explore the housing market, consider how each property type aligns with your current and future lifestyle. Each bedroom configuration presents unique opportunities and challenges, and understanding these will help you make an informed decision. With the right approach, finding your ideal home in this vibrant city can be a fulfilling journey that enhances your quality of life for years to come.",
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

seedEvolvingLandscapeBlog().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
