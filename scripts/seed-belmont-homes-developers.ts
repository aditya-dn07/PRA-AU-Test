/**
 * Seed the "Belmont Homes Developers" page from data/belmont-homes-developers.json.
 * Writes content to Sanity. The app serves /belmont-homes-developers using data from Sanity.
 *
 * Run: pnpm seed:belmont-homes-developers
 * Then visit: http://localhost:3000/belmont-homes-developers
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
  "belmont-homes-developers.json"
);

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

type SourceData = {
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
  };
  quickAnswerSection?: {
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
    heading?: string;
    bodyText?: string;
  };
  boldVisionSection?: { heading?: string; text?: string };
  homeownersInvestorsSection?: {
    title?: string;
    homeownersTitle?: string;
    homeownersPoints?: string[];
    investorsTitle?: string;
    investorsPoints?: string[];
  };
  offPlanConfidenceSection?: {
    title?: string;
    content?: string;
    imageFilename?: string;
  };
  buyingProcessSection?: {
    title?: string;
    subtitle?: string;
    steps?: Array<{ title: string; description: string }>;
  };
  finalCtaSection?: {
    title?: string;
    content?: string;
  };
  faqSection?:
    | { faqType: "predefined"; pageIdentifier: string }
    | {
        faqType: "custom";
        customTitle: string;
        customQuestions: Array<{ question: string; answer: string }>;
      };
};

async function seedBelmontHomesDevelopers() {
  console.log(
    "Loading data from data/belmont-homes-developers.json..."
  );
  const raw = await readFile(DATA_PATH, "utf-8");
  const data: SourceData = JSON.parse(raw);

  const slug = data.slug?.trim() || "belmont-homes-developers";

  const existingPage = await client.fetch<{ _id: string } | null>(
    `*[_type == "seoAndOtherPages" && slug.current == $slug][0]{ _id }`,
    { slug }
  );
  const docId = existingPage?._id ?? `seoPage-${slug}`;

  console.log(`Seeding page with slug: "${slug}" (ID: ${docId})`);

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

  const faqSectionData = data.faqSection?.faqType === "custom"
    ? {
        faqType: "custom" as const,
        customTitle: data.faqSection.customTitle,
        customQuestions: data.faqSection.customQuestions?.map((q, i) => ({
          _key: `q-${i}`,
          question: q.question,
          answer: q.answer,
        })) ?? [],
      }
    : data.faqSection?.faqType === "predefined"
      ? {
          faqType: "predefined" as const,
          pageIdentifier: data.faqSection.pageIdentifier,
        }
      : {
          faqType: "custom" as const,
          customTitle: "Frequently Asked Questions",
          customQuestions: [],
        };

  const homeowners = data.homeownersInvestorsSection;
  const offPlan = data.offPlanConfidenceSection;
  const defaultListItems = [
    "Fixed‑price contracts",
    "Clear construction timelines",
    "Australian‑standard warranties",
    "Proven delivery track record",
    "Full plans and approvals shared upfront",
  ];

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
      title: data.bannerSection.title ?? "The PRA Standard",
      heading: data.bannerSection.heading,
      subheading: data.bannerSection.subheading,
      trustSignals: data.bannerSection.trustSignals,
    },
    ...(data.quickAnswerSection && {
      quickAnswerSection: {
        showSection: true,
        smallHeading: "QUICK ANSWER",
        heading: data.quickAnswerSection.heading,
        text: data.quickAnswerSection.text,
      },
    }),
    ...(data.whyTownhousesSection && {
      whyTownhousesSection: {
        showSection: data.whyTownhousesSection.showSection !== false,
        smallHeading:
          data.whyTownhousesSection.smallHeading || "WHY NEW HOMES",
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
          data.buildingFeaturesSection.sectionTitle ||
          "OUR DEVELOPMENT PHILOSOPHY IN BELMONT",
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
        showSection: true,
        smallHeading: "PROPERTIES FOR YOU",
        heading:
          data.currentTownhouseDevelopmentsSection.heading ||
          "Properties For You",
        bodyText: data.currentTownhouseDevelopmentsSection.bodyText,
      },
    }),
    boldVisionSection: data.boldVisionSection
      ? {
          heading: data.boldVisionSection.heading,
          text: data.boldVisionSection.text,
        }
      : {
          heading: "Speak With Our Turnkey Homes Team",
          text: "Our team provides clear guidance on current and upcoming turnkey opportunities in Belmont and surrounding areas.",
        },
    propertiesSection: { smallHeading: "Properties", mainHeading: "Explore Our Properties" },
    contactUsSection: {
      smallHeading: "Contact Us",
      heading: "Contact us to book a visit.",
      email: "paiman@pradevelopments.com.au",
      phone: "+61 424 715 722",
      images: contactImages,
    },
    ...(homeowners && {
      homeownersInvestorsSection: {
        showSection: true,
        leftHeading: homeowners.homeownersTitle || "First-Home Buyers",
        leftSubheading: "Townhouses for first-time buyers",
        leftBody: homeowners.homeownersPoints?.join("\n\n") || "",
        rightHeading: homeowners.investorsTitle || "Property Investors",
        rightSubheading: "Designed for investment performance",
        rightBody: homeowners.investorsPoints?.join("\n\n") || "",
      },
    }),
    ...(offPlan && {
      offPlanConfidenceSection: {
        showSection: true,
        smallHeading: "OFF‑THE‑PLAN CONFIDENCE",
        heading:
          offPlan.title ||
          "Buying an Off‑the‑Plan Townhouse in Perth — With Confidence",
        bodyText: offPlan.content || "",
        listTitle: "How We Reduce Risk:",
        listItems: defaultListItems,
        ctaLabel: "INQUIRE NOW",
        ctaUrl: "/contact-us",
      },
    }),
    ...(data.buyingProcessSection && {
      buyingProcessSection: {
        showSection: true,
        sectionLabel:
          data.buyingProcessSection.subtitle || "THE TURNKEY BUYING PROCESS",
        heading:
          data.buyingProcessSection.title ||
          "The Turnkey Buying Process Explained",
        steps: data.buyingProcessSection.steps ?? [],
      },
    }),
    ...(data.finalCtaSection && {
      finalCtaSection: {
        showSection: true,
        heading:
          data.finalCtaSection.title ||
          "Start Your Turnkey Home Journey in Belmont",
        content:
          data.finalCtaSection.content ||
          "If you are seeking reliable turnkey homes developers Belmont buyers and investors trust, contact PRA today.",
        primaryCtaText: "👉 View Available Townhouses",
        primaryCtaLink: "#properties-section",
        secondaryCtaText: "👉 Contact PRA Developments",
        secondaryCtaLink: "/contact-us",
      },
    }),
    faqSection: faqSectionData,
  };

  const offPlanImageFile =
    offPlan?.imageFilename || "house1.webp";
  if (doc.offPlanConfidenceSection) {
    const offPlanImagePath = join(
      process.cwd(),
      "public",
      "homepage",
      "featuredproperties",
      offPlanImageFile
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

seedBelmontHomesDevelopers()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });
