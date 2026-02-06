/**
 * Seed the "Belmont Investment Properties" sales page from data.
 * Slug: belmont-investment-properties (forSale page).
 * Data: data/belmont-investment-properties.json. Banner image from public folder.
 *
 * Run: pnpm seed:belmont-investment-properties
 * Then visit: http://localhost:3000/belmont-investment-properties
 */

import { createClient } from "@sanity/client";
import { config } from "dotenv";
import { readFile } from "fs/promises";
import { basename, join } from "path";

config({ path: join(process.cwd(), ".env") });
config({ path: join(process.cwd(), ".env.local") });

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
  "belmont-investment-properties.json"
);

type SeedData = {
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
    backgroundImagePath?: string;
  };
  quickAnswerSection?: {
    showSection?: boolean;
    smallHeading?: string;
    heading: string;
    text?: string;
  };
  whyTownhousesPopularitySection?: {
    showSection?: boolean;
    smallHeading?: string;
    heading: string;
    bodyText?: string;
    benefits?: string[];
    closingText?: string;
    ctaLabel?: string;
    ctaUrl?: string;
  };
  typesOfTownhousesSection?: {
    showSection?: boolean;
    smallHeading?: string;
    heading: string;
    bodyText?: string;
    imagePath?: string;
    image2Path?: string;
    items?: Array<{ title?: string; description?: string }>;
    ctaLabel?: string;
    ctaUrl?: string;
  };
  whyBuyReadyMadeSection?: {
    showSection?: boolean;
    sectionTitle?: string;
    heading: string;
    features?: Array<{
      title?: string;
      description?: string;
      imagePath?: string;
    image2Path?: string;
    }>;
  };
  townhousesForYouSection?: {
    showSection?: boolean;
    smallHeading?: string;
    heading: string;
  };
  townhousesIdealForSection?: {
    showSection?: boolean;
    smallHeading?: string;
    mainHeading: string;
    bodyText?: string;
    cards?: Array<{
      title: string;
      description: string;
      icon?: string;
    }>;
  };
  howWeWorkSection?: {
    showSection?: boolean;
    sectionLabel?: string;
    heading: string;
    steps?: Array<{ title: string; description: string }>;
  };
  whatMakesPRADifferentSection?: {
    showSection?: boolean;
    smallHeading?: string;
    mainHeading: string;
    bodyText?: string;
    cards?: Array<{
      title: string;
      description: string;
      icon?: string;
    }>;
  };
  livingInCCSection?: {
    showSection?: boolean;
    smallHeading?: string;
    mainHeading: string;
    bodyText?: string;
    listItems?: string[];
    closingText?: string;
    displayType?: "image" | "map";
    imagePath?: string;
    image2Path?: string;
    imageAlt?: string;
    mapIframeUrl?: string;
  };
  contactUsSection?: {
    smallHeading?: string;
    heading?: string;
    email?: string;
    phone?: string;
  };
  faqSection?: {
    faqType?: "predefined" | "custom";
    customTitle?: string;
    customQuestions?: Array<{
      id: number;
      question: string;
      answer: string;
    }>;
  };
  getInTouchSection?: {
    heading?: string;
    description?: string;
  };
};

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

