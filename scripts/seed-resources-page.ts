import { createClient } from "@sanity/client";
import { readFile } from "fs/promises";
import { basename, join } from "path";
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

async function seedResourcesPage() {
  try {
    // eslint-disable-next-line no-console
    console.log("Starting Resources page seed...");

    const basePath = join(process.cwd(), "public", "resources");

    const imagePaths = {
      bannerBg: join(basePath, "banner-bg.webp"),
      howWeBuild: join(basePath, "howwebuild.webp"),
      sellYourLand: join(basePath, "sellyourland.webp"),
      workWithUs: join(basePath, "workwithus.webp"),
      blogs: join(basePath, "blogs.webp"),
      walkthrough: join(basePath, "3dwalkthrough.webp"),
      media: join(basePath, "media.webp"),
    };

    // Upload images
    // eslint-disable-next-line no-console
    console.log("Uploading Resources images...");

    const [
      bannerBgId,
      howWeBuildId,
      sellYourLandId,
      workWithUsId,
      blogsId,
      walkthroughId,
      mediaId,
    ] = await Promise.all([
      uploadImageToSanity(imagePaths.bannerBg),
      uploadImageToSanity(imagePaths.howWeBuild),
      uploadImageToSanity(imagePaths.sellYourLand),
      uploadImageToSanity(imagePaths.workWithUs),
      uploadImageToSanity(imagePaths.blogs),
      uploadImageToSanity(imagePaths.walkthrough),
      uploadImageToSanity(imagePaths.media),
    ]);

    const imageRef = (id: string) => ({
      _type: "image",
      asset: {
        _type: "reference",
        _ref: id,
      },
    });

    // === SEO SETTINGS ===
    const metaDescription =
      "Discover PRA Developments resources, including how we build, selling your land, working with us, blogs, 3D walkthroughs, and media coverage.";

    const seoStructuredData = JSON.stringify(
      {
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: "Resources | PRA Developments",
        description: metaDescription,
        url: "https://pradevelopments.com.au/resources",
      },
      null,
      2,
    );

    const seoData = {
      _id: "resourcesSEOSettings",
      _type: "resourcesSEOSettings",
      metaTitle: "Resources | PRA Developments",
      metaDescription,
      canonicalUrl: "https://pradevelopments.com.au/resources",
      ogTitle: "Resources | PRA Developments",
      ogDescription: metaDescription,
      ogImage: imageRef(bannerBgId),
      ogImageAltText: "PRA Developments Resources Page",
      twitterCardType: "summary_large_image",
      robotsIndex: "index",
      robotsFollow: "follow",
      structuredData: seoStructuredData,
    };

    // === BANNER SECTION ===
    const bannerData = {
      _id: "resourcesBannerSection",
      _type: "resourcesBannerSection",
      title: "Resources",
      backgroundImage: imageRef(bannerBgId),
      breadcrumbLabel: "Resources",
    };

    // === CONTENT SECTION (CARDS) ===
    const contentData = {
      _id: "resourcesContentSection",
      _type: "resourcesContentSection",
      resourceCards: [
        {
          _type: "object",
          title: "How We Build",
          backgroundImage: imageRef(howWeBuildId),
          linkType: "single",
          singleLink: {
            url: "/how-we-build",
            linkText: "Know More",
            openInNewTab: false,
          },
        },
        {
          _type: "object",
          title: "Sell Your Land",
          backgroundImage: imageRef(sellYourLandId),
          linkType: "single",
          singleLink: {
            url: "/sell-your-land",
            linkText: "Know More",
            openInNewTab: false,
          },
        },
        {
          _type: "object",
          title: "Work With Us",
          backgroundImage: imageRef(workWithUsId),
          linkType: "single",
          singleLink: {
            url: "/work-with-us",
            linkText: "Know More",
            openInNewTab: false,
          },
        },
        {
          _type: "object",
          title: "Blogs",
          backgroundImage: imageRef(blogsId),
          linkType: "single",
          singleLink: {
            url: "/blogs",
            linkText: "Know More",
            openInNewTab: false,
          },
        },
        {
          _type: "object",
          title: "3D Walkthroughs",
          backgroundImage: imageRef(walkthroughId),
          linkType: "multiple",
          multipleLinks: [
            {
              url: "https://my.matterport.com/show/?m=yVPBMRAT1pq",
              linkText: "2 Bed Unit",
            },
            {
              url: "https://my.matterport.com/show/?m=anh1aChEsKx",
              linkText: "3 Bed Unit",
            },
          ],
        },
        {
          _type: "object",
          title: "Media",
          backgroundImage: imageRef(mediaId),
          linkType: "single",
          singleLink: {
            url: "/media",
            linkText: "Know More",
            openInNewTab: false,
          },
        },
      ],
    };

    // Upsert all documents
    // eslint-disable-next-line no-console
    console.log("Upserting Resources page documents into Sanity...");

    await Promise.all([
      client.createOrReplace(seoData),
      client.createOrReplace(bannerData),
      client.createOrReplace(contentData),
    ]);

    // eslint-disable-next-line no-console
    console.log("Resources page documents seeded successfully!");
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error("Error seeding Resources page:", error);
    process.exit(1);
  }
}

seedResourcesPage()
  .then(() => {
    // eslint-disable-next-line no-console
    console.log("Resources page seeding completed!");
    process.exit(0);
  })
  .catch((error) => {
    // eslint-disable-next-line no-console
    console.error("Fatal error:", error);
    process.exit(1);
  });


