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

async function seedPrivacyPolicyPage() {
  try {
    // eslint-disable-next-line no-console
    console.log("Starting Privacy Policy page seed...");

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
      "Read PRA Developments' Privacy Policy to understand how we collect, use, and protect your personal information when you use our website and services.";

    const seoStructuredData = JSON.stringify(
      {
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: "Privacy Policy | PRA Developments",
        description: metaDescription,
        url: "https://pradevelopments.com.au/privacy-policy",
      },
      null,
      2,
    );

    const seoData = {
      _id: "privacyPolicySEOSettings",
      _type: "privacyPolicySEOSettings",
      metaTitle: "Privacy Policy | PRA Developments",
      metaDescription,
      canonicalUrl: "https://pradevelopments.com.au/privacy-policy",
      ogTitle: "Privacy Policy | PRA Developments",
      ogDescription: metaDescription,
      ogImage: imageRef(bannerImageId),
      ogImageAltText: "PRA Developments Privacy Policy Page Banner",
      twitterCardType: "summary_large_image",
      robotsIndex: "index",
      robotsFollow: "follow",
      structuredData: seoStructuredData,
    };

    // === BANNER SECTION ===
    const bannerData = {
      _id: "privacyPolicyBannerSection",
      _type: "privacyPolicyBannerSection",
      title: "Privacy Policy",
      backgroundImage: imageRef(bannerImageId),
      breadcrumbLabel: "Privacy Policy",
    };

    // === CONTENT SECTION ===
    const today = new Date();
    const isoDate = today.toISOString().split("T")[0];

    const contentData = {
      _id: "privacyPolicyContentSection",
      _type: "privacyPolicyContentSection",
      lastUpdated: isoDate,
      introText:
        'PRA Developments ("we", "our", or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website and interact with our services.',
      sections: [
        {
          _type: "object",
          heading: "Information We Collect",
          content: [
            {
              _type: "block",
              style: "normal",
              children: [
                {
                  _type: "span",
                  text: "We may collect information about you in a variety of ways. The information we may collect includes:",
                },
              ],
            },
          ],
        },
        {
          _type: "object",
          heading: "Personal Information",
          content: [
            {
              _type: "block",
              style: "normal",
              children: [
                {
                  _type: "span",
                  text: "When you contact us, inquire about properties, or use our services, we may collect personal information such as your name, email address, phone number, postal address, and any other information you voluntarily provide to us.",
                },
              ],
            },
          ],
        },
        {
          _type: "object",
          heading: "Automatically Collected Information",
          content: [
            {
              _type: "block",
              style: "normal",
              children: [
                {
                  _type: "span",
                  text: "When you visit our website, we may automatically collect certain information about your device, including information about your web browser, IP address, time zone, and some of the cookies that are installed on your device.",
                },
              ],
            },
          ],
        },
        {
          _type: "object",
          heading: "How We Use Your Information",
          content: [
            {
              _type: "block",
              style: "normal",
              children: [
                {
                  _type: "span",
                  text: "We use the information we collect for various purposes, including:",
                },
              ],
            },
          ],
          items: [
            "To provide, maintain, and improve our services",
            "To respond to your inquiries and provide customer support",
            "To send you information about properties and services that may interest you",
            "To communicate with you about updates, changes, or new offerings",
            "To analyze and improve our website and user experience",
            "To comply with legal obligations and enforce our terms and conditions",
          ],
        },
        {
          _type: "object",
          heading: "Information Sharing and Disclosure",
          content: [
            {
              _type: "block",
              style: "normal",
              children: [
                {
                  _type: "span",
                  text: "We do not sell, trade, or rent your personal information to third parties. We may share your information in the following circumstances:",
                },
              ],
            },
          ],
          items: [
            "Service Providers: We may share information with third-party service providers who perform services on our behalf, such as website hosting, data analysis, and email services.",
            "Legal Requirements: We may disclose your information if required to do so by law or in response to valid requests by public authorities.",
            "Business Transfers: If we are involved in a merger, acquisition, or asset sale, your information may be transferred as part of that transaction.",
          ],
        },
        {
          _type: "object",
          heading: "Cookies and Tracking Technologies",
          content: [
            {
              _type: "block",
              style: "normal",
              children: [
                {
                  _type: "span",
                  text: "We may use cookies and similar tracking technologies to track activity on our website and hold certain information. Cookies are files with a small amount of data which may include an anonymous unique identifier. You can instruct your browser to refuse all cookies or to indicate when a cookie is being sent.",
                },
              ],
            },
          ],
        },
        {
          _type: "object",
          heading: "Data Security",
          content: [
            {
              _type: "block",
              style: "normal",
              children: [
                {
                  _type: "span",
                  text: "We implement appropriate technical and organizational security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the Internet or electronic storage is 100% secure, and we cannot guarantee absolute security.",
                },
              ],
            },
          ],
        },
        {
          _type: "object",
          heading: "Your Rights",
          content: [
            {
              _type: "block",
              style: "normal",
              children: [
                {
                  _type: "span",
                  text: "Under the Privacy Act 1988 (Australia), you have certain rights regarding your personal information, including:",
                },
              ],
            },
          ],
          items: [
            "The right to access your personal information",
            "The right to request correction of inaccurate or incomplete information",
            "The right to request deletion of your personal information",
            "The right to object to processing of your personal information",
            "The right to withdraw consent at any time",
          ],
        },
        {
          _type: "object",
          heading: "Children's Privacy",
          content: [
            {
              _type: "block",
              style: "normal",
              children: [
                {
                  _type: "span",
                  text: "Our website is not intended for children under the age of 18. We do not knowingly collect personal information from children. If you are a parent or guardian and believe your child has provided us with personal information, please contact us.",
                },
              ],
            },
          ],
        },
        {
          _type: "object",
          heading: "Changes to This Privacy Policy",
          content: [
            {
              _type: "block",
              style: "normal",
              children: [
                {
                  _type: "span",
                  text: "We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the \"Last Updated\" date. You are advised to review this Privacy Policy periodically for any changes.",
                },
              ],
            },
          ],
        },
        {
          _type: "object",
          heading: "Contact Us",
          content: [
            {
              _type: "block",
              style: "normal",
              children: [
                {
                  _type: "span",
                  text: "If you have any questions or concerns about this Privacy Policy or our data practices, please contact us:",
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
    console.log("Upserting Privacy Policy page documents into Sanity...");

    await Promise.all([
      client.createOrReplace(seoData),
      client.createOrReplace(bannerData),
      client.createOrReplace(contentData),
    ]);

    // eslint-disable-next-line no-console
    console.log("Privacy Policy page documents seeded successfully!");
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error("Error seeding Privacy Policy page:", error);
    process.exit(1);
  }
}

seedPrivacyPolicyPage()
  .then(() => {
    // eslint-disable-next-line no-console
    console.log("Privacy Policy page seeding completed!");
    process.exit(0);
  })
  .catch((error) => {
    // eslint-disable-next-line no-console
    console.error("Fatal error:", error);
    process.exit(1);
  });


