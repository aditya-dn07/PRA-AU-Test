"use client";

import Banner from "@/components/footer-pages/Banner";
import BoldVision from "@/components/footer-pages/BoldVision";
import QuickAnswerSection from "@/components/footer-pages/QuickAnswerSection";
import WhyTownhousesSection from "@/components/footer-pages/WhyTownhousesSection";
import CostValueInterest from "@/components/homepage/CostValueInterest";
import BuildingFeatures from "@/components/footer-pages/BuildingFeatures";
import Properties from "@/components/homepage/Properties";
import ContactUs from "@/components/homepage/ContactUs";
import HomeownersInvestorsSection from "@/components/footer-pages/HomeownersInvestorsSection";
import FeaturedProperties from "@/components/homepage/FeaturedProperties";
import OffPlanConfidenceSection from "@/components/footer-pages/OffPlanConfidenceSection";
import HowWeWork from "@/components/homepage/HowWeWork";
import WhyChooseUs from "@/components/homepage/WhyChooseUs";
import DeveloperFinalCTA from "@/components/footer-pages/DeveloperFinalCTA";
import BenefitsProperties from "@/components/footer-pages/BenifitsProperties";
import FAQ from "@/components/FAQ";
import GetInTouch from "@/components/homepage/GetInTouch";
import LivingInCC from "@/components/footer-pages/LivingInCC";
import WhyBuy from "@/components/footer-pages/WhyBuy";
import type {
  SEOPageData,
  SEOOffPlanConfidenceSection,
  SEOWhyBuyCard,
} from "@/lib/seo-pages";
import type { CostValueInterestSectionData } from "@/lib/cost-value-interest-section";
import type { FeaturedPropertiesSectionData } from "@/lib/featured-properties-section";
import type { HomeProperty } from "@/lib/properties";
import type { WhyChooseUsSectionData } from "@/lib/why-choose-us-section";
import { getSanityImageUrl } from "@/lib/sanity-image";
import faqData from "@/data/faq.json";

type WhyBuyCard = {
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
};

type ContactUsImage = {
  image?: {
    asset?: { _id?: string; _ref?: string; url?: string };
  };
  direction?: string;
};

type StrengthsCard = {
  title?: string;
  description?: string;
  icon?: string;
};

type Props = {
  pageData: SEOPageData;
  /** When true, show "Homeowners and Investors Table" section (for-sale pages only). Developer pages never show this. */
  showHomeownersAndInvestorsTable?: boolean;
  /** Cost Value section data from Sanity (developer pages only). Uses homeCostValueInterestSection; image from public/homepage. */
  costValueData?: CostValueInterestSectionData | null;
  /** Properties for developer pages (Current Townhouse Developments section). */
  initialProperties?: HomeProperty[];
  /** Featured Properties section data (developer pages). Uses global Sanity or Perth dummy when empty. */
  featuredPropertiesData?: FeaturedPropertiesSectionData | null;
  /** Why Choose Us section data (developer pages). Uses global homeWhyChooseUsSection. */
  whyChooseUsData?: WhyChooseUsSectionData | null;
};

export default function SEOSlugPageContent({
  pageData,
  showHomeownersAndInvestorsTable = false,
  costValueData = null,
  initialProperties,
  featuredPropertiesData = null,
  whyChooseUsData = null,
}: Props) {
  const bannerTitle = pageData.bannerSection?.title || "";
  const bannerHeading = pageData.bannerSection?.heading || "";
  const bannerSubheading = pageData.bannerSection?.subheading;
  const bannerTrustSignals = pageData.bannerSection?.trustSignals?.filter(
    Boolean
  );
  const bannerBreadcrumbLabel = pageData.bannerSection?.breadcrumbLabel;
  const bannerBackground = pageData.bannerSection?.backgroundImage
    ? getSanityImageUrl(pageData.bannerSection.backgroundImage)
    : "/footer/banner-bg.webp";

  // Quick Answer: use Sanity data when present; for developer pages show default when missing (e.g. before seed)
  const quickAnswerSectionRaw = pageData.quickAnswerSection;
  const isDeveloperPage = pageData.pageVariant === "developer";
  const defaultQuickAnswer = {
    showSection: true,
    smallHeading: "QUICK ANSWER",
    heading: "Townhouse Developers in Perth",
    text: "PRA Developments is a trusted townhouse developer in Perth, delivering high-quality, ready-made homes in well-connected suburbs. Our developments are designed for owner-occupiers and investors seeking modern layouts, fixed pricing, and long-term value backed by Australian building standards.",
  };
  const quickAnswerSection =
    quickAnswerSectionRaw?.heading != null
      ? quickAnswerSectionRaw
      : isDeveloperPage
        ? defaultQuickAnswer
        : undefined;

  // Why Townhouses: use Sanity when present; for developer pages show default when missing
  const whyTownhousesRaw = pageData.whyTownhousesSection;
  const defaultWhyTownhouses = {
    showSection: true,
    smallHeading: "WHY TOWNHOUSES",
    heading: "Why Townhouses Are a Smart Choice in Perth",
    bodyText:
      "Townhouses offer an ideal balance between affordability, lifestyle and long‑term value — especially in inner and middle‑ring Perth suburbs.",
    benefitsLabel: "Benefits of Perth Townhouses:",
    benefits: [
      "Lower maintenance than standalone houses",
      "Strong rental demand",
      "Efficient land use in growing suburbs",
      "Ideal for first‑home buyers and investors",
      "Modern designs with premium finishes",
    ],
    closingText:
      "As experienced townhouse developers in Perth, we ensure every project is positioned for both liveability and long‑term performance.",
  };
  const whyTownhousesSection =
    whyTownhousesRaw?.heading != null
      ? whyTownhousesRaw
      : isDeveloperPage
        ? defaultWhyTownhouses
        : undefined;

  // Building Features: use Sanity when present; for developer pages show default when missing
  const buildingFeaturesRaw = pageData.buildingFeaturesSection;
  const defaultBuildingFeatures = {
    showSection: true,
    sectionTitle: "BUILDING FEATURES",
    heading:
      "A thoughtfully designed world of functional spaces and breathtaking details",
    features: [
      {
        title: "World-class Amenities",
        description:
          "With world-class private amenities and services right at your fingertips, and residents-only access to premium facilities.",
        icon: "/heiglight_section/game-room.jpg",
      },
      {
        title: "Luxury Lifestyle",
        description:
          "Experience life in one of the most innovative, well-connected and exciting neighborhoods — designed for those who demand more.",
        icon: "/heiglight_section/play.jpg",
      },
      {
        title: "Brilliantly Designed Interiors",
        description:
          "Every detail is thoughtfully considered, featuring high-end finishes and functional spaces that redefine modern luxury living.",
        icon: "/heiglight_section/sauna.jpg",
      },
    ],
  };
  const buildingFeaturesSection =
    buildingFeaturesRaw?.heading != null
      ? {
          ...buildingFeaturesRaw,
          features: buildingFeaturesRaw.features?.map((f) => ({
            title: f.title || "",
            description: f.description || "",
            icon: f.image ? getSanityImageUrl(f.image) : "",
          })),
        }
      : isDeveloperPage
        ? defaultBuildingFeatures
        : undefined;

  const boldVisionHeading = pageData.boldVisionSection?.heading || "";
  const boldVisionText = pageData.boldVisionSection?.text || "";

  const livingInCCSmallHeading =
    pageData.livingInCCSection?.smallHeading || "LIVING IN PERTH";
  const livingInCCMainHeading = pageData.livingInCCSection?.mainHeading || "";
  const livingInCCBodyText = pageData.livingInCCSection?.bodyText;
  const livingInCCDisplayType =
    pageData.livingInCCSection?.displayType || "image";
  const livingInCCImageSrc = pageData.livingInCCSection?.image
    ? getSanityImageUrl(pageData.livingInCCSection.image)
    : "";
  const livingInCCImageAlt =
    pageData.livingInCCSection?.imageAlt || "Location image";
  const livingInCCMapIframeUrl = pageData.livingInCCSection?.mapIframeUrl;

  const propertiesSmallHeading = pageData.propertiesSection?.smallHeading;
  const propertiesMainHeading = pageData.propertiesSection?.mainHeading;

  // Current Townhouse Developments: developer pages use this section header + same property cards (no separate Properties section).
  const currentDevRaw = pageData.currentTownhouseDevelopmentsSection;
  const defaultCurrentDev = {
    showSection: true,
    smallHeading: "CURRENT TOWNHOUSE DEVELOPMENTS IN PERTH",
    heading: "Our Townhouse Projects",
    bodyText:
      "Our current focus is delivering premium townhouses in Belmont, one of Perth's most in‑demand locations.",
  };
  const currentTownhouseDevelopmentsSection =
    currentDevRaw?.heading != null
      ? currentDevRaw
      : isDeveloperPage
        ? defaultCurrentDev
        : undefined;

  // Contact Us: use Sanity data; for developer pages show default when missing
  const contactUsRaw = pageData.contactUsSection;
  const defaultContactUs = {
    smallHeading: "Contact Us",
    heading:
      "Contact us today to book a visit and take the first step towards discovering your perfect house.",
    email: "paiman@pradevelopments.com.au",
    phone: "+61 424 715 722",
  };
  const contactUsResolved =
    contactUsRaw?.heading != null || contactUsRaw?.email != null
      ? contactUsRaw
      : isDeveloperPage
        ? defaultContactUs
        : contactUsRaw;
  const contactUsSmallHeading = isDeveloperPage
    ? (contactUsResolved?.smallHeading ?? defaultContactUs.smallHeading)
    : contactUsRaw?.smallHeading;
  const contactUsHeading = isDeveloperPage
    ? (contactUsResolved?.heading ?? defaultContactUs.heading)
    : contactUsRaw?.heading;
  const contactUsEmail = isDeveloperPage
    ? (contactUsResolved?.email ?? defaultContactUs.email)
    : contactUsRaw?.email;
  const contactUsPhone = isDeveloperPage
    ? (contactUsResolved?.phone ?? defaultContactUs.phone)
    : contactUsRaw?.phone;
  const contactUsImagesRaw = pageData.contactUsSection?.images;
  const contactUsImages: Array<ContactUsImage> | undefined = contactUsImagesRaw
    ? contactUsImagesRaw
        .filter(
          (img): img is ContactUsImage =>
            img.image !== undefined && img.image.asset !== undefined
        )
        .map((img) => ({
          image: img.image,
          direction: img.direction || "EAST",
        }))
    : undefined;

  // Homeowners & Investors two-tile section (developer pages only)
  const homeownersInvestorsRaw = pageData.homeownersInvestorsSection;
  const defaultHomeownersInvestors = {
    showSection: true,
    leftHeading: "Townhouses for Homeowners and Investors",
    leftSubheading: "Suitable for living or investing",
    leftBody:
      "Our townhouse developments in Perth are suitable for a range of buyers. Owner-occupiers value the practical layouts, modern finishes and completed presentation. Investors benefit from properties designed for rental demand and low ongoing maintenance.\n\nWe consider location, local demand and long-term usability when planning each development. This helps ensure the townhouses remain attractive to future buyers and tenants alike.",
    rightHeading: "Why PRA Developments",
    rightSubheading: "Quality townhouses across Perth",
    rightBody:
      "PRA Developments is a Perth-based townhouse developer focused on Belmont and surrounding suburbs. We deliver fixed-price, ready-made homes with premium inclusions and Australian-standard warranties.\n\nOur website showcases current projects, floor plans and pricing. Browse our townhouse developments, book a visit or get in touch to discuss your next home or investment.",
  };
  const homeownersInvestorsSection =
    homeownersInvestorsRaw?.leftHeading != null ||
    homeownersInvestorsRaw?.leftBody != null
      ? homeownersInvestorsRaw
      : isDeveloperPage
        ? defaultHomeownersInvestors
        : undefined;

  // Off-the-Plan Confidence (developer pages only)
  const offPlanRaw = pageData.offPlanConfidenceSection;
  const defaultOffPlan: {
    showSection: boolean;
    smallHeading: string;
    heading: string;
    bodyText: string;
    listTitle: string;
    listItems: string[];
    ctaLabel: string;
    ctaUrl: string;
    image?: SEOOffPlanConfidenceSection["image"];
    imageAlt?: string;
  } = {
    showSection: true,
    smallHeading: "OFF‑THE‑PLAN CONFIDENCE (OBJECTION HANDLING)",
    heading:
      "Buying an Off‑the‑Plan Townhouse in Perth — With Confidence",
    bodyText:
      "We understand that buyers can be cautious about off‑the‑plan purchases. That's why we focus on transparency, documentation and trust.",
    listTitle: "How We Reduce Risk:",
    listItems: [
      "Fixed‑price contracts",
      "Clear construction timelines",
      "Australian‑standard warranties",
      "Proven delivery track record",
      "Full plans and approvals shared upfront",
    ],
    ctaLabel: "INQUIRE NOW",
    ctaUrl: "/contact-us",
  };
  const offPlanConfidenceSection =
    offPlanRaw?.heading != null || offPlanRaw?.bodyText != null
      ? offPlanRaw
      : isDeveloperPage
        ? defaultOffPlan
        : undefined;

  // Buying Process (developer pages only) – same layout as How We Work (3 steps)
  const buyingProcessRaw = pageData.buyingProcessSection;
  const defaultBuyingProcess = {
    showSection: true,
    sectionLabel: "PROCESS (CONVERSION SECTION)",
    heading: "Our Simple Buying Process",
    steps: [
      {
        title: "Step 1 – Enquire",
        description:
          "Speak with our team about availability, pricing and timelines.",
      },
      {
        title: "Step 2 – Review & Agreement",
        description:
          "We provide clear contracts with transparent conditions.",
      },
      {
        title: "Step 3 – Settlement & Handover",
        description:
          "Your townhouse is delivered exactly as promised.",
      },
    ],
  };
  const buyingProcessSection =
    buyingProcessRaw?.heading != null ||
    (buyingProcessRaw?.steps && buyingProcessRaw.steps.length > 0)
      ? buyingProcessRaw
      : isDeveloperPage
        ? defaultBuyingProcess
        : undefined;

  const howWeWorkInitialData =
    buyingProcessSection?.showSection !== false && buyingProcessSection
      ? {
          sectionLabel:
            buyingProcessSection.sectionLabel ??
            defaultBuyingProcess.sectionLabel,
          heading:
            buyingProcessSection.heading ?? defaultBuyingProcess.heading,
          steps:
            (buyingProcessSection.steps?.length ?? 0) > 0
              ? buyingProcessSection.steps!
                  .filter(
                    (s): s is { title: string; description: string } =>
                      typeof s?.title === "string" && typeof s?.description === "string"
                  )
                  .map((s) => ({ title: s.title, description: s.description }))
              : defaultBuyingProcess.steps,
        }
      : undefined;

  // Final CTA (developer pages only) – last section before footer
  const finalCtaRaw = pageData.finalCtaSection;
  const defaultFinalCta = {
    showSection: true,
    heading: "Looking for Trusted Townhouse Developers in Perth?",
    content:
      "Explore our current townhouse developments or speak with our team today to understand your best options in Belmont and surrounding Perth suburbs.",
    primaryCtaText: "👉 View Available Townhouses",
    primaryCtaLink: "#properties-section",
    secondaryCtaText: "👉 Contact PRA Developments",
    secondaryCtaLink: "/contact-us",
  };
  const finalCtaSection =
    finalCtaRaw?.heading != null || finalCtaRaw?.content != null
      ? finalCtaRaw
      : isDeveloperPage
        ? defaultFinalCta
        : undefined;

  const getInTouchHeading = pageData.getInTouchSection?.heading;
  const getInTouchDescription = pageData.getInTouchSection?.description;

  const strengthsSmallHeading = pageData.strengthsSection?.smallHeading;
  const strengthsMainHeading = pageData.strengthsSection?.mainHeading;
  const strengthsCardsRaw = pageData.strengthsSection?.cards;
  const strengthsCards: Array<StrengthsCard> | undefined = strengthsCardsRaw
    ? strengthsCardsRaw
        .filter(
          (card): card is StrengthsCard =>
            card.title !== undefined &&
            card.description !== undefined &&
            card.description.trim().length > 0
        )
        .map((card) => ({
          title: card.title!,
          description: card.description!,
          icon: card.icon || "default",
        }))
    : undefined;

  const whyBuyHeading =
    pageData.whyBuySection?.heading || `Why Buy ${bannerHeading}`;
  const whyBuySubHeading = pageData.whyBuySection?.subHeading ?? "";
  const whyBuyIntroText = pageData.whyBuySection?.introText;
  const whyBuyCardsRaw = pageData.whyBuySection?.cards;
  const whyBuyCards: Array<WhyBuyCard> | undefined = whyBuyCardsRaw
    ? whyBuyCardsRaw
        .filter(
          (card: SEOWhyBuyCard): card is SEOWhyBuyCard =>
            card.title !== undefined &&
            card.description !== undefined &&
            card.image !== undefined &&
            card.image.asset !== undefined &&
            card.imageAlt !== undefined
        )
        .map((card: SEOWhyBuyCard) => ({
          title: card.title!,
          description: card.description!,
          imageSrc: getSanityImageUrl(card.image!),
          imageAlt: card.imageAlt!,
        }))
    : undefined;

  let faqPage: keyof typeof faqData = "general";
  let faqCustomTitle: string | undefined;
  let faqCustomQuestions:
    | Array<{ id: number; question: string; answer: string }>
    | undefined;

  if (pageData.faqSection) {
    if (pageData.faqSection.faqType === "predefined") {
      faqPage =
        (pageData.faqSection.pageIdentifier as keyof typeof faqData) ||
        "general";
    } else if (pageData.faqSection.faqType === "custom") {
      faqPage = "general";
      faqCustomTitle = pageData.faqSection.customTitle;
      faqCustomQuestions = pageData.faqSection.customQuestions;
    }
  }

  return (
    <>
      <Banner
        title={bannerTitle}
        heading={bannerHeading}
        backgroundImage={bannerBackground}
        subheading={bannerSubheading}
        trustSignals={
          bannerTrustSignals && bannerTrustSignals.length > 0
            ? bannerTrustSignals
            : undefined
        }
        breadcrumbLabel={bannerBreadcrumbLabel}
      />
      {quickAnswerSection?.showSection !== false &&
        quickAnswerSection?.heading && (
          <QuickAnswerSection
            smallHeading={
              quickAnswerSection.smallHeading || "QUICK ANSWER"
            }
            heading={quickAnswerSection.heading}
            text={quickAnswerSection.text || ""}
          />
        )}
      {whyTownhousesSection?.showSection !== false &&
        whyTownhousesSection?.heading &&
        (whyTownhousesSection.benefits?.length ?? 0) > 0 && (
          <WhyTownhousesSection
            smallHeading={
              whyTownhousesSection.smallHeading || "WHY TOWNHOUSES"
            }
            heading={whyTownhousesSection.heading}
            bodyText={whyTownhousesSection.bodyText || ""}
            benefits={whyTownhousesSection.benefits || []}
          />
        )}
      {pageData.pageVariant === "developer" && (
        <CostValueInterest initialData={costValueData ?? undefined} />
      )}
      {pageData.pageVariant === "developer" && (
        <BuildingFeatures initialData={buildingFeaturesSection ?? undefined} />
      )}
      {pageData.pageVariant !== "developer" && (
        <BoldVision heading={boldVisionHeading} text={boldVisionText} />
      )}
      {pageData.pageVariant === "developer" &&
      currentTownhouseDevelopmentsSection?.showSection !== false ? (
        <Properties
          smallHeading={
            currentTownhouseDevelopmentsSection?.smallHeading ||
            "CURRENT TOWNHOUSE DEVELOPMENTS IN PERTH"
          }
          mainHeading={
            currentTownhouseDevelopmentsSection?.heading ||
            "Our Townhouse Projects"
          }
          bodyText={currentTownhouseDevelopmentsSection?.bodyText}
          initialProperties={initialProperties}
        />
      ) : (
        <Properties
          smallHeading={propertiesSmallHeading}
          mainHeading={propertiesMainHeading}
        />
      )}
      <ContactUs
        smallHeading={contactUsSmallHeading}
        heading={contactUsHeading}
        email={contactUsEmail}
        phone={contactUsPhone}
        images={contactUsImages}
      />
      {pageData.pageVariant === "developer" &&
        homeownersInvestorsSection?.showSection !== false && (
          <HomeownersInvestorsSection
            leftHeading={homeownersInvestorsSection?.leftHeading}
            leftSubheading={homeownersInvestorsSection?.leftSubheading}
            leftBody={homeownersInvestorsSection?.leftBody}
            rightHeading={homeownersInvestorsSection?.rightHeading}
            rightSubheading={homeownersInvestorsSection?.rightSubheading}
            rightBody={homeownersInvestorsSection?.rightBody}
          />
        )}
      {pageData.pageVariant === "developer" && (
        <FeaturedProperties initialData={featuredPropertiesData ?? undefined} />
      )}
      {pageData.pageVariant === "developer" &&
        offPlanConfidenceSection?.showSection !== false && (
          <OffPlanConfidenceSection
            smallHeading={offPlanConfidenceSection?.smallHeading}
            heading={offPlanConfidenceSection?.heading}
            bodyText={offPlanConfidenceSection?.bodyText}
            listTitle={offPlanConfidenceSection?.listTitle}
            listItems={offPlanConfidenceSection?.listItems}
            ctaLabel={offPlanConfidenceSection?.ctaLabel}
            ctaUrl={offPlanConfidenceSection?.ctaUrl}
            imageSrc={
              offPlanConfidenceSection?.image
                ? getSanityImageUrl(offPlanConfidenceSection.image)
                : undefined
            }
            imageAlt={offPlanConfidenceSection?.imageAlt}
          />
        )}
      {pageData.pageVariant === "developer" && howWeWorkInitialData && (
        <HowWeWork initialData={howWeWorkInitialData} />
      )}
      {pageData.pageVariant === "developer" && (
        <WhyChooseUs initialData={whyChooseUsData ?? undefined} />
      )}
      {/* Developer pages: FAQ + Final CTA then footer (no LivingInCC, Benefits, WhyBuy, GetInTouch) */}
      {pageData.pageVariant === "developer" && (
        <>
          <FAQ
            page={faqPage}
            customTitle={faqCustomTitle}
            customQuestions={faqCustomQuestions}
          />
          {finalCtaSection?.showSection !== false && (
            <DeveloperFinalCTA
              heading={finalCtaSection?.heading}
              content={finalCtaSection?.content}
              primaryCtaText={finalCtaSection?.primaryCtaText}
              primaryCtaLink={finalCtaSection?.primaryCtaLink}
              secondaryCtaText={finalCtaSection?.secondaryCtaText}
              secondaryCtaLink={finalCtaSection?.secondaryCtaLink}
            />
          )}
        </>
      )}
      {/* For-sale pages: LivingInCC, Benefits, WhyBuy, FAQ, GetInTouch */}
      {pageData.pageVariant !== "developer" && (
        <>
          {pageData.livingInCCSection?.showSection !== false && (
            <LivingInCC
              smallHeading={livingInCCSmallHeading}
              mainHeading={livingInCCMainHeading}
              bodyText={livingInCCBodyText}
              displayType={livingInCCDisplayType}
              imageSrc={livingInCCImageSrc}
              imageAlt={livingInCCImageAlt}
              mapIframeUrl={livingInCCMapIframeUrl}
            />
          )}
          <BenefitsProperties
            smallHeading={strengthsSmallHeading}
            mainHeading={strengthsMainHeading}
            cards={strengthsCards}
          />
          {showHomeownersAndInvestorsTable && (
            <section
              className="mx-auto max-w-7xl px-4 py-12"
              aria-label="Homeowners and Investors Table"
            >
              {/* Placeholder: add HomeownersAndInvestorsTable component when design is ready */}
            </section>
          )}
          {pageData.whyBuySection?.showSection !== false && (
            <WhyBuy
              heading={whyBuyHeading}
              subHeading={whyBuySubHeading}
              introText={whyBuyIntroText}
              cards={whyBuyCards}
            />
          )}
          <FAQ
            page={faqPage}
            customTitle={faqCustomTitle}
            customQuestions={faqCustomQuestions}
          />
          <GetInTouch
            heading={getInTouchHeading}
            description={getInTouchDescription}
          />
        </>
      )}
    </>
  );
}
