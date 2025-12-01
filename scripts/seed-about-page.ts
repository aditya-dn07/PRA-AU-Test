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

async function seedAboutPage() {
  try {
    // eslint-disable-next-line no-console
    console.log("Starting About page seed...");

    const basePath = join(process.cwd(), "public", "about");

    // Upload all images used on the About page
    const imagePaths = {
      bannerBg: join(basePath, "banner-bg.webp"),
      twoImageLeft: join(basePath, "about1.webp"),
      twoImageRight: join(basePath, "about2.webp"),
      contentMain: join(basePath, "aboutus-home.webp"),
      premiumImage: join(basePath, "aboutus-home2.webp"),
    };

    // eslint-disable-next-line no-console
    console.log("Uploading About page images...");

    const [
      bannerBgId,
      twoImageLeftId,
      twoImageRightId,
      contentMainId,
      premiumImageId,
    ] = await Promise.all([
      uploadImageToSanity(imagePaths.bannerBg),
      uploadImageToSanity(imagePaths.twoImageLeft),
      uploadImageToSanity(imagePaths.twoImageRight),
      uploadImageToSanity(imagePaths.contentMain),
      uploadImageToSanity(imagePaths.premiumImage),
    ]);

    // === SEO SETTINGS ===
    const aboutDescription =
      "Learn more about PRA Developments, a family-owned real estate development firm led by Ali and his sons, Paiman and Arman, creating premium homes across New Zealand and Australia.";

    const seoData = {
      _id: "aboutSEOSettings",
      _type: "aboutSEOSettings",
      metaTitle: "About Us | PRA Developments",
      metaDescription: aboutDescription,
      ogTitle: "About PRA Developments",
      ogDescription: aboutDescription,
      ogImage: {
        _type: "image",
        asset: {
          _type: "reference",
          _ref: bannerBgId,
        },
      },
      ogImageAltText: "About PRA Developments banner background",
      twitterCardType: "summary_large_image",
      robotsIndex: "index",
      robotsFollow: "follow",
      structuredData: JSON.stringify(
        {
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: "About Us | PRA Developments",
          description: aboutDescription,
          url: "/about",
        },
        null,
        2,
      ),
    };

    // === BANNER SECTION ===
    const bannerData = {
      _id: "aboutBannerSection",
      _type: "aboutBannerSection",
      title: "About Us",
      backgroundImage: {
        _type: "image",
        asset: {
          _type: "reference",
          _ref: bannerBgId,
        },
      },
      breadcrumbLabel: "About Us",
    };

    // === TWO IMAGE SECTION ===
    const twoImageData = {
      _id: "aboutTwoImageSection",
      _type: "aboutTwoImageSection",
      leftImage: {
        _type: "image",
        asset: {
          _type: "reference",
          _ref: twoImageLeftId,
        },
      },
      leftImageAlt: "Construction site with team members",
      rightImage: {
        _type: "image",
        asset: {
          _type: "reference",
          _ref: twoImageRightId,
        },
      },
      rightImageAlt: "Team working in modern office setting",
    };

    // === CONTENT SECTION ===
    const contentData = {
      _id: "aboutContentSection",
      _type: "aboutContentSection",
      smallTitle: "PRA DEVELOPMENTS",
      heading: "About Us",
      mainImage: {
        _type: "image",
        asset: {
          _type: "reference",
          _ref: contentMainId,
        },
      },
      mainImageAlt: "Modern townhouses by PRA Developments",
      experienceNumber: 4,
      experienceLabel: "YEARS EXPERIENCE",
      paragraphs: [
        {
          _type: "object",
          text: "Welcome to PRA Developments, a dynamic, family-owned real estate development firm operating across New Zealand and Australia. Founded by Ali and his two sons, Paiman and Arman, our trio combines a wealth of entrepreneurial experience with a shared passion for delivering the best real estate experiences possible. With a background of owning and managing several successful businesses overseas, we bring a global perspective and deep expertise to every project we undertake.",
        },
        {
          _type: "object",
          text: "Our number one focus is our customers. We believe that real estate is more than just property—it’s about building communities and forging lasting relationships. That’s why we are committed to understanding your unique needs and exceeding your expectations at every turn.",
        },
      ],
      additionalParagraphs: [
        {
          _type: "object",
          text: "At PRA Developments, we specialise in developing premium quality homes in sought-after locations only. We meticulously select projects that offer the highest standards of living, ensuring that each home we build is a masterpiece of design and functionality. Our commitment to quality means we pay attention to every detail, from the materials we choose to the craftsmanship we employ.",
        },
        {
          _type: "object",
          text: "Join us at PRA Developments as we continue to shape the landscapes of New Zealand and Australia, delivering quality, integrity, and unparalleled service in all that we do.",
        },
      ],
      ctaButtonText: "Schedule an Appointment",
      ctaButtonLink: "/contact-us",
    };

    // === PREMIUM DEVELOPMENTS SECTION ===
    const premiumData = {
      _id: "aboutPremiumDevelopmentsSection",
      _type: "aboutPremiumDevelopmentsSection",
      title: "Premium Developments",
      content:
        "At PRA Developments, we prioritise excellence by using only the best materials and the most skilled professionals in building your property. We partner with a select group of reputable construction firms renowned for their exceptional homes and townhouses. Every aspect, from the foundation to the roof and all the intricate details in between, is crafted with premium building materials. By combining expert craftsmanship with top-tier construction, we ensure that your investment will not only be visually stunning but also durable for years to come.",
      image: {
        _type: "image",
        asset: {
          _type: "reference",
          _ref: premiumImageId,
        },
      },
      imageAlt: "Premium townhouses by PRA Developments",
    };

    // === CTA SECTION (Button + Newsletter) ===
    const ctaData = {
      _id: "aboutCTASection",
      _type: "aboutCTASection",
      buttonText: "Schedule an Appointment",
      buttonLink: "/contact-us",
      newsletterText:
        "Subscribe to our newsletter to receive the latest updates from PRA Developments.",
    };

    // Upsert all documents
    // eslint-disable-next-line no-console
    console.log("Upserting About page documents into Sanity...");

    await Promise.all([
      client.createOrReplace(seoData),
      client.createOrReplace(bannerData),
      client.createOrReplace(twoImageData),
      client.createOrReplace(contentData),
      client.createOrReplace(premiumData),
      client.createOrReplace(ctaData),
    ]);

    // eslint-disable-next-line no-console
    console.log("About page documents seeded successfully!");
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error("Error seeding About page:", error);
    process.exit(1);
  }
}

seedAboutPage()
  .then(() => {
    // eslint-disable-next-line no-console
    console.log("About page seeding completed!");
    process.exit(0);
  })
  .catch((error) => {
    // eslint-disable-next-line no-console
    console.error("Fatal error:", error);
    process.exit(1);
  });


