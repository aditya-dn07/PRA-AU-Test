/**
 * Seed the "Townhouses in Perth" SEO page (slug: townhouses-in-perth).
 * Run: pnpm seed:townhouses-in-perth
 * The page is then available at /townhouses-in-perth via app/[slug]/page.tsx.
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

const SLUG = "townhouses-in-perth";
const DOC_ID = `seoPage-${SLUG}`;

function textToBlocks(text: string) {
  if (!text.trim()) return [];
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
          text,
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
  Array<{ image: { asset: { _type: "reference"; _ref: string } }; direction: string }>
  | null
> {
  const existing = await client.fetch<
    { contactUsSection?: { images?: Array<{ image?: { asset?: { _ref?: string } }; direction?: string }> } } | null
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
        asset: { _type: "reference" as const, _ref: (img.image!.asset as { _id: string })._id },
      },
      direction: img.direction || "EAST",
    }));
  return refs.length ? refs : null;
}

async function seedTownhousesInPerth() {
  console.log("Seeding Townhouses in Perth page...");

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
    const [id1, id2, id3] = await Promise.all(paths.map((p) => uploadImageToSanity(p)));
    contactImages = [
      { image: { asset: { _type: "reference", _ref: id1 } }, direction: "EAST" },
      { image: { asset: { _type: "reference", _ref: id2 } }, direction: "WEST" },
      { image: { asset: { _type: "reference", _ref: id3 } }, direction: "NORTH" },
    ];
  }

  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://pradevelopments.com.au";
  const pageUrl = `${baseUrl}/${SLUG}`;
  const metaTitle = "Townhouses in Perth | PRA Developments";
  const metaDescription =
    "Explore quality townhouse developments in Perth with PRA Developments. Modern designs, prime locations, and lasting value for buyers and investors.";

  const structuredData = JSON.stringify(
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: "Townhouses in Perth",
      description: metaDescription,
      url: pageUrl,
    },
    null,
    2
  );

  const doc = {
    _id: DOC_ID,
    _type: "seoAndOtherPages" as const,
    slug: { _type: "slug" as const, current: SLUG },
    pageVariant: "forSale" as const,
    seoSettings: {
      metaTitle,
      metaDescription,
      canonicalUrl: pageUrl,
      robotsIndex: "index",
      robotsFollow: "follow",
      twitterCardType: "summary_large_image",
      structuredData,
      keywords: [
        "Townhouses Perth",
        "Townhouses in Perth",
        "PRA Developments",
        "Perth townhouse developments",
        "New townhouses Perth",
      ],
    },
    bannerSection: {
      title: "The PRA Standard",
      heading: "Townhouses in Perth in Australia",
    },
    quickAnswerSection: {
      showSection: true,
      smallHeading: "QUICK ANSWER",
      heading: "Townhouses in Perth",
      text: "Explore quality townhouse developments in Perth with PRA Developments. Modern designs, prime locations, and lasting value for buyers and investors. Our townhouses combine low-maintenance living with practical layouts in well-connected suburbs.",
    },
    boldVisionSection: {
      heading: "Quality Townhouse Living in Perth",
      text: "PRA Developments delivers thoughtfully designed townhouses in Perth, combining modern living with practical layouts and long-term value. Whether you're a first-home buyer or investor, our townhouse developments offer low-maintenance living in prime locations across Perth.",
    },
    propertiesSection: {
      smallHeading: "Properties",
      mainHeading: "Explore Our Townhouses",
    },
    contactUsSection: {
      smallHeading: "Contact Us",
      heading:
        "Contact us today to schedule a viewing and take the first step towards your dream townhouse.",
      email: "info@pradevelopments.com.au",
      phone: "+61 8 0000 0000",
      images: contactImages,
    },
    livingInCCSection: {
      showSection: true,
      smallHeading: "LIVING IN PERTH",
      mainHeading: "Why Perth is a Great Place for Townhouse Living",
      bodyText: textToBlocks(
        "Perth offers a relaxed lifestyle with strong employment, excellent schools, and a growing demand for quality townhouse living. Our townhouse developments are positioned in established suburbs with easy access to amenities, transport, and the coast."
      ),
      displayType: "image",
      imageAlt: "Perth lifestyle and townhouse living",
    },
    whyBuySection: {
      showSection: true,
      heading: "Why Buy Townhouses in Perth",
      subHeading: "Quality, location, and value from PRA Developments",
      introText: undefined,
      cards: [],
    },
    faqSection: {
      faqType: "predefined",
      pageIdentifier: "townhouse",
    },
    getInTouchSection: {
      heading: "Get in Touch",
      description: textToBlocks(
        "Ready to find your next townhouse in Perth? Get in touch with our team to discuss available developments and schedule a viewing."
      ),
    },
    strengthsSection: {
      smallHeading: "Our Strengths & Commitments",
      mainHeading: "What Sets Us Apart",
      cards: [
        { title: "Quality Build", description: "Premium materials and craftsmanship in every townhouse.", icon: "default" },
        { title: "Prime Locations", description: "Developments in sought-after Perth suburbs.", icon: "default" },
        { title: "Transparent Process", description: "Clear communication from enquiry to settlement.", icon: "default" },
      ],
    },
  };

  // livingInCCSection.image is required when displayType is "image" – upload one or reuse
  const footerBannerPath = join(process.cwd(), "public", "footer", "banner-bg.webp");
  try {
    const livingImageId = await uploadImageToSanity(footerBannerPath);
    (doc.livingInCCSection as Record<string, unknown>).image = {
      asset: { _type: "reference", _ref: livingImageId },
    };
  } catch {
    console.warn("Could not upload Living in Perth image; add image in Sanity Studio.");
  }

  await client.createOrReplace(doc);
  console.log(`✓ Seeded page: Townhouses in Perth (/${SLUG})`);
  console.log("✅ Done. Visit /townhouses-in-perth to see the page.");
}

seedTownhousesInPerth()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });
