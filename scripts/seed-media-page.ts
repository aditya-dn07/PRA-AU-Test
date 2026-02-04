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

async function seedMediaPage() {
  try {
    // eslint-disable-next-line no-console
    console.log("Starting Media page seed...");

    // Upload banner background image
    const bannerImagePath = join(process.cwd(), "public", "media", "banner-bg.webp");
    // eslint-disable-next-line no-console
    console.log(`Uploading banner image: ${bannerImagePath}`);
    const bannerImageAssetId = await uploadImageToSanity(bannerImagePath);
    // eslint-disable-next-line no-console
    console.log(`Banner image uploaded with ID: ${bannerImageAssetId}`);

    // Read media.json to get media items
    const mediaJsonPath = join(process.cwd(), "data", "media.json");
    const mediaJsonContent = await readFile(mediaJsonPath, "utf-8");
    const mediaData = JSON.parse(mediaJsonContent);

    // Upload images for media items
    const mediaItemImages: Array<{ id: number; assetId: string }> = [];

    for (const item of mediaData.mediaItems) {
      const imagePath = join(process.cwd(), "public", item.image);
      try {
        // eslint-disable-next-line no-console
        console.log(`Uploading media item image: ${imagePath}`);
        const assetId = await uploadImageToSanity(imagePath);
        // eslint-disable-next-line no-console
        console.log(`Media item image uploaded with ID: ${assetId}`);
        mediaItemImages.push({ id: item.id, assetId });
      } catch (error) {
        // eslint-disable-next-line no-console
        console.warn(`Failed to upload image for media item ${item.id}, skipping...`);
      }
    }

    // Seed SEO Settings
    const seoStructuredData = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: "Media | PRA Developments",
      description:
        "Stay updated with the latest news, articles, and media coverage about PRA Developments and our premium property projects in Perth and Western Australia.",
      url: "https://pradevelopments.com.au/media",
      mainEntity: {
        "@type": "CollectionPage",
        name: "Media",
      },
    });

    const seoSettingsData = {
      _id: "mediaSEOSettings",
      _type: "mediaSEOSettings",
      metaTitle: "Media | PRA Developments",
      metaDescription:
        "Stay updated with the latest news, articles, and media coverage about PRA Developments and our premium property projects in Perth and Western Australia.",
      canonicalUrl: "https://pradevelopments.com.au/media",
      ogTitle: "Media | PRA Developments",
      ogDescription:
        "Stay updated with the latest news, articles, and media coverage about PRA Developments and our premium property projects.",
      ogImage: {
        _type: "image",
        asset: {
          _type: "reference",
          _ref: bannerImageAssetId,
        },
      },
      ogImageAltText: "PRA Developments Media Page",
      twitterCardType: "summary_large_image",
      robotsIndex: "index",
      robotsFollow: "follow",
      structuredData: seoStructuredData,
    };

    // eslint-disable-next-line no-console
    console.log("Upserting Media SEO Settings...");
    await client.createOrReplace(seoSettingsData);
    // eslint-disable-next-line no-console
    console.log("Media SEO Settings upserted successfully!");

    // Seed Banner Section
    const bannerData = {
      _id: "mediaBannerSection",
      _type: "mediaBannerSection",
      title: "Media",
      backgroundImage: {
        _type: "image",
        asset: {
          _type: "reference",
          _ref: bannerImageAssetId,
        },
      },
      breadcrumbLabel: "Media",
    };

    // eslint-disable-next-line no-console
    console.log("Upserting Media Banner Section...");
    await client.createOrReplace(bannerData);
    // eslint-disable-next-line no-console
    console.log("Media Banner Section upserted successfully!");

    // Seed Media Cards Section
    const mediaItems = mediaData.mediaItems.map((item: any) => {
      const imageAsset = mediaItemImages.find((img) => img.id === item.id);
      return {
        _type: "object",
        title: item.title,
        image: imageAsset
          ? {
              _type: "image",
              asset: {
                _type: "reference",
                _ref: imageAsset.assetId,
              },
            }
          : undefined,
        link: item.link,
        description: item.description || "",
      };
    });

    // Filter out items without images
    const validMediaItems = mediaItems.filter(
      (item: any) => item.image !== undefined
    );

    if (validMediaItems.length === 0) {
      throw new Error("No valid media items with images found");
    }

    const mediaCardsData = {
      _id: "mediaCardsSection",
      _type: "mediaCardsSection",
      mediaItems: validMediaItems,
    };

    // eslint-disable-next-line no-console
    console.log("Upserting Media Cards Section...");
    await client.createOrReplace(mediaCardsData);
    // eslint-disable-next-line no-console
    console.log("Media Cards Section upserted successfully!");

    // Seed Featured Article Section
    const featuredArticleImagePath = join(
      process.cwd(),
      "public",
      "DSC00416.webp"
    );
    // eslint-disable-next-line no-console
    console.log(`Uploading featured article image: ${featuredArticleImagePath}`);
    const featuredArticleImageAssetId =
      await uploadImageToSanity(featuredArticleImagePath);

    const featuredArticleData = {
      _id: "mediaFeaturedArticleSection",
      _type: "mediaFeaturedArticleSection",
      showSection: true,
      heading:
        "The vision behind PRA: CEO's Multimillion-Dollar Journey",
      image: {
        _type: "image",
        asset: {
          _type: "reference",
          _ref: featuredArticleImageAssetId,
        },
      },
      link: "https://www.oneroof.co.nz/news/christchurch-uni-student-23-busy-building-a-multimillion-dollar-property-empire-47303",
      ctaLabel: "KNOW MORE",
    };

    // eslint-disable-next-line no-console
    console.log("Upserting Media Featured Article Section...");
    await client.createOrReplace(featuredArticleData);
    // eslint-disable-next-line no-console
    console.log("Media Featured Article Section upserted successfully!");

    // eslint-disable-next-line no-console
    console.log("Media page seeding completed successfully!");
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error("Error seeding Media page:", error);
    process.exit(1);
  }
}

seedMediaPage()
  .then(() => {
    // eslint-disable-next-line no-console
    console.log("Media page seeding process completed!");
    process.exit(0);
  })
  .catch((error) => {
    // eslint-disable-next-line no-console
    console.error("Fatal error:", error);
    process.exit(1);
  });

