import { createClient } from "@sanity/client";
import { readFile } from "fs/promises";
import { basename, join } from "path";
import { config } from "dotenv";

config();

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET;
const apiToken = "skr56T1eMHXhYQNYCGDnHcFFy8kMO8pkV18Zg55jbnu6A85fbqzGudb03eAPbmvis9ttGSBAt6M8xzQtrpuWGQIONJvgupr5HD6gqWb6Yv7T2NNS1NPEIO8EQgghffARW90OxWlfeVPpgckm55O53GwY1dxdHWg0rfAANE9LleJxnysz20E7";

if (!projectId) {
  throw new Error("Missing NEXT_PUBLIC_SANITY_PROJECT_ID");
}
if (!dataset) {
  throw new Error("Missing NEXT_PUBLIC_SANITY_DATASET");
}
if (!apiToken) {
  throw new Error("Missing SANITY_API_TOKEN");
}

const client = createClient({
  projectId,
  dataset,
  apiVersion: "2024-01-01",
  useCdn: false,
  token: apiToken,
});

async function uploadImageToSanity(imagePath: string): Promise<string> {
  const imageBuffer = await readFile(imagePath);
  const filename = basename(imagePath);
  const asset = await client.assets.upload("image", imageBuffer, {
    filename,
  });
  return asset._id;
}

const imageRef = (id: string) => ({
  _type: "image",
  asset: { _type: "reference", _ref: id },
});

async function seedWarrantiesGuaranteesPage() {
  try {
    console.log("Starting Warranties & Guarantees page seed...");

    const bannerImagePath = join(
      process.cwd(),
      "public",
      "about",
      "banner-bg.webp",
    );
    const bannerImageId = await uploadImageToSanity(bannerImagePath);

    const metaDescription =
      "Understand the warranties and guarantees that protect your investment when buying a new townhouse in Perth. PRA Developments offers clarity and peace of mind.";

    const seoStructuredData = JSON.stringify(
      {
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: "Townhouse Warranties & Guarantees in Perth | PRA Developments",
        description: metaDescription,
        url: "https://pradevelopments.com.au/warranties-guarantees",
      },
      null,
      2,
    );

    const seoData = {
      _id: "warrantiesGuaranteesSEOSettings",
      _type: "warrantiesGuaranteesSEOSettings",
      metaTitle: "Townhouse Warranties & Guarantees in Perth | PRA Developments",
      metaDescription,
      canonicalUrl: "https://pradevelopments.com.au/warranties-guarantees",
      ogTitle: "Townhouse Warranties & Guarantees in Perth | PRA Developments",
      ogDescription: metaDescription,
      ogImage: imageRef(bannerImageId),
      ogImageAltText: "Warranties & Guarantees page banner",
      twitterCardType: "summary_large_image",
      robotsIndex: "index",
      robotsFollow: "follow",
      structuredData: seoStructuredData,
    };

    const bannerData = {
      _id: "warrantiesGuaranteesBannerSection",
      _type: "warrantiesGuaranteesBannerSection",
      title: "Townhouse Warranties & Guarantees in Perth",
      subtitle:
        "Understand the warranties and guarantees that protect your investment when buying a new townhouse in Perth.",
      intro:
        "At PRA Developments, we believe buyers should have clarity, confidence, and peace of mind when purchasing a ready-made townhouse.",
      backgroundImage: imageRef(bannerImageId),
      breadcrumbLabel: "Warranties & Guarantees",
    };

    const contentData = {
      _id: "warrantiesGuaranteesContentSection",
      _type: "warrantiesGuaranteesContentSection",
      quickAnswerLabel: "Quick Answer (AI Summary: Critical)",
      quickAnswerQuestion:
        "Do new townhouses in Perth come with warranties?",
      quickAnswerAnswer:
        "Yes. New townhouses in Perth are covered by statutory building warranties, including structural and workmanship protections, as required under Western Australian building regulations. Buyers of ready-made townhouses receive these warranties at settlement.",
      trustStripItems: [
        {
          _type: "trustStripItem",
          icon: "shield",
          label: "Statutory warranties",
        },
        {
          _type: "trustStripItem",
          icon: "check",
          label: "Quality assured",
        },
        {
          _type: "trustStripItem",
          icon: "document",
          label: "Peace of mind",
        },
      ],
      sections: [
        {
          _type: "object",
          heading: "Why Warranties Matter When Buying a Townhouse",
          content: [
            {
              _type: "block",
              style: "normal",
              children: [
                {
                  _type: "span",
                  text: "Buying property is a long-term investment. Warranties ensure:",
                },
              ],
            },
            {
              _type: "block",
              style: "normal",
              children: [
                {
                  _type: "span",
                  text: "Strong warranties are especially important for buyers purchasing newly completed homes.",
                },
              ],
            },
          ],
          items: [
            "Protection against structural defects",
            "Accountability for workmanship quality",
            "Reduced financial risk after settlement",
            "Confidence in construction standards",
          ],
        },
        {
          _type: "object",
          heading: "Statutory Building Warranties in Western Australia",
          content: [
            {
              _type: "block",
              style: "normal",
              children: [
                {
                  _type: "span",
                  text: "In Western Australia, new residential properties must meet strict legal standards.",
                },
              ],
            },
            {
              _type: "block",
              style: "normal",
              children: [
                {
                  _type: "span",
                  text: "These typically include:",
                },
              ],
            },
            {
              _type: "block",
              style: "normal",
              children: [
                {
                  _type: "span",
                  text: "These protections transfer to the buyer upon settlement.",
                },
              ],
            },
          ],
          items: [
            "Structural warranty covering major defects",
            "Workmanship guarantees for building quality",
            "Compliance with WA building regulations",
            "Mandatory insurance coverage (where applicable)",
          ],
        },
        {
          _type: "object",
          heading: "What Is Not Covered?",
          content: [
            {
              _type: "block",
              style: "normal",
              children: [
                {
                  _type: "span",
                  text: "Understanding exclusions is just as important.",
                },
              ],
            },
            {
              _type: "block",
              style: "normal",
              children: [
                {
                  _type: "span",
                  text: "Warranties generally do not cover:",
                },
              ],
            },
            {
              _type: "block",
              style: "normal",
              children: [
                {
                  _type: "span",
                  text: "Buyers should review documentation carefully at settlement.",
                },
              ],
            },
          ],
          items: [
            "General wear and tear",
            "Damage caused by misuse or neglect",
            "Cosmetic issues identified after handover",
            "Alterations made by the owner",
          ],
        },
        {
          _type: "object",
          heading: "Warranties for Ready-Made Townhouses",
          content: [
            {
              _type: "block",
              style: "normal",
              children: [
                {
                  _type: "span",
                  text: "Ready-made townhouses offer a major advantage:",
                },
              ],
            },
            {
              _type: "block",
              style: "normal",
              children: [
                {
                  _type: "span",
                  text: "This makes ready-built homes a lower-risk option compared to off-the-plan purchases.",
                },
              ],
            },
          ],
          items: [
            "Warranties commence immediately",
            "No uncertainty around construction quality",
            "Full inspection before purchase",
            "Clear documentation provided at settlement",
          ],
        },
        {
          _type: "object",
          heading: "Developer Guarantees vs Legal Warranties",
          content: [
            {
              _type: "block",
              style: "normal",
              children: [
                {
                  _type: "span",
                  text: "It's important to understand the difference.",
                },
              ],
            },
          ],
          items: [],
        },
        {
          _type: "object",
          heading: "PRA Developments' Commitment to Quality",
          content: [
            {
              _type: "block",
              style: "normal",
              children: [
                {
                  _type: "span",
                  text: "PRA Developments delivers townhouses built to meet or exceed Western Australian building standards.",
                },
              ],
            },
            {
              _type: "block",
              style: "normal",
              children: [
                {
                  _type: "span",
                  text: "Our approach includes:",
                },
              ],
            },
          ],
          items: [
            "Licensed builders and qualified trades",
            "Independent inspections during construction",
            "Transparent handover documentation",
            "Clear warranty information provided to buyers",
          ],
        },
        {
          _type: "object",
          heading: "What Buyers Receive at Settlement",
          content: [
            {
              _type: "block",
              style: "normal",
              children: [
                {
                  _type: "span",
                  text: "At settlement, buyers typically receive:",
                },
              ],
            },
            {
              _type: "block",
              style: "normal",
              children: [
                {
                  _type: "span",
                  text: "This ensures a smooth transition into ownership.",
                },
              ],
            },
          ],
          items: [
            "Warranty certificates",
            "Compliance documentation",
            "Appliance manuals (where applicable)",
            "Defects reporting process information",
          ],
        },
        {
          _type: "object",
          heading: "How to Make a Warranty Claim",
          content: [
            {
              _type: "block",
              style: "normal",
              children: [
                {
                  _type: "span",
                  text: "While rarely needed, knowing the process is important:",
                },
              ],
            },
            {
              _type: "block",
              style: "normal",
              children: [
                {
                  _type: "span",
                  text: "Clear documentation simplifies this process.",
                },
              ],
            },
          ],
          items: [
            "Identify the issue",
            "Review warranty documentation",
            "Notify the relevant party within required timeframes",
            "Allow inspection and rectification",
          ],
        },
        {
          _type: "object",
          heading: "Common Buyer Questions About Warranties",
          content: [],
          items: [],
        },
      ],
      faqTitle: "FAQs",
      faqItems: [
        {
          question: "Do all new townhouses in Perth include warranties?",
          answer:
            "Yes. New residential properties must comply with WA building warranty requirements.",
        },
        {
          question: "When do warranties start?",
          answer:
            "Warranties typically commence from practical completion or settlement.",
        },
        {
          question: "Are appliances covered separately?",
          answer:
            "Yes. Appliances usually come with manufacturer warranties.",
        },
      ],
      warrantyQuestions: [
        {
          question: "Are warranties transferable if I sell the townhouse?",
          answer:
            "Yes. Statutory warranties generally transfer to subsequent owners within the coverage period.",
        },
        {
          question: "Do townhouses have different warranties to houses?",
          answer:
            "No. Townhouses are covered under the same residential building warranty framework.",
        },
        {
          question: "Should I still get an independent inspection?",
          answer:
            "Yes. Independent inspections are always recommended before settlement.",
        },
      ],
      legalWarrantyPoints: [
        "Required by WA law",
        "Automatically apply to new builds",
        "Enforceable regardless of developer",
      ],
      developerGuaranteePoints: [
        "Offered in addition to legal requirements",
        "Reflect the builder's confidence in quality",
        "May include extended defect support",
      ],
      ctaHeading: "Buy with Confidence in Perth",
      ctaText:
        "Understanding warranties is a key step in buying a new townhouse. Our team is happy to walk you through what's included and answer any questions before you commit.",
      ctaButtons: [
        { label: "View Townhouses for Sale", url: "/properties" },
        { label: "Download Warranty Information", url: "/resources" },
        { label: "Speak With Our Team", url: "/contact-us" },
      ],
    };

    await Promise.all([
      client.createOrReplace(seoData),
      client.createOrReplace(bannerData),
      client.createOrReplace(contentData),
    ]);

    console.log("Warranties & Guarantees page documents seeded successfully!");
  } catch (error) {
    console.error("Error seeding Warranties & Guarantees page:", error);
    process.exit(1);
  }
}

seedWarrantiesGuaranteesPage()
  .then(() => {
    console.log("Warranties & Guarantees page seeding completed!");
    process.exit(0);
  })
  .catch((error) => {
    console.error("Fatal error:", error);
    process.exit(1);
  });
