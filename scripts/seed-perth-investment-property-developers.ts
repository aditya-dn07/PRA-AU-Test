/**
 * Seed the "Perth Investment Property Developers" page from data/perth-investment-property-developers.json.
 * Writes content to Sanity. The app serves /perth-investment-property-developers using data from Sanity.
 *
 * Run: pnpm seed:perth-investment-property-developers
 * Then visit: http://localhost:3000/perth-investment-property-developers
 */

import { createClient } from "@sanity/client";
import { config } from "dotenv";
import { readFile } from "fs/promises";
import { basename, join } from "path";

config();

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET;
const apiToken = process.env.SANITY_API_TOKEN;

if (!projectId || !dataset || !apiToken) {
  throw new Error(
    "Missing NEXT_PUBLIC_SANITY_PROJECT_ID, NEXT_PUBLIC_SANITY_DATASET, or SANITY_API_TOKEN"
  );
}

const client = createClient({
  projectId,
  dataset,
  apiVersion: "2024-01-01",
  useCdn: false,
  token: apiToken,
});

const DATA_PATH = join(
  process.cwd(),
  "data",
  "perth-investment-property-developers.json"
);

function textToBlocks(text: string) {
  if (!text || !String(text).trim()) return [];
  return [
    {
      _type: "block" as const,
      _key: "block-0",
      style: "normal",
      markDefs: [],
      children: [
        {
          _type: "span" as const,
          _key: "span-0",
          text: String(text).trim(),
          marks: [],
        },
      ],
    },
  ];
}

async function uploadImageToSanity(imagePath: string): Promise<string> {
  const imageBuffer = await readFile(imagePath);
  const filename = basename(imagePath);
  const asset = await client.assets.upload("image", imageBuffer, {
    filename,
  });
  return asset._id;
}

async function getContactImagesFromExistingPage(): Promise<
  Array<{
    image: { asset: { _type: "reference"; _ref: string } };
    direction: string;
  }>
  | null
> {
  const existing = await client.fetch<
    {
      contactUsSection?: {
        images?: Array<{
          image?: { asset?: { _id?: string } };
          direction?: string;
        }>;
      };
    } | null
  >(
    `*[_type == "seoAndOtherPages" && defined(contactUsSection.images)][0]{
      contactUsSection{ images[]{ image{ asset->{ _id } }, direction } }
    }`
  );
  const images = existing?.contactUsSection?.images;
  if (!images?.length) return null;
  const refs = images
    .filter((img) => img.image?.asset?._id)
    .map((img) => ({
      image: {
        asset: {
          _type: "reference" as const,
          _ref: (img.image!.asset as { _id: string })._id,
        },
      },
      direction: img.direction || "EAST",
    }));
  return refs.length ? refs : null;
}

