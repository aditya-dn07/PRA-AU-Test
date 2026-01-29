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

async function seedLegalPage() {
  try {
    // eslint-disable-next-line no-console
    console.log("Starting Legal page seed...");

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
      "Read important legal information regarding the use of PRA Developments' website and services, including terms and conditions, intellectual property, and liability.";

    const seoStructuredData = JSON.stringify(
      {
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: "Legal | PRA Developments",
        description: metaDescription,
        url: "https://pradevelopments.com.au/legal",
      },
      null,
      2,
    );

    const seoData = {
      _id: "legalSEOSettings",
      _type: "legalSEOSettings",
      metaTitle: "Legal | PRA Developments",
      metaDescription,
      canonicalUrl: "https://pradevelopments.com.au/legal",
      ogTitle: "Legal | PRA Developments",
      ogDescription: metaDescription,
      ogImage: imageRef(bannerImageId),
      ogImageAltText: "PRA Developments Legal Page Banner",
      twitterCardType: "summary_large_image",
      robotsIndex: "index",
      robotsFollow: "follow",
      structuredData: seoStructuredData,
    };

    // === BANNER SECTION ===
    const bannerData = {
      _id: "legalBannerSection",
      _type: "legalBannerSection",
      title: "Legal",
      backgroundImage: imageRef(bannerImageId),
      breadcrumbLabel: "Legal",
    };

    // === CONTENT SECTION ===
    const contentData = {
      _id: "legalContentSection",
      _type: "legalContentSection",
      sections: [
        {
          _type: "object",
          heading: "Legal Information",
          content: [
            {
              _type: "block",
              style: "normal",
              children: [
                {
                  _type: "span",
                  text: "This page contains important legal information regarding the use of this website and our services. Please read the following terms carefully.",
                },
              ],
            },
          ],
        },
        {
          _type: "object",
          heading: "Terms and Conditions",
          content: [
            {
              _type: "block",
              style: "normal",
              children: [
                {
                  _type: "span",
                  text: "By accessing and using this website, you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by the above, please do not use this service.",
                },
              ],
            },
            {
              _type: "block",
              style: "normal",
              children: [
                {
                  _type: "span",
                  text: "PRA Developments reserves the right to modify these terms at any time. Your continued use of the website after any such changes constitutes your acceptance of the new terms.",
                },
              ],
            },
          ],
        },
        {
          _type: "object",
          heading: "Intellectual Property",
          content: [
            {
              _type: "block",
              style: "normal",
              children: [
                {
                  _type: "span",
                  text: "All content on this website, including but not limited to text, graphics, logos, images, audio clips, digital downloads, and software, is the property of PRA Developments or its content suppliers and is protected by Australian and international copyright laws.",
                },
              ],
            },
            {
              _type: "block",
              style: "normal",
              children: [
                {
                  _type: "span",
                  text: "You may not reproduce, distribute, modify, create derivative works of, publicly display, publicly perform, republish, download, store, or transmit any of the material on our website without prior written consent from PRA Developments.",
                },
              ],
            },
          ],
        },
        {
          _type: "object",
          heading: "Disclaimer",
          content: [
            {
              _type: "block",
              style: "normal",
              children: [
                {
                  _type: "span",
                  text: 'The information on this website is provided on an "as is" basis. To the fullest extent permitted by law, PRA Developments:',
                },
              ],
            },
          ],
          items: [
            "Excludes all representations and warranties relating to this website and its contents",
            "Excludes all liability for damages arising out of or in connection with your use of this website",
            "Does not guarantee that the website will be available at all times or error-free",
          ],
        },
        {
          _type: "object",
          heading: "Limitation of Liability",
          content: [
            {
              _type: "block",
              style: "normal",
              children: [
                {
                  _type: "span",
                  text: "PRA Developments shall not be liable for any indirect, incidental, special, consequential, or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses, resulting from your use of the website or services.",
                },
              ],
            },
          ],
        },
        {
          _type: "object",
          heading: "Governing Law",
          content: [
            {
              _type: "block",
              style: "normal",
              children: [
                {
                  _type: "span",
                  text: "These terms and conditions are governed by and construed in accordance with the laws of Western Australia. Any disputes relating to these terms shall be subject to the exclusive jurisdiction of the courts of Western Australia.",
                },
              ],
            },
          ],
        },
        {
          _type: "object",
          heading: "Contact Information",
          content: [
            {
              _type: "block",
              style: "normal",
              children: [
                {
                  _type: "span",
                  text: "If you have any questions about these legal terms, please contact us:",
                },
              ],
            },
          ],
          items: [
            "PRA Developments",
            "Perth, Western Australia",
            "Phone: +64 27 269 6357 or +64 27 247 0511",
            "Email: paiman@pradevelopments.com.au or arman@pradevelopments.com.au",
          ],
        },
      ],
    };

    // Upsert all documents
    // eslint-disable-next-line no-console
    console.log("Upserting Legal page documents into Sanity...");

    await Promise.all([
      client.createOrReplace(seoData),
      client.createOrReplace(bannerData),
      client.createOrReplace(contentData),
    ]);

    // eslint-disable-next-line no-console
    console.log("Legal page documents seeded successfully!");
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error("Error seeding Legal page:", error);
    process.exit(1);
  }
}

seedLegalPage()
  .then(() => {
    // eslint-disable-next-line no-console
    console.log("Legal page seeding completed!");
    process.exit(0);
  })
  .catch((error) => {
    // eslint-disable-next-line no-console
    console.error("Fatal error:", error);
    process.exit(1);
  });


