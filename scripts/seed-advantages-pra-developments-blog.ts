/**
 * Seeds ONE blog post: "Advantages of Buying Your Next Property with PRA Developments"
 * Slug: advantages-of-buying-your-next-property-with-pra-developments
 *
 * Run: pnpm exec tsx scripts/seed-advantages-pra-developments-blog.ts
 * Or:  pnpm run seed:advantages-pra-developments-blog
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

const SLUG = "advantages-of-buying-your-next-property-with-pra-developments";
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

async function seedAdvantagesPraBlog() {
  console.log(
    "Seeding blog: Advantages of Buying Your Next Property with PRA Developments\n"
  );

  const mainImagePath = "/blogs/blog3.png";
  const mainImageAssetId = await uploadImageToSanity(mainImagePath);

  const title = "Advantages of Buying Your Next Property with PRA Developments";
  const excerpt =
    "Choosing to buy your next property with PRA Developments brings numerous advantages that set us apart from traditional methods. Our approach offers unparalleled flexibility, easy communication, and affordability, ensuring you get the home of your dreams without the usual hassles. With our focus on affordability, we provide cost-effective options without compromising on quality. Choose PRA Developments and experience a streamlined and tailored approach to buying your next property.".slice(
      0,
      300
    );

  const contentBlocks: Record<string, unknown>[] = [
    {
      _type: "contentBlock",
      type: "heading",
      level: 2,
      text: "Design",
    },
    {
      _type: "contentBlock",
      type: "paragraph",
      text: "When you choose to partner with PRA Developments, our experts will listen to your desires and requirements for a new home. We collaborate with you to create the ideal home that matches your vision.",
    },
    {
      _type: "contentBlock",
      type: "paragraph",
      text: "Unlike the traditional house-buying method, this approach offers greater flexibility, ensuring you get exactly what you want for your investment.",
    },
  ];

  const keyBenefitsSection = {
    title: "Why It Matters",
    items: [
      {
        heading: "Flexibility",
        text: "Our collaborative approach means you get a home that matches your vision. We work with you from design through delivery, so you're not limited to what's already on the market.",
      },
      {
        heading: "Affordability",
        text: "We focus on cost-effective options without compromising on quality. Buying with PRA Developments gives you value and peace of mind.",
      },
      {
        heading: "Communication",
        text: "Easy, direct communication with our team throughout the process. No runaround — just a streamlined, tailored approach to buying your next property.",
      },
    ],
  };

  const keyFeaturesSection = {
    title: "Key Features",
    items: [
      {
        heading: "Collaborative design",
        points: [
          "We listen to your desires and requirements",
          "Create the ideal home that matches your vision",
          "Greater flexibility than traditional house-buying",
        ],
        description:
          "Partner with PRA Developments and get exactly what you want for your investment.",
      },
    ],
  };

  const conclusionSection = {
    title: "Conclusion",
    body: "Choosing PRA Developments for your next property brings flexibility, affordability, and a streamlined process. Our experts collaborate with you to create the home that matches your vision — without the usual hassles of traditional house-buying. Experience a tailored approach and get the home of your dreams.",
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
    category: "first-home-buyers",
    featured: false,
    content: contentBlocks,
    keyBenefitsSection,
    keyFeaturesSection,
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

seedAdvantagesPraBlog().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