type DummyData = {
  slug: string;
  pageVariant: "developer" | "forSale";
  seoSettings: {
    metaTitle: string;
    metaDescription: string;
    keywords?: string[];
  };
  bannerSection: {
    title?: string;
    heading: string;
    subheading?: string;
    trustSignals?: string[];
    breadcrumbLabel?: string;
  };
  quickAnswerSection?: {
    showSection?: boolean;
    smallHeading?: string;
    heading?: string;
    text?: string;
  };
  whyTownhousesSection?: {
    showSection?: boolean;
    smallHeading?: string;
    heading?: string;
    bodyText?: string;
    benefitsLabel?: string;
    benefits?: string[];
    closingText?: string;
  };
  buildingFeaturesSection?: {
    showSection?: boolean;
    sectionTitle?: string;
    heading?: string;
    subtitle?: string;
    features?: Array<{
      title: string;
      description: string;
      imageFilename: string;
    }>;
  };
  currentTownhouseDevelopmentsSection?: {
    showSection?: boolean;
    smallHeading?: string;
    heading?: string;
    bodyText?: string;
  };
  boldVisionSection: { heading: string; text: string };
  propertiesSection: { smallHeading?: string; mainHeading?: string };
  contactUsSection: {
    smallHeading?: string;
    heading: string;
    email: string;
    phone: string;
  };
  homeownersInvestorsSection?: {
    showSection?: boolean;
    leftHeading?: string;
    leftSubheading?: string;
    leftBody?: string;
    rightHeading?: string;
    rightSubheading?: string;
    rightBody?: string;
  };
  offPlanConfidenceSection?: {
    showSection?: boolean;
    smallHeading?: string;
    heading?: string;
    bodyText?: string;
    listTitle?: string;
    listItems?: string[];
    ctaLabel?: string;
    ctaUrl?: string;
    imageFilename?: string;
    imageAlt?: string;
  };
  buyingProcessSection?: {
    showSection?: boolean;
    sectionLabel?: string;
    heading?: string;
    steps?: Array<{ title: string; description: string }>;
  };
  finalCtaSection?: {
    showSection?: boolean;
    heading?: string;
    content?: string;
    primaryCtaText?: string;
    primaryCtaLink?: string;
    secondaryCtaText?: string;
    secondaryCtaLink?: string;
  };
  livingInCCSection: {
    showSection?: boolean;
    smallHeading: string;
    mainHeading: string;
    bodyText: string;
    displayType?: "image" | "map";
    imageAlt?: string;
  };
  whyBuySection: {
    showSection?: boolean;
    heading: string;
    subHeading?: string;
    cards?: unknown[];
  };
  faqSection:
    | { faqType: "predefined"; pageIdentifier: string }
    | {
        faqType: "custom";
        customTitle: string;
        customQuestions: Array<{
          id: number;
          question: string;
          answer: string;
        }>;
      };
  getInTouchSection?: { heading: string; description: string };
};