async function seedBelmontInvestmentProperties() {
  console.log(
    "Loading data from data/belmont-investment-properties.json..."
  );
  const raw = await readFile(DATA_PATH, "utf-8");
  const data: SeedData = JSON.parse(raw);

  const slug = data.slug?.trim() || "belmont-investment-properties";
  const docId = `seoPage-${slug}`;

  console.log(`Seeding sales page with slug: "${slug}" (pageVariant: forSale)`);

  let bannerImageRef:
    | { _type: "image"; asset: { _type: "reference"; _ref: string } }
    | undefined;
  const imagePath = data.bannerSection?.backgroundImagePath;
  if (imagePath) {
    const fullPath = join(process.cwd(), "public", imagePath);
    try {
      console.log("Uploading banner image from public/", imagePath);
      const assetId = await uploadImageToSanity(fullPath);
      bannerImageRef = {
        _type: "image",
        asset: { _type: "reference", _ref: assetId },
      };
    } catch (err) {
      console.warn("Could not upload banner image, using default in app:", err);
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

  type ReadyMadeFeature = {
    _type: "object";
    _key: string;
    title: string;
    description: string;
    image?: { _type: "image"; asset: { _type: "reference"; _ref: string } };
  };
  let typesOfTownhousesPayload:
    | {
        showSection: boolean;
        smallHeading: string;
        heading: string;
        bodyText: string;
        image?: {
          _type: "image";
          asset: { _type: "reference"; _ref: string };
        };
        items: Array<{ title?: string; description?: string }>;
        ctaLabel: string;
        ctaUrl: string;
      }
    | undefined;
  if (data.typesOfTownhousesSection) {
    const sec = data.typesOfTownhousesSection;
    let typesImageRef:
      | {
          _type: "image";
          asset: { _type: "reference"; _ref: string };
        }
      | undefined;
    if (sec.imagePath) {
      const fullPath = join(process.cwd(), "public", sec.imagePath);
      try {
        const assetId = await uploadImageToSanity(fullPath);
        typesImageRef = {
          _type: "image",
          asset: { _type: "reference", _ref: assetId },
        };
      } catch {
        // optional image
      }
    }
    typesOfTownhousesPayload = {
      showSection: sec.showSection ?? true,
      smallHeading: sec.smallHeading ?? "TYPES",
      heading: sec.heading,
      bodyText: sec.bodyText ?? "",
      ...(typesImageRef && { image: typesImageRef }),
      items: sec.items ?? [],
      ctaLabel: sec.ctaLabel ?? "INQUIRE NOW",
      ctaUrl: sec.ctaUrl ?? "/contact-us",
    };
  }

  let whyBuyReadyMadePayload:
    | {
        showSection: boolean;
        sectionTitle: string;
        heading: string;
        features: ReadyMadeFeature[];
      }
    | undefined;
  if (data.whyBuyReadyMadeSection?.heading) {
    const sec = data.whyBuyReadyMadeSection;
    const features: ReadyMadeFeature[] = [];
    for (let i = 0; i < (sec.features?.length ?? 0); i++) {
      const f = sec.features![i];
      let imageRef:
        | {
            _type: "image";
            asset: { _type: "reference"; _ref: string };
          }
        | undefined;
      if (f.imagePath) {
        const fullPath = join(process.cwd(), "public", f.imagePath);
        try {
          const assetId = await uploadImageToSanity(fullPath);
          imageRef = {
            _type: "image",
            asset: { _type: "reference", _ref: assetId },
          };
        } catch {
          // optional per-feature image
        }
      }
      features.push({
        _type: "object",
        _key: `ready-made-${i}`,
        title: f.title ?? "",
        description: f.description ?? "",
        ...(imageRef && { image: imageRef }),
      });
    }
    whyBuyReadyMadePayload = {
      showSection: sec.showSection ?? true,
      sectionTitle: sec.sectionTitle ?? "WHY READY-MADE",
      heading: sec.heading,
      bodyText: sec.bodyText,
      features,
    };
  }

  let livingInCCPayload:
    | {
        livingInCCSection: {
          showSection: boolean;
          smallHeading: string;
          mainHeading: string;
          bodyText: {
            _type: string;
            _key: string;
            style: string;
            markDefs: unknown[];
            children: unknown[];
          }[];
          listItems: string[];
          closingText: string;
          displayType: string;
          image?: {
            _type: "image";
            asset: { _type: "reference"; _ref: string };
          };
          imageAlt: string;
          mapIframeUrl?: string;
        };
      }
    | undefined;
  if (data.livingInCCSection?.mainHeading) {
    const sec = data.livingInCCSection;
    let livingInCCImageRef:
      | {
          _type: "image";
          asset: { _type: "reference"; _ref: string };
        }
      | undefined;
    let livingInCCImage2Ref:
      | { _type: "image"; asset: { _type: "reference"; _ref: string } }
      | undefined;
    if (sec.displayType !== "map" && sec.imagePath) {
      const fullPath = join(process.cwd(), "public", sec.imagePath);
      try {
        console.log(
          "Uploading Living in Belmont image from public/",
          sec.imagePath
        );
        const assetId = await uploadImageToSanity(fullPath);
        livingInCCImageRef = {
          _type: "image",
          asset: { _type: "reference", _ref: assetId },
        };
      } catch (err) {
        console.warn("Could not upload Living in Belmont image:", err);
      }
    }
    if (sec.displayType !== "map" && sec.image2Path) {
      const fullPath2 = join(process.cwd(), "public", sec.image2Path);
      try {
        console.log(
          "Uploading Living in Belmont image 2 from public/",
          sec.image2Path
        );
        const assetId2 = await uploadImageToSanity(fullPath2);
        livingInCCImage2Ref = {
          _type: "image",
          asset: { _type: "reference", _ref: assetId2 },
        };
      } catch (err) {
        console.warn("Could not upload Living in Belmont image 2:", err);
      }
    }
    livingInCCPayload = {
      livingInCCSection: {
        showSection: sec.showSection ?? true,
        smallHeading: sec.smallHeading ?? "LIVING IN BELMONT",
        mainHeading: sec.mainHeading,
        bodyText: textToBlocks(sec.bodyText ?? ""),
        listItems: sec.listItems ?? [],
        closingText: sec.closingText ?? "",
        displayType: sec.displayType ?? "image",
        ...(livingInCCImageRef && { image: livingInCCImageRef }),
        ...(livingInCCImage2Ref && { image2: livingInCCImage2Ref }),
        imageAlt: sec.imageAlt ?? "Location image",
        ...(sec.displayType === "map" &&
          sec.mapIframeUrl && { mapIframeUrl: sec.mapIframeUrl }),
      },
    };
  }

  const payload = {
    _id: docId,
    _type: "seoAndOtherPages" as const,
    slug: { _type: "slug" as const, current: slug },
    pageVariant: data.pageVariant || "forSale",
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
      ...(bannerImageRef && { backgroundImage: bannerImageRef }),
    },
    ...(data.quickAnswerSection?.heading && {
      quickAnswerSection: {
        showSection: data.quickAnswerSection.showSection ?? true,
        smallHeading: data.quickAnswerSection.smallHeading ?? "QUICK ANSWER",
        heading: data.quickAnswerSection.heading,
        text: data.quickAnswerSection.text ?? "",
      },
    }),
    ...(data.whyTownhousesPopularitySection && {
      whyTownhousesPopularitySection: {
        showSection:
          data.whyTownhousesPopularitySection.showSection ?? true,
        smallHeading:
          data.whyTownhousesPopularitySection.smallHeading ?? "WHY TOWNHOUSES",
        heading: data.whyTownhousesPopularitySection.heading,
        bodyText: data.whyTownhousesPopularitySection.bodyText ?? "",
        benefits: data.whyTownhousesPopularitySection.benefits ?? [],
        closingText: data.whyTownhousesPopularitySection.closingText ?? "",
        ctaLabel:
          data.whyTownhousesPopularitySection.ctaLabel ?? "EXPLORE RESIDENCES",
        ctaUrl:
          data.whyTownhousesPopularitySection.ctaUrl ?? "/properties",
      },
    }),
    ...(typesOfTownhousesPayload && {
      typesOfTownhousesSection: typesOfTownhousesPayload,
    }),
    ...(whyBuyReadyMadePayload && {
      whyBuyReadyMadeSection: whyBuyReadyMadePayload,
    }),
    ...(data.townhousesForYouSection?.heading && {
      townhousesForYouSection: {
        showSection: data.townhousesForYouSection.showSection ?? true,
        smallHeading:
          data.townhousesForYouSection.smallHeading ?? "TOWNHOUSES FOR YOU",
        heading: data.townhousesForYouSection.heading,
        propertyRefs: [],
      },
    }),
    ...(data.townhousesIdealForSection?.mainHeading && {
      townhousesIdealForSection: {
        showSection: data.townhousesIdealForSection.showSection ?? true,
        smallHeading:
          data.townhousesIdealForSection.smallHeading ?? "WHO THEY'RE FOR",
        mainHeading: data.townhousesIdealForSection.mainHeading,
        bodyText: data.townhousesIdealForSection.bodyText ?? "",
        cards: data.townhousesIdealForSection.cards ?? [],
      },
    }),
    ...(data.howWeWorkSection?.heading && {
      howWeWorkSection: {
        showSection: data.howWeWorkSection.showSection ?? true,
        sectionLabel: data.howWeWorkSection.sectionLabel ?? "HOW WE WORK",
        heading: data.howWeWorkSection.heading,
        steps: data.howWeWorkSection.steps ?? [],
      },
    }),
    ...(data.whatMakesPRADifferentSection?.mainHeading && {
      whatMakesPRADifferentSection: {
        showSection: data.whatMakesPRADifferentSection.showSection ?? true,
        smallHeading:
          data.whatMakesPRADifferentSection.smallHeading ??
          "BUILDING DREAMS, ONE HOME AT A TIME",
        mainHeading: data.whatMakesPRADifferentSection.mainHeading,
        bodyText: data.whatMakesPRADifferentSection.bodyText ?? "",
        cards: data.whatMakesPRADifferentSection.cards ?? [],
      },
    }),
    ...livingInCCPayload,
    ...(data.contactUsSection && {
      contactUsSection: {
        smallHeading: data.contactUsSection.smallHeading,
        heading: data.contactUsSection.heading,
        email: data.contactUsSection.email,
        phone: data.contactUsSection.phone,
      },
    }),
    ...(data.faqSection && {
      faqSection: {
        faqType: data.faqSection.faqType ?? "custom",
        customTitle: data.faqSection.customTitle,
        customQuestions: data.faqSection.customQuestions ?? [],
      },
    }),
    ...(data.getInTouchSection && {
      getInTouchSection: {
        heading: data.getInTouchSection.heading,
        description:
          typeof data.getInTouchSection.description === "string"
            ? textToBlocks(data.getInTouchSection.description)
            : data.getInTouchSection.description,
      },
    }),
  };

  console.log("Upserting document into Sanity...");
  await client.createOrReplace(payload);
  console.log("Belmont Investment Properties page seeded successfully.");
  console.log("Visit:", pageUrl);
}

seedBelmontInvestmentProperties()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error("Fatal error:", err);
    process.exit(1);
  });
