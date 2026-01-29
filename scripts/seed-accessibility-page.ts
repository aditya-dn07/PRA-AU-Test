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

async function seedAccessibilityPage() {
  try {
    // eslint-disable-next-line no-console
    console.log("Starting Accessibility page seed...");

    const bannerImagePath = join(process.cwd(), "public", "about", "banner-bg.webp");
    const bannerImageId = await uploadImageToSanity(bannerImagePath);

    const imageRef = (id: string) => ({
      _type: "image",
      asset: {
        _type: "reference",
        _ref: id,
      },
    });

    // === SEO SETTINGS ===
    const metaDescription =
      "Learn about PRA Developments' commitment to digital and physical accessibility, and how we work to make our website and properties inclusive for all users.";

    const seoStructuredData = JSON.stringify(
      {
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: "Accessibility | PRA Developments",
        description: metaDescription,
        url: "https://pradevelopments.com.au/accessibility",
      },
      null,
      2,
    );

    const seoData = {
      _id: "accessibilitySEOSettings",
      _type: "accessibilitySEOSettings",
      metaTitle: "Accessibility | PRA Developments",
      metaDescription,
      canonicalUrl: "https://pradevelopments.com.au/accessibility",
      ogTitle: "Accessibility | PRA Developments",
      ogDescription: metaDescription,
      ogImage: imageRef(bannerImageId),
      ogImageAltText: "PRA Developments Accessibility Page Banner",
      twitterCardType: "summary_large_image",
      robotsIndex: "index",
      robotsFollow: "follow",
      structuredData: seoStructuredData,
    };

    // === BANNER SECTION ===
    const bannerData = {
      _id: "accessibilityBannerSection",
      _type: "accessibilityBannerSection",
      title: "Accessibility",
      backgroundImage: imageRef(bannerImageId),
      breadcrumbLabel: "Accessibility",
    };

    // === CONTENT SECTION ===
    const contentData = {
      _id: "accessibilityContentSection",
      _type: "accessibilityContentSection",
      sections: [
        {
          _type: "object",
          heading: "Our Commitment to Accessibility",
          content: [
            {
              _type: "block",
              style: "normal",
              children: [
                {
                  _type: "span",
                  text: "PRA Developments is committed to ensuring digital accessibility for people with disabilities. We are continually improving the user experience for everyone and applying the relevant accessibility standards to achieve these goals.",
                },
              ],
            },
          ],
        },
        {
          _type: "object",
          heading: "Accessibility Standards",
          content: [
            {
              _type: "block",
              style: "normal",
              children: [
                {
                  _type: "span",
                  text: "We aim to conform to Level AA of the Web Content Accessibility Guidelines (WCAG) 2.1. These guidelines explain how to make web content more accessible for people with disabilities and user-friendly for everyone.",
                },
              ],
            },
            {
              _type: "block",
              style: "normal",
              children: [
                {
                  _type: "span",
                  text: "The guidelines have three levels of accessibility (A, AA, and AAA). We've chosen Level AA as the target for our website.",
                },
              ],
            },
          ],
        },
        {
          _type: "object",
          heading: "Measures We've Taken",
          items: [
            "Ensuring our website is keyboard navigable",
            "Providing alternative text for images",
            "Maintaining sufficient color contrast ratios",
            "Ensuring text is readable and resizable",
            "Providing clear and consistent navigation",
            "Making forms accessible to screen readers",
          ],
        },
        {
          _type: "object",
          heading: "Ongoing Efforts",
          content: [
            {
              _type: "block",
              style: "normal",
              children: [
                {
                  _type: "span",
                  text: "We are actively working to increase the accessibility and usability of our website. We regularly review our site and make improvements to ensure we meet accessibility standards. Our team is dedicated to providing an inclusive experience for all users.",
                },
              ],
            },
          ],
        },
        {
          _type: "object",
          heading: "Feedback",
          content: [
            {
              _type: "block",
              style: "normal",
              children: [
                {
                  _type: "span",
                  text: "We welcome your feedback on the accessibility of our website. If you encounter any accessibility barriers, please let us know:",
                },
              ],
            },
          ],
          items: [
            "Phone: +64 27 269 6357 or +64 27 247 0511",
            "Email: paiman@pradevelopments.com.au or arman@pradevelopments.com.au",
          ],
        },
        {
          _type: "object",
          heading: "Physical Accessibility",
          content: [
            {
              _type: "block",
              style: "normal",
              children: [
                {
                  _type: "span",
                  text: "In addition to our digital accessibility commitment, PRA Developments is dedicated to ensuring that our physical properties and developments meet or exceed accessibility standards. We design our homes and developments with universal design principles in mind, creating spaces that are accessible and usable by people of all abilities.",
                },
              ],
            },
          ],
        },
      ],
    };

    // Upsert all documents
    // eslint-disable-next-line no-console
    console.log("Upserting Accessibility page documents into Sanity...");

    await Promise.all([
      client.createOrReplace(seoData),
      client.createOrReplace(bannerData),
      client.createOrReplace(contentData),
    ]);

    // eslint-disable-next-line no-console
    console.log("Accessibility page documents seeded successfully!");
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error("Error seeding Accessibility page:", error);
    process.exit(1);
  }
}

seedAccessibilityPage()
  .then(() => {
    // eslint-disable-next-line no-console
    console.log("Accessibility page seeding completed!");
    process.exit(0);
  })
  .catch((error) => {
    // eslint-disable-next-line no-console
    console.error("Fatal error:", error);
    process.exit(1);
  });