async function seedPerthInvestmentPropertyDevelopers() {
  console.log(
    "Loading data from data/perth-investment-property-developers.json..."
  );
  const raw = await readFile(DATA_PATH, "utf-8");
  const data: DummyData = JSON.parse(raw);

  const slug = data.slug?.trim() || "perth-investment-property-developers";
  const docId = `seoPage-${slug}`;

  console.log(`Seeding page with slug: "${slug}"`);

  let contactImages: Array<{
    image: { asset: { _type: "reference"; _ref: string } };
    direction: string;
  }>;

  const existingContactImages = await getContactImagesFromExistingPage();
  if (existingContactImages?.length) {
    console.log("Reusing contact images from existing SEO page.");
    contactImages = existingContactImages;
  } else {
    console.log("Uploading contact images from public/homepage/contactus...");
    const contactPath = join(process.cwd(), "public", "homepage", "contactus");
    const paths = [
      join(contactPath, "1.webp"),
      join(contactPath, "2.webp"),
      join(contactPath, "3.webp"),
    ];
    const [id1, id2, id3] = await Promise.all(
      paths.map((p) => uploadImageToSanity(p))
    );
    contactImages = [
      {
        image: { asset: { _type: "reference", _ref: id1 } },
        direction: "EAST",
      },
      {
        image: { asset: { _type: "reference", _ref: id2 } },
        direction: "WEST",
      },
      {
        image: { asset: { _type: "reference", _ref: id3 } },
        direction: "NORTH",
      },
    ];
  }

  const buildingFeaturesImages: string[] = [];
  if (data.buildingFeaturesSection?.features) {
    const sectionPath = join(process.cwd(), "public", "heiglight_section");
    for (const f of data.buildingFeaturesSection.features) {
      const imagePath = join(sectionPath, f.imageFilename);
      try {
        const assetId = await uploadImageToSanity(imagePath);
        buildingFeaturesImages.push(assetId);
      } catch {
        buildingFeaturesImages.push("");
      }
    }
  }

  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL || "https://pradevelopments.com.au";
  const pageUrl = `${baseUrl}/${slug}`;

  const structuredData = JSON.stringify(
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: data.seoSettings.metaTitle,
      description: data.seoSettings.metaDescription,
      url: pageUrl,
    },
    null,
    2
  );

  const faqSectionData =
    data.faqSection.faqType === "custom"
      ? {
          faqType: "custom" as const,
          customTitle: data.faqSection.customTitle,
          customQuestions: data.faqSection.customQuestions,
        }
      : {
          faqType: "predefined" as const,
          pageIdentifier: data.faqSection.pageIdentifier,
        };

  const doc: Record<string, unknown> = {
    _id: docId,
    _type: "seoAndOtherPages",
    slug: { _type: "slug", current: slug },
    pageVariant: data.pageVariant || "developer",
    seoSettings: {
      metaTitle: data.seoSettings.metaTitle,
      metaDescription: data.seoSettings.metaDescription,
      canonicalUrl: pageUrl,
      robotsIndex: "index",
      robotsFollow: "follow",
      twitterCardType: "summary_large_image",
      structuredData,
      keywords: data.seoSettings.keywords || [],
    },
    bannerSection: {
      title: data.bannerSection.title ?? "",
      heading: data.bannerSection.heading,
      subheading: data.bannerSection.subheading,
      trustSignals: data.bannerSection.trustSignals,
      breadcrumbLabel: data.bannerSection.breadcrumbLabel,
    },
    ...(data.quickAnswerSection && {
      quickAnswerSection: {
        showSection: data.quickAnswerSection.showSection !== false,
        smallHeading: data.quickAnswerSection.smallHeading || "QUICK ANSWER",
        heading: data.quickAnswerSection.heading,
        text: data.quickAnswerSection.text,
      },
    }),
    ...(data.whyTownhousesSection && {
      whyTownhousesSection: {
        showSection: data.whyTownhousesSection.showSection !== false,
        smallHeading:
          data.whyTownhousesSection.smallHeading || "WHY TOWNHOUSES",
        heading: data.whyTownhousesSection.heading,
        bodyText: data.whyTownhousesSection.bodyText,
        benefitsLabel: data.whyTownhousesSection.benefitsLabel,
        benefits: data.whyTownhousesSection.benefits || [],
        closingText: data.whyTownhousesSection.closingText,
      },
    }),
    ...(data.buildingFeaturesSection && {
      buildingFeaturesSection: {
        showSection: data.buildingFeaturesSection.showSection !== false,
        sectionTitle:
          data.buildingFeaturesSection.sectionTitle || "BUILDING FEATURES",
        heading: data.buildingFeaturesSection.heading,
        subtitle: data.buildingFeaturesSection.subtitle,
        features: data.buildingFeaturesSection.features?.map((f, i) => {
          const base: Record<string, unknown> = {
            _type: "object",
            _key: `feature-${i}`,
            title: f.title,
            description: f.description ?? "",
          };
          if (buildingFeaturesImages[i]) {
            base.image = {
              _type: "image",
              asset: { _type: "reference", _ref: buildingFeaturesImages[i] },
            };
          }
          return base;
        }),
      },
    }),
    ...(data.currentTownhouseDevelopmentsSection && {
      currentTownhouseDevelopmentsSection: {
        showSection:
          data.currentTownhouseDevelopmentsSection.showSection !== false,
        smallHeading:
          data.currentTownhouseDevelopmentsSection.smallHeading ||
          "PROPERTIES FOR YOU",
        heading:
          data.currentTownhouseDevelopmentsSection.heading ||
          "Properties Listings",
        bodyText: data.currentTownhouseDevelopmentsSection.bodyText,
      },
    }),
    boldVisionSection: data.boldVisionSection,
    propertiesSection: data.propertiesSection,
    contactUsSection: {
      ...data.contactUsSection,
      images: contactImages,
    },
    ...(data.homeownersInvestorsSection && {
      homeownersInvestorsSection: {
        showSection:
          data.homeownersInvestorsSection.showSection !== false,
        leftHeading: data.homeownersInvestorsSection.leftHeading,
        leftSubheading: data.homeownersInvestorsSection.leftSubheading,
        leftBody: data.homeownersInvestorsSection.leftBody,
        rightHeading: data.homeownersInvestorsSection.rightHeading,
        rightSubheading: data.homeownersInvestorsSection.rightSubheading,
        rightBody: data.homeownersInvestorsSection.rightBody,
      },
    }),
    ...(data.offPlanConfidenceSection && {
      offPlanConfidenceSection: {
        showSection:
          data.offPlanConfidenceSection.showSection !== false,
        smallHeading: data.offPlanConfidenceSection.smallHeading,
        heading: data.offPlanConfidenceSection.heading,
        bodyText: data.offPlanConfidenceSection.bodyText,
        listTitle: data.offPlanConfidenceSection.listTitle,
        listItems: data.offPlanConfidenceSection.listItems ?? [],
        ctaLabel: data.offPlanConfidenceSection.ctaLabel,
        ctaUrl: data.offPlanConfidenceSection.ctaUrl,
        imageAlt: data.offPlanConfidenceSection.imageAlt,
      },
    }),
    ...(data.buyingProcessSection && {
      buyingProcessSection: {
        showSection: data.buyingProcessSection.showSection !== false,
        sectionLabel: data.buyingProcessSection.sectionLabel,
        heading: data.buyingProcessSection.heading,
        steps: data.buyingProcessSection.steps ?? [],
      },
    }),
    ...(data.finalCtaSection && {
      finalCtaSection: {
        showSection: data.finalCtaSection.showSection !== false,
        heading: data.finalCtaSection.heading,
        content: data.finalCtaSection.content,
        primaryCtaText: data.finalCtaSection.primaryCtaText,
        primaryCtaLink: data.finalCtaSection.primaryCtaLink,
        secondaryCtaText: data.finalCtaSection.secondaryCtaText,
        secondaryCtaLink: data.finalCtaSection.secondaryCtaLink,
      },
    }),
    livingInCCSection: {
      showSection: data.livingInCCSection.showSection !== false,
      smallHeading: data.livingInCCSection.smallHeading,
      mainHeading: data.livingInCCSection.mainHeading,
      bodyText: textToBlocks(data.livingInCCSection.bodyText),
      displayType: data.livingInCCSection.displayType || "image",
      imageAlt: data.livingInCCSection.imageAlt,
    },
    whyBuySection: {
      showSection: data.whyBuySection.showSection !== false,
      heading: data.whyBuySection.heading,
      subHeading: data.whyBuySection.subHeading,
      cards: data.whyBuySection.cards || [],
    },
    faqSection: faqSectionData,
  };

  const footerBannerPath = join(
    process.cwd(),
    "public",
    "footer",
    "banner-bg.webp"
  );
  try {
    const livingImageId = await uploadImageToSanity(footerBannerPath);
    (doc.livingInCCSection as Record<string, unknown>).image = {
      asset: { _type: "reference", _ref: livingImageId },
    };
  } catch {
    console.warn(
      "Could not upload Living in Perth image; add image in Sanity Studio."
    );
  }

  if (
    data.offPlanConfidenceSection?.imageFilename &&
    doc.offPlanConfidenceSection
  ) {
    const offPlanImagePath = join(
      process.cwd(),
      "public",
      "homepage",
      "featuredproperties",
      data.offPlanConfidenceSection.imageFilename
    );
    try {
      const offPlanImageId = await uploadImageToSanity(offPlanImagePath);
      (doc.offPlanConfidenceSection as Record<string, unknown>).image = {
        asset: { _type: "reference", _ref: offPlanImageId },
      };
    } catch {
      console.warn(
        "Could not upload Off-the-Plan Confidence image; add image in Sanity Studio."
      );
    }
  }

  await client.createOrReplace(doc);
  console.log(`✓ Seeded: "${data.bannerSection.heading}"`);
  console.log(`  Slug (from Sanity): /${slug}`);
  console.log(`  Visit: http://localhost:3000/${slug}`);
  console.log("✅ Done. Page content is driven by Sanity.");
}

seedPerthInvestmentPropertyDevelopers()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });
