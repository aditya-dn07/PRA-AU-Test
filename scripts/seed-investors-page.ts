import { createClient } from "@sanity/client";
import { readFile } from "fs/promises";
import { basename, join } from "path";
import { config } from "dotenv";

config();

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
  const imageBuffer = await readFile(imagePath);
  const filename = basename(imagePath);
  const asset = await client.assets.upload("image", imageBuffer, {
    filename,
  });
  return asset._id;
}

/** Upload image from public/ if file exists; return null otherwise */
async function uploadImageIfExists(
  relativePath: string,
): Promise<string | null> {
  const fullPath = join(process.cwd(), "public", relativePath);
  try {
    return await uploadImageToSanity(fullPath);
  } catch (err) {
    console.warn(`Skipping image ${relativePath}: file not found or upload failed`);
    return null;
  }
}

async function seedInvestorsPage() {
  try {
    console.log("Starting Investors page seed...");

    // Use existing images from public/ (hero.webp exists; hero-bg.webp does not)
    const bannerImageId = await uploadImageIfExists("homepage/hero.webp");
    if (!bannerImageId) {
      throw new Error(
        "Banner image required: add public/homepage/hero.webp or another image and update the path in this script.",
      );
    }

    const imageRef = (id: string) => ({
      _type: "image",
      asset: {
        _type: "reference",
        _ref: id,
      },
    });

    const metaDescription =
      "Invest in PRA Developments – property development opportunities for investors in Perth, Australia. Explore off-plan and townhouse investments.";

    const seoStructuredData = JSON.stringify(
      {
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: "Investors | PRA Developments",
        description: metaDescription,
        url: "https://pradevelopments.com.au/investors",
      },
      null,
      2,
    );

    const seoData = {
      _id: "investorsSEOSettings",
      _type: "investorsSEOSettings",
      metaTitle: "Investors | PRA Developments",
      metaDescription,
      canonicalUrl: "https://pradevelopments.com.au/investors",
      ogTitle: "Investors | PRA Developments",
      ogDescription: metaDescription,
      ogImage: imageRef(bannerImageId),
      ogImageAltText: "PRA Developments Investors Page Banner",
      twitterCardType: "summary_large_image",
      robotsIndex: "index",
      robotsFollow: "follow",
      structuredData: seoStructuredData,
    };

    const bannerData = {
      _id: "investorsBannerSection",
      _type: "investorsBannerSection",
      title: "Investors",
      backgroundImage: imageRef(bannerImageId),
      breadcrumbLabel: "Investors",
    };

    const heroBody = [
      "Smart property investment starts with choosing the right development partner.",
      "At PRA Developments, we work closely with investors to deliver high-quality residential developments designed for long-term value, strong rental demand, and sustainable growth. From site selection to project delivery, our team manages the entire process, giving investors clarity, confidence, and peace of mind at every stage.",
    ].join("\n\n");

    const heroData = {
      _id: "investorsHeroSection",
      _type: "investorsHeroSection",
      tagline: "INVEST WITH CONFIDENCE",
      heading: "Looking to Invest in Property?",
      body: heroBody,
      ctaText: "Let's get started",
      ctaLink: "/contact-us",
      secondaryCtaText: "Download our Investors Guide",
      secondaryCtaLink: "/resources",
    };

    const opportunitiesData = {
      _id: "investorsOpportunitiesSection",
      _type: "investorsOpportunitiesSection",
      sectionHeading: "Investment Opportunities & Property Search",
      sectionDescription:
        "Explore current and upcoming investment properties developed by PRA Developments.",
      searchHeading: "Search Investment Properties",
      locationLabel: "Location (Perth & surrounding growth areas)",
      bedroomsLabel: "Number of bedrooms",
      priceRangeLabel: "Price range",
      featuredHeading: "Featured Investment Properties",
      featuredIntro: "Each investment opportunity includes:",
      featuredItems: [
        "Project location",
        "Available units",
        "Thoughtfully designed layouts",
        "Price or price by negotiation",
      ],
      featuredClosing:
        "All properties are developed with modern buyers and tenants in mind.",
      formTitle: "Don't Miss Out on the Perfect Property",
    };

    const whyInvestData = {
      _id: "investorsWhyInvestSection",
      _type: "investorsWhyInvestSection",
      tagline: "WHERE MODERN LIVING MEETS PREMIUM BUILD",
      heading: "Why Invest in New Developments?",
      introParagraph:
        "New residential developments offer distinct advantages for both first-time and experienced property investors.",
      benefits: [
        {
          _type: "object",
          _key: "1",
          title: "Lower Maintenance Costs",
          description:
            "New builds reduce unexpected repair expenses and ongoing maintenance, particularly in the early years.",
        },
        {
          _type: "object",
          _key: "2",
          title: "Modern Design & Compliance",
          description:
            "Our homes are designed to meet current building codes, energy efficiency standards, and modern lifestyle expectations.",
        },
        {
          _type: "object",
          _key: "3",
          title: "Strong Rental Appeal",
          description:
            "Contemporary layouts, quality finishes, and well-connected locations attract long-term tenants.",
        },
        {
          _type: "object",
          _key: "4",
          title: "Long-Term Capital Growth Potential",
          description:
            "Strategic site selection in high-demand areas supports stable growth over time.",
        },
      ],
      closingParagraph:
        "This approach helps investors build resilient property portfolios without unnecessary complexity.",
      showImagePanel: false,
    };

    const howItWorksData = {
      _id: "investorsHowItWorksSection",
      _type: "investorsHowItWorksSection",
      sectionLabel: "HOW IT WORKS",
      heading: "How It Works",
      steps: [
        {
          _key: "1",
          title: "Get Started",
          description:
            "Speak with our team to discuss your investment goals and review available or upcoming opportunities.",
        },
        {
          _key: "2",
          title: "Conditional Agreement",
          description:
            "Once you select a property, you'll enter a conditional Agreement for Sale and Purchase with guidance from your solicitor.",
        },
        {
          _key: "3",
          title: "Due Diligence",
          description:
            "Complete legal, financial, and technical checks to ensure the investment aligns with your objectives.",
        },
        {
          _key: "4",
          title: "Sit Back & Relax",
          description:
            "We manage construction and provide regular updates. Once titles are issued, settlement is completed.",
        },
        {
          _key: "5",
          title: "Share Your Experience",
          description:
            "Investor feedback helps others make informed decisions and strengthens our investor community.",
        },
      ],
    };

    const whoInvestmentForData = {
      _id: "investorsWhoInvestmentForSection",
      _type: "investorsWhoInvestmentForSection",
      ctaHeading: "Ready to Explore Opportunities?",
      ctaButtonText: "Check out our latest properties",
      ctaButtonLink: "/properties",
      sectionHeading: "Who This Investment Is For",
      sectionIntro: "Our investment opportunities are well suited to:",
      items: [
        { _key: "1", title: "First-time property investors" },
        {
          _key: "2",
          title: "Investors building long-term portfolios",
        },
        {
          _key: "3",
          title: "Buyers seeking new-build investment properties",
        },
        {
          _key: "4",
          title: "Landowners exploring development partnerships",
        },
        {
          _key: "5",
          title:
            "Investors looking for a structured, hands-on development partner",
        },
      ],
      closingText: "No prior development experience is required.",
    };

    // Development Approach right-column image (from public)
    const developmentImageId = await uploadImageIfExists(
      "homepage/featuredproperties/house1.webp",
    );

    const developmentApproachData = {
      _id: "investorsDevelopmentApproachSection",
      _type: "investorsDevelopmentApproachSection",
      heading: "Our Development Approach",
      introParagraph:
        "We believe successful property investment is built on strong fundamentals—not speculation.",
      approachIncludesLabel: "Our approach includes:",
      items: [
        "Data-led site selection in growth-focused locations",
        "Conservative feasibility and cost planning",
        "Practical, market-driven design",
        "Strong focus on build quality and compliance",
        "Disciplined project timelines",
      ],
      closingParagraph:
        "This ensures each project is positioned for performance and durability.",
      ...(developmentImageId && { image: imageRef(developmentImageId) }),
    };

    const riskManagementData = {
      _id: "investorsRiskManagementSection",
      _type: "investorsRiskManagementSection",
      heading: "Risk Management & Transparency",
      introParagraph:
        "Managing risk is a critical part of successful property development.",
      focusLabel: "At PRA Developments, we focus on:",
      items: [
        "Clear project milestones and timelines",
        "Regular build updates and communication",
        "Thorough due diligence before construction",
        "Experienced consultants and contractors",
        "Transparent processes from contract to settlement",
      ],
      closingParagraph:
        "Our goal is to remove uncertainty and give investors confidence throughout the build.",
    };

    const buildValueImageId = await uploadImageIfExists(
      "homepage/featuredproperties/house1.webp",
    );

    const buildValueData = {
      _id: "investorsBuildValueSection",
      _type: "investorsBuildValueSection",
      heading: "Let's Build Value Together",
      introParagraph:
        "If you're looking to invest with a development partner who prioritises transparency, quality, and long-term performance, PRA Developments is ready to work with you.",
      cta1Text: "Speak with our investment team",
      cta1Link: "/contact-us",
      cta2Text: "Register your interest in upcoming opportunities",
      cta2Link: "/contact-us",
      ...(buildValueImageId ? { image: imageRef(buildValueImageId) } : {}),
    };

    const investorsTestimonialsData = {
      _id: "investorsTestimonialsSection",
      _type: "investorsTestimonialsSection",
      title: "What Our Partners Say",
      subtitle:
        "Testimonials from investors, partners, or landowners can be featured here to build trust and credibility.",
      testimonials: [],
    };

    const investorsFAQData = {
      _id: "investorsFAQSection",
      _type: "investorsFAQSection",
      title: "Frequently Asked Questions",
      items: [
        {
          _key: "1",
          question: "Is this suitable for first-time investors?",
          answer:
            "Yes. Our structured process and clear communication make investing accessible, even for first-time buyers.",
        },
        {
          _key: "2",
          question: "Where does PRA Developments build?",
          answer:
            "We focus on Perth and surrounding areas with strong demand drivers and long-term growth potential.",
        },
        {
          _key: "3",
          question: "What is the typical investment timeline?",
          answer:
            "Timelines vary by project, but we clearly outline expected stages before commitment.",
        },
        {
          _key: "4",
          question: "Do I need prior development experience?",
          answer:
            "No. We manage the development process while keeping you informed at every stage.",
        },
        {
          _key: "5",
          question: "How are investors updated during construction?",
          answer:
            "We provide regular build updates and milestone notifications throughout the project lifecycle.",
        },
      ],
    };

    await client.createOrReplace(seoData);
    await client.createOrReplace(bannerData);
    await client.createOrReplace(heroData);
    await client.createOrReplace(opportunitiesData);
    await client.createOrReplace(whyInvestData);
    await client.createOrReplace(howItWorksData);
    await client.createOrReplace(whoInvestmentForData);
    await client.createOrReplace(developmentApproachData);
    await client.createOrReplace(riskManagementData);
    await client.createOrReplace(buildValueData);
    await client.createOrReplace(investorsTestimonialsData);
    await client.createOrReplace(investorsFAQData);

    console.log("Investors page seed completed.");
  } catch (error) {
    console.error("Investors page seed failed:", error);
    throw error;
  }
}

seedInvestorsPage();
