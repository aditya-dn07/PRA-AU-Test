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

async function seedContactUsPage() {
  try {
    // eslint-disable-next-line no-console
    console.log("Starting Contact Us page seed...");

    const basePath = join(process.cwd(), "public", "contactus");

    const imagePaths = {
      bannerBg: join(basePath, "banner-bg.webp"),
    };

    // Upload images
    // eslint-disable-next-line no-console
    console.log("Uploading Contact Us images...");

    let bannerBgId: string | null = null;
    try {
      bannerBgId = await uploadImageToSanity(imagePaths.bannerBg);
    } catch (error) {
      // eslint-disable-next-line no-console
      console.warn(
        `Warning: Could not upload banner image. Continuing without it.`,
      );
    }

    const imageRef = (id: string) => ({
      _type: "image",
      asset: {
        _type: "reference",
        _ref: id,
      },
    });

    // === SEO SETTINGS ===
    const metaDescription =
      "Get in touch with PRA Developments. Contact us for inquiries about our premium property developments in Australia. We're here to help with your property needs.";

    const seoStructuredData = JSON.stringify(
      {
        "@context": "https://schema.org",
        "@type": "ContactPage",
        name: "Contact Us | PRA Developments",
        description: metaDescription,
        url: "https://pradevelopments.com.au/contact-us",
        mainEntity: {
          "@type": "Organization",
          name: "PRA Developments",
          address: {
            "@type": "PostalAddress",
            addressLocality: "Perth",
            addressRegion: "WA",
            addressCountry: "Australia",
          },
          contactPoint: [
            {
              "@type": "ContactPoint",
              telephone: "+61 424 715 722",
              email: "paiman@pradevelopments.com.au",
              contactType: "General Inquiries",
            },
            {
              "@type": "ContactPoint",
              telephone: "+61 412 040 520",
              email: "zia@pradevelopments.com.au",
              contactType: "General Inquiries",
            },
          ],
        },
      },
      null,
      2,
    );

    const seoData = {
      _id: "contactUsSEOSettings",
      _type: "contactUsSEOSettings",
      metaTitle: "Contact Us | PRA Developments",
      metaDescription,
      canonicalUrl: "https://pradevelopments.com.au/contact-us",
      ogTitle: "Contact Us | PRA Developments",
      ogDescription: metaDescription,
      ogImage: bannerBgId ? imageRef(bannerBgId) : undefined,
      ogImageAltText: "PRA Developments Contact Us Page",
      twitterCardType: "summary_large_image",
      robotsIndex: "index",
      robotsFollow: "follow",
      structuredData: seoStructuredData,
    };

    // === BANNER SECTION ===
    const bannerData = {
      _id: "contactUsBannerSection",
      _type: "contactUsBannerSection",
      title: "Contact Us",
      backgroundImage: bannerBgId ? imageRef(bannerBgId) : undefined,
      breadcrumbLabel: "Contact Us",
    };

    // === FORM SECTION ===
    const formData = {
      _id: "contactUsFormSection",
      _type: "contactUsFormSection",
      formTitle: "We Love to Hear from You",
    };

    // === CONTACT INFORMATION SECTION ===
    const infoData = {
      _id: "contactUsInfoSection",
      _type: "contactUsInfoSection",
      address: {
        label: "ADDRESS",
        location: "Perth, Australia",
      },
      generalInquiries: {
        label: "GENERAL INQUIRIES",
        contacts: [
          {
            phone: "+61 424 715 722",
            email: "paiman@pradevelopments.com.au",
          },
          {
            phone: "+61 412 040 520",
            email: "zia@pradevelopments.com.au",
          },
        ],
      },
      businessHours: {
        label: "OPERATING HOURS",
        hours: [
          {
            dayRange: "Monday - Friday",
            time: "8 AM - 7 PM",
          },
          {
            dayRange: "Saturday",
            time: "By Appointment Only",
          },
          {
            dayRange: "Sunday",
            time: "By Appointment Only",
          },
        ],
      },
    };

    // === MAP SECTION (Perth, Western Australia: -31.959326, 115.873263, zoom 13) ===
    const perthMapEmbedUrl =
      "https://www.google.com/maps?ll=-31.959326,115.873263&z=13&t=m&hl=en-US&gl=US&mapclient=embed&q=Perth+Western+Australia+Australia&output=embed";
    const mapData = {
      _id: "contactUsMapSection",
      _type: "contactUsMapSection",
      mapEmbedUrl: perthMapEmbedUrl,
      mapTitle: "PRA Developments Location - Perth, Australia",
      mapHeight: 650,
    };

    // Upsert all documents
    // eslint-disable-next-line no-console
    console.log("Upserting Contact Us page documents into Sanity...");

    await Promise.all([
      client.createOrReplace(seoData),
      client.createOrReplace(bannerData),
      client.createOrReplace(formData),
      client.createOrReplace(infoData),
      client.createOrReplace(mapData),
    ]);

    // eslint-disable-next-line no-console
    console.log("Contact Us page documents seeded successfully!");
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error("Error seeding Contact Us page:", error);
    process.exit(1);
  }
}

seedContactUsPage()
  .then(() => {
    // eslint-disable-next-line no-console
    console.log("Contact Us page seeding completed!");
    process.exit(0);
  })
  .catch((error) => {
    // eslint-disable-next-line no-console
    console.error("Fatal error:", error);
    process.exit(1);
  });

