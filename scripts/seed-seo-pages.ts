import { createClient } from "@sanity/client";
import { config } from "dotenv";
import { readFile } from "fs/promises";
import { basename, join } from "path";
import seoPagesData from "../data/SEOpages.json";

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

// Helper function to generate slug from pageSlug
function generateSlug(pageSlug: string): string {
  return pageSlug.toLowerCase().replace(/[^a-z0-9]+/g, "-");
}

// Helper function to upload image to Sanity
async function uploadImageToSanity(imagePath: string): Promise<string> {
  try {
    const imageBuffer = await readFile(imagePath);
    const filename = basename(imagePath);
    const asset = await client.assets.upload("image", imageBuffer, {
      filename,
    });
    return asset._id;
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error(`Error uploading image ${imagePath}:`, error);
    throw error;
  }
}

async function seedSEOPages() {
  try {
    // eslint-disable-next-line no-console
    console.log("Starting SEO pages seed...");
    // eslint-disable-next-line no-console
    console.log(`Found ${seoPagesData.pages.length} pages to seed`);

    // Upload contact images once (they'll be reused for all pages)
    // eslint-disable-next-line no-console
    console.log("Uploading contact images...");
    const contactImagesPath = join(process.cwd(), "public", "homepage", "contactus");
    const contactImagePaths = [
      join(contactImagesPath, "1.webp"),
      join(contactImagesPath, "2.webp"),
      join(contactImagesPath, "3.webp"),
    ];

    const [contactImage1Id, contactImage2Id, contactImage3Id] = await Promise.all(
      contactImagePaths.map((path) => uploadImageToSanity(path)),
    );

    const contactImages = [
      {
        _type: "object",
        image: {
          _type: "image",
          asset: {
            _type: "reference",
            _ref: contactImage1Id,
          },
        },
        direction: "EAST",
      },
      {
        _type: "object",
        image: {
          _type: "image",
          asset: {
            _type: "reference",
            _ref: contactImage2Id,
          },
        },
        direction: "WEST",
      },
      {
        _type: "object",
        image: {
          _type: "image",
          asset: {
            _type: "reference",
            _ref: contactImage3Id,
          },
        },
        direction: "NORTH",
      },
    ];

    // eslint-disable-next-line no-console
    console.log("✓ Contact images uploaded successfully\n");

    const baseUrl = "https://pradevelopments.co.nz";

    for (const page of seoPagesData.pages) {
      const slug = generateSlug(page.pageSlug);
      const pageUrl = `${baseUrl}/${page.pageSlug}`;

      // Generate SEO meta title and description from banner heading
      const metaTitle = `${page.banner.heading} | PRA Developments`;
      const metaDescription = page.whyBuy.subHeading
        ? page.whyBuy.subHeading.substring(0, 160)
        : `${page.banner.heading} - Explore premium properties in Christchurch with PRA Developments.`;

      // Create structured data
      const structuredData = JSON.stringify(
        {
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: page.banner.heading,
          description: metaDescription,
          url: pageUrl,
        },
        null,
        2,
      );

      const seoPageData = {
        _id: `seoPage-${slug}`,
        _type: "seoAndOtherPages",
        slug: {
          _type: "slug",
          current: page.pageSlug,
        },
        seoSettings: {
          title: metaTitle,
          description: metaDescription,
          keywords: [
            page.banner.heading,
            "PRA Developments",
            "Christchurch",
            "Properties",
            "New Build",
          ],
        },
        bannerSection: {
          title: page.banner.title,
          heading: page.banner.heading,
        },
        boldVisionSection: {
          heading: page.boldVision.heading,
          text: page.boldVision.text,
        },
        livingInCCSection: {
          smallHeading: page.livingInCC.smallHeading,
          mainHeading: page.livingInCC.mainHeading,
          bodyText: page.livingInCC.bodyText,
          imageSrc: page.livingInCC.imageSrc,
          imageAlt: page.livingInCC.imageAlt || "Christchurch landscape",
        },
        whyBuySection: {
          heading: page.whyBuy.heading,
          subHeading: page.whyBuy.subHeading,
          introText: page.whyBuy.introText || undefined,
          cards:
            page.whyBuy.cards && page.whyBuy.cards.length > 0
              ? page.whyBuy.cards.map((card) => ({
                  title: card.title,
                  description: card.description,
                  imageSrc: card.imageSrc,
                  imageAlt: card.imageAlt || card.title,
                }))
              : undefined,
        },
        faqSection: {
          faqType: "predefined",
          pageIdentifier: page.faq.page || "properties",
        },
        propertiesSection: {
          smallHeading: "Properties",
          mainHeading: "Explore Our Properties",
        },
        contactUsSection: {
          smallHeading: "Contact Us",
          heading:
            "Contact us today to schedule a viewing and take the first step towards your dream house.",
          email: "paiman@pradevelopments.co.nz",
          phone: "+64 27 269 6357",
          images: contactImages,
        },
      };

      await client.createOrReplace(seoPageData);
      // eslint-disable-next-line no-console
      console.log(`✓ Seeded page: ${page.banner.heading} (${page.pageSlug})`);
    }

    // eslint-disable-next-line no-console
    console.log(`\n✅ Successfully seeded ${seoPagesData.pages.length} SEO pages!`);
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error("Error seeding SEO pages:", error);
    throw error;
  }
}

seedSEOPages()
  .then(() => {
    // eslint-disable-next-line no-console
    console.log("SEO pages seeding completed!");
    process.exit(0);
  })
  .catch((error) => {
    // eslint-disable-next-line no-console
    console.error("Fatal error:", error);
    process.exit(1);
  });

