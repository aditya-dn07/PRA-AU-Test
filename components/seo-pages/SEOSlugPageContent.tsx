"use client";
import { AU_GENERAL_ENQUIRY_PHONE } from "@/lib/link-url";
import RichContent from "@/components/RichContent";
import { getRichField } from "@/lib/rich-text";

import Link from "next/link";
import PropertyGrid from "@/components/properties/PropertyGrid";
import { filterAustralianProperties } from "@/lib/property-filters";
import Banner from "@/components/footer-pages/Banner";
import QuickAnswerSection from "@/components/footer-pages/QuickAnswerSection";
import WhyTownhousesSection from "@/components/footer-pages/WhyTownhousesSection";
import TypesOfTownhousesSection from "@/components/footer-pages/TypesOfTownhousesSection";
import TownhousesForYou from "@/components/footer-pages/TownhousesForYou";
import CostValueInterest from "@/components/homepage/CostValueInterest";
import BuildingFeatures from "@/components/footer-pages/BuildingFeatures";
import Properties from "@/components/homepage/Properties";
import ContactUs from "@/components/homepage/ContactUs";
import BuyerPathways from "@/components/homepage/BuyerPathways";
import StandardInclusions from "@/components/homepage/StandardInclusions";
import OffPlanConfidenceSection from "@/components/footer-pages/OffPlanConfidenceSection";
import HowWeWork from "@/components/homepage/HowWeWork";
import WhyChooseUs from "@/components/homepage/WhyChooseUs";
import DeveloperFinalCTA from "@/components/footer-pages/DeveloperFinalCTA";
import BenefitsProperties from "@/components/footer-pages/BenifitsProperties";
import FAQ from "@/components/FAQ";
import GetInTouch from "@/components/homepage/GetInTouch";
import LivingInCC from "@/components/footer-pages/LivingInCC";
import WhyBuy from "@/components/footer-pages/WhyBuy";
import Testimonials from "@/components/Testimonials";
import type { TestimonialsSectionData } from "@/lib/testimonials-section";
import type {
  SEOPageData,
  SEOOffPlanConfidenceSection,
  SEOWhyBuyCard,
} from "@/lib/seo-pages";
import type { CostValueInterestSectionData } from "@/lib/cost-value-interest-section";
import type { StandardInclusionsSectionData } from "@/lib/standard-inclusions-section";
import type { HomeProperty } from "@/lib/properties";
import type { WhyChooseUsSectionData } from "@/lib/why-choose-us-section";
import type { HomeBuyerPathwaysSectionData } from "@/lib/buyer-pathways-section";
import { getSanityImageUrl, isSharedPropertyBannerImage, PERTH_LISTINGS_IMAGE } from "@/lib/sanity-image";
import faqData from "@/data/faq.json";

/** Fallback Building Features subtitles when Sanity has none (e.g. before patch). */
const BUILDING_FEATURES_SUBTITLE_FALLBACKS: Record<string, string> = {
  "perth-townhouse-developers":
    "Changing household needs and growing demand for low-maintenance living have positioned townhouses as a practical alternative to traditional detached homes.",
  "perth-turnkey-homes-developers":
    "Every PRA Australia project is guided by a disciplined development philosophy. We focus on quality over volume, selecting sites that support sustainable density and future growth.",
  "perth-homes-developers":
    "We believe well-designed homes should support daily routines, future needs, and long-term durability. Our planning process prioritises functionality, comfort, and compliance rather than unnecessary complexity.",
  "perth-apartment-developers":
    "PRA operates with a development-first mindset rather than a volume construction approach. Every apartment project is assessed for location suitability, demographic demand and planning viability before proceeding.",
  "perth-investment-property-developers":
    "PRA approaches every project as an investment product, not just a construction exercise. Site selection is guided by data-driven analysis, including rental demand, demographic trends and local infrastructure planning.",
  "belmont-property-developers":
    "PRA approaches development with a strong emphasis on suitability rather than scale. Each Belmont project is assessed against local planning requirements, neighbourhood character and market demand before proceeding.",
  "belmont-homes-developers":
    "PRA applies a considered, location-specific approach to home development. Each project is assessed against Belmont's planning framework, local market demand and long-term suitability before proceeding.",
  "belmont-townhouse-developers":
    "PRA applies a structured, location-specific approach to townhouse development. Each project is assessed against Belmont's planning framework, local buyer demand and long-term suitability before proceeding.",
  "belmont-turnkey-homes-developers":
    "PRA takes a disciplined approach to turnkey home development, focusing on suitability rather than volume. Each Belmont project is assessed against planning controls, neighbourhood character and market demand before progressing.",
  "belmont-investment-property-developers":
    "PRA approaches every project as an investment product, not just a construction exercise. Site selection is guided by data-driven analysis, including rental demand, demographic trends and local infrastructure planning.",
};

type WhyBuyCard = {
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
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
  categoryProperties?: HomeProperty[] | null;
  /** Standard Inclusions section data (developer pages). Same as homepage – homeStandardInclusionsSection in Sanity. */
  standardInclusionsData?: StandardInclusionsSectionData | null;
  /** Why Choose Us section data (developer pages). Uses global homeWhyChooseUsSection. */
  whyChooseUsData?: WhyChooseUsSectionData | null;
  /** Buyer Pathways section (First-Home Buyers + Property Investors) for developer pages – same as homepage. */
  buyerPathwaysData?: HomeBuyerPathwaysSectionData | null;
  /** Testimonials section data (developer pages). Uses homeTestimonialsSection from Sanity. */
  testimonialsData?: TestimonialsSectionData | null;
  /** Global image fallback for Off-the-Plan Confidence (developer pages). Edit in Home Page → Off-the-Plan Confidence Section. */
  offPlanConfidenceImageFallback?: {
    asset?: { _id?: string; _ref?: string; url?: string };
  } | null;
};

export default function SEOSlugPageContent({
  pageData,
  showHomeownersAndInvestorsTable = false,
  costValueData = null,
  initialProperties,
  categoryProperties,
  standardInclusionsData = null,
  whyChooseUsData = null,
  buyerPathwaysData = null,
  testimonialsData = null,
  offPlanConfidenceImageFallback = null,
}: Props) {
  const isCategory = categoryProperties !== undefined;
  const isDeveloperPage = pageData.pageVariant === "developer";
  // Developer/sales pages: title (small) = "The PRA Standard", heading (big) = page-specific title
  const STANDARD_HERO_SUBTITLE = "The PRA Standard";
  const DEFAULT_DEVELOPER_TRUST_SIGNALS = [
    "Fixed‑Price Contracts",
    "Australian‑Standard Warranties",
    "Proven Track Record",
  ];
  const bannerTitle =
    pageData.bannerSection?.title || STANDARD_HERO_SUBTITLE;
  const bannerHeading =
    pageData.bannerSection?.heading ||
    pageData.bannerSection?.breadcrumbLabel ||
    "";
  const rawTrustSignals = pageData.bannerSection?.trustSignals?.filter(
    Boolean
  );
  const bannerTrustSignals =
    rawTrustSignals && rawTrustSignals.length > 0
      ? rawTrustSignals
      : isDeveloperPage
        ? DEFAULT_DEVELOPER_TRUST_SIGNALS
        : undefined;
  const bannerBreadcrumbLabel = pageData.bannerSection?.breadcrumbLabel;
  const configuredBanner = pageData.bannerSection?.backgroundImage
    ? getSanityImageUrl(pageData.bannerSection.backgroundImage)
    : undefined;
  const bannerBackground = isCategory && (!configuredBanner || isSharedPropertyBannerImage(configuredBanner))
    ? PERTH_LISTINGS_IMAGE : configuredBanner || "/footer/banner-bg.webp";

  // Quick Answer: use Sanity data when present; show default when missing for both developer and sales pages
  const quickAnswerSectionRaw = pageData.quickAnswerSection;
  const defaultQuickAnswerDeveloper = {
    showSection: true,
    smallHeading: "QUICK ANSWER",
    heading: "Townhouse Developers in Perth",
    text: "PRA Developments is a trusted townhouse developer in Perth, delivering high-quality, ready-made homes in well-connected suburbs. Our developments are designed for owner-occupiers and investors seeking modern layouts, fixed pricing, and long-term value backed by Australian building standards.",
  };
  const defaultQuickAnswerForSale = {
    showSection: true,
    smallHeading: "QUICK ANSWER",
    heading: bannerHeading || "Properties for Sale in Perth",
    text: "PRA Developments offers quality properties for sale in Perth, delivering well-designed homes in well-connected suburbs. Our properties are designed for owner-occupiers and investors seeking modern layouts, fixed pricing, and long-term value backed by Australian building standards.",
  };
  const quickAnswerSection =
    quickAnswerSectionRaw?.heading != null
      ? quickAnswerSectionRaw
      : isDeveloperPage
        ? defaultQuickAnswerDeveloper
        : defaultQuickAnswerForSale;

  // Why Townhouses Popularity (forSale only): two-column section like WHY TOWNHOUSES
  const whyTownhousesPopularityRaw = pageData.whyTownhousesPopularitySection;
  const defaultWhyTownhousesPopularity = {
    showSection: true,
    smallHeading: "WHY TOWNHOUSES",
    heading: "Why Townhouses Are Growing in Popularity in Perth",
    bodyText:
      "Demand for Perth townhouses for sale has surged in recent years. Homebuyers are gravitating toward townhouses because they offer:",
    benefits: [
      "Modern, functional layouts without the upkeep of a large block",
      "Affordable alternatives to standalone homes",
      "Great appeal for downsizers, young families, and professionals",
      "Strong rental interest from Perth's growing population",
      "Convenient locations close to shops, schools, and transport",
    ],
    closingText:
      "With rising Perth property demand, townhouses have become a smart long-term lifestyle and investment choice.",
    ctaLabel: "EXPLORE RESIDENCES",
    ctaUrl: "/properties",
  };
  const whyTownhousesPopularitySection =
    whyTownhousesPopularityRaw?.heading != null
      ? whyTownhousesPopularityRaw
      : !isDeveloperPage
        ? defaultWhyTownhousesPopularity
        : undefined;
  const MARKET_SNAPSHOT_DEFAULT_BENEFITS = [
    "Competitive property prices compared to other capital cities",
    "Strong population growth and employment opportunities",
    "Modern housing designed for current lifestyle needs",
    "Reliable rental demand in well-located suburbs",
    "Lower maintenance compared to older housing stock",
    "Ongoing infrastructure investment supporting long-term growth",
  ];
  const whyTownhousesPopularityBenefitsPadded =
    whyTownhousesPopularitySection?.benefits?.length
      ? Array.from({ length: 6 }, (_, i) =>
          whyTownhousesPopularitySection!.benefits![i] ??
          MARKET_SNAPSHOT_DEFAULT_BENEFITS[i]
        )
      : [];

  // Types of Townhouses (forSale only): image left, content right with H3 subsections
  const typesOfTownhousesRaw = pageData.typesOfTownhousesSection;
  const defaultTypesOfTownhouses = {
    showSection: true,
    smallHeading: "TYPES",
    heading: "Types of Townhouses Available in Perth",
    bodyText: "",
    items: [
      {
        title: "Off-the-Plan Townhouses",
        description: "Benefits, risks, and suitability.",
      },
      {
        title: "New & Completed Townhouses",
        description: "Move-in ready advantages.",
      },
      {
        title: "Strata vs Survey-Strata Townhouses",
        description: "Ownership structure comparison.",
      },
    ],
    ctaLabel: "Contact Us",
    ctaUrl: "/contact-us",
  };
  const typesOfTownhousesSection =
    typesOfTownhousesRaw?.heading != null
      ? typesOfTownhousesRaw
      : !isDeveloperPage
        ? defaultTypesOfTownhouses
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
    ctaLabel: "EXPLORE RESIDENCES",
    ctaUrl: "/properties",
  };
  const whyTownhousesSection =
    whyTownhousesRaw?.heading != null
      ? whyTownhousesRaw
      : isDeveloperPage
        ? defaultWhyTownhouses
        : undefined;

  // Why Buy Ready-Made (forSale only): same layout as Building Features
  const whyBuyReadyMadeRaw = pageData.whyBuyReadyMadeSection;
  const defaultWhyBuyReadyMade = {
    showSection: true,
    sectionTitle: "WHY READY-MADE",
    heading: "Why Buy a Ready-Made Townhouse?",
    bodyText: "",
    features: [
      {
        title: "No construction risk or delays",
        description:
          "Skip the build phase and avoid delays, weather hold-ups and construction risk. Move in when you're ready.",
        icon: "",
      },
      {
        title: "Clear timelines to settlement",
        description:
          "Settlement dates are known in advance so you can plan your move, finance and handover with certainty.",
        icon: "",
      },
      {
        title: "Certainty around final price",
        description:
          "The price you agree is the price you pay. No surprises from variations or cost overruns during construction.",
        icon: "",
      },
      {
        title: "Ability to inspect the finished product",
        description:
          "Walk through the actual property before you buy. See finishes, layout and quality with your own eyes.",
        icon: "",
      },
    ],
  };
  const WHY_BUY_FALLBACK_IMAGES = [
    "/homepage/featuredproperties/livingroom.webp",
    "/homepage/featuredproperties/bedroom.webp",
    "/homepage/featuredproperties/kitchen.webp",
    "/homepage/featuredproperties/bathroom.webp",
  ];
  const whyBuyReadyMadeSection =
    whyBuyReadyMadeRaw?.heading != null
      ? {
          ...whyBuyReadyMadeRaw,
          features: whyBuyReadyMadeRaw.features?.map((f, i) => {
            const sanityUrl = f.image ? getSanityImageUrl(f.image) : "";
            const fallback =
              WHY_BUY_FALLBACK_IMAGES[i % WHY_BUY_FALLBACK_IMAGES.length];
            return {
              title: f.title || "",
              description: f.description || "",
              icon: sanityUrl || fallback,
            };
          }),
        }
      : !isDeveloperPage
        ? defaultWhyBuyReadyMade
        : undefined;

  // Townhouses For You (forSale only): curated property cards linking to property pages
  const townhousesForYouRaw = pageData.townhousesForYouSection;
  const townhousesForYouFromRefs: HomeProperty[] = (
    townhousesForYouRaw?.propertyRefs ?? []
  )
    .filter(
      (p): p is NonNullable<typeof p> =>
        p != null && (p._id != null || p.slug != null)
    )
    .map((p) => ({
      _id: p._id ?? "",
      slug: p.slug ?? "",
      title: p.title ?? "",
      status: (p.status ?? "for-sale") as HomeProperty["status"],
      mainImage: p.mainImage,
      specs: p.specs,
    }));
  // Use propertyRefs when set; otherwise fall back to initialProperties (forSale pages)
  const curatedProperties = filterAustralianProperties(townhousesForYouFromRefs);
  const townhousesForYouProperties = curatedProperties.length ? curatedProperties : (initialProperties ?? []);
  const townhousesForYouSection =
    townhousesForYouRaw?.heading != null
      ? {
          ...townhousesForYouRaw,
          propertyRefs: townhousesForYouFromRefs,
        }
      : undefined;

  // Who Are These Townhouses Ideal For? (forSale only) – same layout as strengths, reuse BenefitsProperties. Always show 6 cards.
  const WHO_FOR_ICON_NAMES = [
    "user",
    "paint-house",
    "document-dollor",
    "magnify-money",
    "man-bulb",
    "bulb-gear",
  ];
  const defaultWhoForCards = [
    { title: "First-home buyers entering the market", description: "Ideal for first-home buyers looking to enter the Perth market with a quality, low-maintenance home.", icon: "user" },
    { title: "Investors seeking strong rental appeal", description: "Strong rental demand and yields make our townhouses an attractive option for investors.", icon: "paint-house" },
    { title: "Downsizers wanting low-maintenance living", description: "Downsize without compromising on quality—low maintenance and modern living in one.", icon: "document-dollor" },
    { title: "Professionals wanting proximity to transport and amenities", description: "Well-located townhouses close to transport, schools, and amenities for busy professionals.", icon: "magnify-money" },
    { title: "Growing families needing space and value", description: "Practical layouts and modern finishes suited to family life and long-term value.", icon: "man-bulb" },
    { title: "Interstate or overseas buyers", description: "Quality property in a growth market with clear process and fixed pricing.", icon: "bulb-gear" },
  ];
  const townhousesIdealForRaw = pageData.townhousesIdealForSection;
  const defaultTownhousesIdealFor = {
    showSection: true,
    smallHeading: "WHO THEY'RE FOR",
    mainHeading: "Who Are These Townhouses Ideal For?",
    bodyText: "Our Perth townhouses are ideal for:",
    cards: defaultWhoForCards,
    ctaLabel: "Contact Us",
    ctaUrl: "/contact-us",
  };
  const townhousesIdealForSection =
    townhousesIdealForRaw?.mainHeading != null
      ? townhousesIdealForRaw
      : !isDeveloperPage
        ? defaultTownhousesIdealFor
        : undefined;
  const rawCards = townhousesIdealForSection?.cards
    ?.filter(
      (c): c is { title: string; description: string; icon?: string } =>
        !!c?.title && !!c?.description && String(c.description).trim().length > 0
    )
    .map((c, i) => ({
      title: c.title,
      description: c.description,
      icon: c.icon && c.icon !== "default" ? c.icon : WHO_FOR_ICON_NAMES[i % 6],
    })) ?? [];
  // Pad to 6 cards so every for-sale page shows 6; use default content for any missing
  const townhousesIdealForCards: Array<StrengthsCard> =
    townhousesIdealForSection == null
      ? []
      : Array.from({ length: 6 }, (_, i) => {
          const src = rawCards[i] ?? defaultWhoForCards[i];
          return {
            title: src.title,
            description: src.description,
            icon:
              typeof src.icon === "string" && src.icon !== "default"
                ? src.icon
                : WHO_FOR_ICON_NAMES[i],
          };
        });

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
  const BUILDING_FEATURES_FALLBACK_IMAGES = [
    "/heiglight_section/game-room.jpg",
    "/heiglight_section/play.jpg",
    "/heiglight_section/sauna.jpg",
  ];
  const buildingFeaturesSectionRaw =
    buildingFeaturesRaw?.heading != null
      ? {
          ...buildingFeaturesRaw,
          features: buildingFeaturesRaw.features?.map((f, i) => {
            const imageUrl = f.image ? getSanityImageUrl(f.image) : "";
            return {
              title: f.title || "",
              description: f.description || "",
              icon:
                imageUrl ||
                BUILDING_FEATURES_FALLBACK_IMAGES[
                  i % BUILDING_FEATURES_FALLBACK_IMAGES.length
                ],
            };
          }),
        }
      : isDeveloperPage
        ? defaultBuildingFeatures
        : undefined;

  const slug = pageData.slug?.current;
  const subtitleFallback =
    slug && BUILDING_FEATURES_SUBTITLE_FALLBACKS[slug];
  const rawSubtitle =
    buildingFeaturesSectionRaw &&
    "subtitle" in buildingFeaturesSectionRaw &&
    buildingFeaturesSectionRaw.subtitle;
  const buildingFeaturesSection =
    buildingFeaturesSectionRaw && isDeveloperPage && !rawSubtitle && subtitleFallback
      ? { ...buildingFeaturesSectionRaw, subtitle: subtitleFallback }
      : buildingFeaturesSectionRaw;

  const livingInCCSmallHeading =
    pageData.livingInCCSection?.smallHeading || "LIVING IN PERTH";
  const livingInCCMainHeading = pageData.livingInCCSection?.mainHeading || "";
  const livingInCCBodyText = pageData.livingInCCSection?.bodyText;
  const livingInCCListItems = pageData.livingInCCSection?.listItems;
  const livingInCCClosingText = pageData.livingInCCSection?.closingText;
  const livingInCCDisplayType =
    pageData.livingInCCSection?.displayType || "image";
  const livingInCCImageSrc = pageData.livingInCCSection?.image
    ? getSanityImageUrl(pageData.livingInCCSection.image)
    : "";
  const livingInCCImageSrc2 = pageData.livingInCCSection?.image2
    ? getSanityImageUrl(pageData.livingInCCSection.image2)
    : undefined;
  const livingInCCImageAlt =
    pageData.livingInCCSection?.imageAlt || "Location image";
  const livingInCCMapIframeUrl = pageData.livingInCCSection?.mapIframeUrl;
  const livingInCCCtaLabel = pageData.livingInCCSection?.ctaLabel;
  const livingInCCCtaUrl = pageData.livingInCCSection?.ctaUrl;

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

  // Contact Us: minimal text for all developer + sales pages (same as homepage style)
  const contactUsRaw = pageData.contactUsSection;
  const isSalesPage = pageData.pageVariant === "forSale";
  const defaultContactUs = {
    smallHeading: "Contact Us",
    heading: "Contact us to book a visit.",
    email: "paiman@pradevelopments.com.au",
    phone: AU_GENERAL_ENQUIRY_PHONE,
  };
  const contactUsResolved =
    contactUsRaw?.heading != null || contactUsRaw?.email != null
      ? contactUsRaw
      : defaultContactUs;
  const contactUsEmail =
    contactUsResolved?.email ?? defaultContactUs.email;
  const contactUsPhone =
    contactUsResolved?.phone ?? defaultContactUs.phone;
  const useMinimalContactUs = isDeveloperPage || isSalesPage;
  const contactUsSmallHeading = useMinimalContactUs
    ? "Contact Us"
    : (contactUsResolved?.smallHeading ?? defaultContactUs.smallHeading);
  const contactUsHeading = useMinimalContactUs
    ? "Contact us to book a visit."
    : (contactUsResolved?.heading ?? defaultContactUs.heading);
  // Sales & developer pages: always use global homeContactUsSection images (one place to edit)
  const contactUsImages = undefined;

  // Off-the-Plan Confidence (developer pages only)
  const offPlanRaw = pageData.offPlanConfidenceSection;
  const defaultOffPlan: {
    showSection: boolean;
    smallHeading: string;
    heading: string;
    bodyText: string;
  bodyTextRich?: import("sanity").PortableTextBlock[];
    listTitle: string;
    listItems: string[];
    ctaLabel: string;
    ctaUrl: string;
    image?: SEOOffPlanConfidenceSection["image"];
    imageAlt?: string;
  } = {
    showSection: true,
    smallHeading: "OFF‑THE‑PLAN CONFIDENCE",
    heading:
      "Buying an Off-the-Plan Townhouse in Perth With Confidence",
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
    ctaLabel: "Contact Us",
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
    sectionLabel: "PROCESS",
    heading: "Our Simple Buying Process",
    steps: [
      {
        title: "Step 1: Enquire",
        description:
          "Speak with our team about availability, pricing and timelines.",
      },
      {
        title: "Step 2: Review & Agreement",
        description:
          "We provide clear contracts with transparent conditions.",
      },
      {
        title: "Step 3: Settlement & Handover",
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

  // How We Work (for-sale only): 4-step process below Contact Us
  const howWeWorkSectionRaw = pageData.howWeWorkSection;
  const defaultHowWeWorkSection = {
    showSection: true,
    sectionLabel: "HOW WE WORK",
    heading: "How We Work",
    steps: [
      {
        title: "View Available Townhouses",
        description:
          "Explore our current and upcoming townhouses for sale, with clear details on layout, inclusions, pricing, and availability.",
      },
      {
        title: "Review the Property",
        description:
          "Buyers can review floorplans and inspect completed or near-complete townhouses to understand exactly what is included in the purchase.",
      },
      {
        title: "Secure the Townhouse",
        description:
          "Once selected, a contract for sale is prepared, allowing buyers to proceed with finance and legal review.",
      },
      {
        title: "Settlement & Handover",
        description:
          "At settlement, ownership is transferred and the townhouse is ready to move into or rent out.",
      },
    ],
  };
  const howWeWorkSectionResolved =
    howWeWorkSectionRaw?.heading != null || (howWeWorkSectionRaw?.steps?.length ?? 0) > 0
      ? howWeWorkSectionRaw
      : !isDeveloperPage
        ? defaultHowWeWorkSection
        : undefined;
  const howWeWorkForSaleData =
    howWeWorkSectionResolved?.showSection !== false && howWeWorkSectionResolved
      ? {
          sectionLabel:
            howWeWorkSectionResolved.sectionLabel ?? defaultHowWeWorkSection.sectionLabel,
          heading:
            howWeWorkSectionResolved.heading ?? defaultHowWeWorkSection.heading,
          steps:
            (howWeWorkSectionResolved.steps?.length ?? 0) > 0
              ? howWeWorkSectionResolved.steps!
                  .filter(
                    (s): s is { title: string; description: string } =>
                      typeof s?.title === "string" && typeof s?.description === "string"
                  )
                  .map((s) => ({ title: s.title, description: s.description }))
              : defaultHowWeWorkSection.steps,
        }
      : undefined;

  // What Makes PRA Different (for-sale only) – same layout as What Sets Us Apart, 6 cards
  const whatMakesPRADifferentRaw = pageData.whatMakesPRADifferentSection;
  const defaultWhatMakesPRADifferent = {
    showSection: true,
    smallHeading: "BUILDING DREAMS, ONE HOME AT A TIME",
    mainHeading: "What Makes PRA Townhouse Developments Different?",
    bodyText:
      "At PRA Developments, we take pride in delivering high-quality, architecturally designed townhouses that enhance neighbourhoods and stand the test of time.",
    cards: [
      {
        title: "Build Quality",
        description:
          "Premium materials, strict workmanship standards, and enduring construction.",
        icon: "not-equal",
      },
      {
        title: "Modern Designs",
        description:
          "Open-plan layouts, natural light, premium finishes, and spaces designed for real living.",
        icon: "paint-house",
      },
      {
        title: "Strong Locations Across Perth",
        description:
          "We develop in sought-after, well-connected suburbs with strong lifestyle and growth potential.",
        icon: "default",
      },
      {
        title: "Energy-Efficient Homes",
        description:
          "Our new townhouses for sale in Perth include sustainable features designed to reduce energy use and improve long-term comfort.",
        icon: "bulb-gear",
      },
      {
        title: "A Trusted Local Developer",
        description:
          "With years of experience, PRA Developments has built a reputation for transparency, reliability, and exceptional delivery.",
        icon: "man-bulb",
      },
      {
        title: "Competitive Prices",
        description:
          "Buy our Townhouses for Sale in Perth and enjoy exceptional value. Enhance your lifestyle with our great prices in prime locations, without compromising on quality.",
        icon: "document-dollor",
      },
    ],
    ctaLabel: "Contact Us",
    ctaUrl: "/contact-us",
  };
  const whatMakesPRADifferentSection =
    whatMakesPRADifferentRaw?.mainHeading != null
      ? whatMakesPRADifferentRaw
      : !isDeveloperPage
        ? defaultWhatMakesPRADifferent
        : undefined;
  const whatMakesPRADifferentCards: Array<StrengthsCard> | undefined =
    whatMakesPRADifferentSection?.cards
      ?.filter(
        (c): c is { title: string; description: string; icon?: string } =>
          !!c.title && !!c.description && c.description.trim().length > 0
      )
      .map((c) => ({
        title: c.title,
        description: c.description,
        icon: c.icon ?? "default",
      }));

  // Final CTA (developer pages only) – last section before footer
  const finalCtaRaw = pageData.finalCtaSection;
  const defaultFinalCta = {
    showSection: true,
    heading: "Looking for Trusted Townhouse Developers in Perth?",
    content:
      "Explore our current townhouse developments or speak with our team today to understand your best options in Belmont and surrounding Perth suburbs.",
    primaryCtaText: "👉 View Available Townhouses",
    primaryCtaLink: "#properties-section",
    secondaryCtaText: "Contact Us",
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
  const DEFAULT_STRENGTHS_CARDS: Array<StrengthsCard> = [
    { title: "Proven Experience", description: "Track record of delivering quality projects across Perth.", icon: "default" },
    { title: "Quality Build", description: "Premium materials and craftsmanship in every project.", icon: "paint-house" },
    { title: "Transparent Process", description: "Clear communication from concept to handover.", icon: "document-dollor" },
    { title: "Strong Locations", description: "Developments in well-connected suburbs with growth potential.", icon: "magnify-money" },
    { title: "Fixed-Price Certainty", description: "Clear pricing and defined inclusions for buyer confidence.", icon: "man-bulb" },
    { title: "Australian Standards", description: "Construction that meets Australian building standards and warranties.", icon: "bulb-gear" },
  ];
  const rawStrengthsCards = strengthsCardsRaw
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
    : [];
  const strengthsCards: Array<StrengthsCard> =
    rawStrengthsCards.length > 0
      ? Array.from({ length: 6 }, (_, i) => {
          const src = rawStrengthsCards[i] ?? DEFAULT_STRENGTHS_CARDS[i];
          return {
            title: src.title,
            description: src.description,
            icon: src.icon ?? "default",
          };
        })
      : [];

  const whyBuyHeading =
    pageData.whyBuySection?.heading || `Why Buy ${bannerHeading}`;
  const whyBuySubHeading = pageData.whyBuySection?.subHeading ?? "";
  const whyBuyIntroText = pageData.whyBuySection?.introText;
  const whyBuyCardsRaw = pageData.whyBuySection?.cards;
  const whyBuyCards: Array<WhyBuyCard> | undefined = whyBuyCardsRaw
    ? whyBuyCardsRaw
        .filter(
          (card: SEOWhyBuyCard): card is SEOWhyBuyCard =>
            card != null &&
            card.title !== undefined &&
            card.description !== undefined
        )
        .map((card: SEOWhyBuyCard) => ({
          title: card.title!,
          description: card.description!,
          imageSrc:
            card.image?.asset != null
              ? getSanityImageUrl(card.image)
              : "/footer/livingincc/townhouse.webp",
          imageAlt: card.imageAlt ?? card.title ?? "Card",
        }))
    : undefined;

  let faqPage: keyof typeof faqData = "general";
  let faqCustomTitle: string | undefined;
  let faqCustomQuestions:
    | Array<{ id: number; question: string; answer: string
  answerRich?: import("sanity").PortableTextBlock[]; }>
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

  const viewingInvitation = (
    <ContactUs
      smallHeading={contactUsSmallHeading}
      heading={contactUsHeading}
      email={contactUsEmail}
      phone={contactUsPhone}
      images={contactUsImages}
    />
  );
  const developerFinalCTA = finalCtaSection?.showSection !== false && (
            <DeveloperFinalCTA
              heading={finalCtaSection?.heading}
              content={finalCtaSection?.content} contentRich={getRichField(finalCtaSection, "content")}
              primaryCtaText={finalCtaSection?.primaryCtaText}
              primaryCtaLink={finalCtaSection?.primaryCtaLink}
              secondaryCtaText={finalCtaSection?.secondaryCtaText}
              secondaryCtaLink={finalCtaSection?.secondaryCtaLink}
            />
          );
  return (
    <>
      <Banner
        compact={isCategory}
        title={bannerTitle}
        heading={bannerHeading}
        backgroundImage={bannerBackground}
        trustSignals={bannerTrustSignals}
        breadcrumbLabel={bannerBreadcrumbLabel}
      />
      {quickAnswerSection?.showSection !== false &&
        quickAnswerSection?.heading && (
          <QuickAnswerSection
            smallHeading={
              quickAnswerSection.smallHeading || "QUICK ANSWER"
            }
            heading={(quickAnswerSection.heading || "").replace(/\.+$/, "")}
            text={quickAnswerSection.text || ""} textRich={getRichField(quickAnswerSection, "text")}
          />
        )}
      {isCategory && (
        <>
          <section id="properties-section" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-12 sm:px-8">
            <h2 className="mb-6 text-3xl urw-bold md:text-5xl">
              {currentDevRaw?.heading || townhousesForYouSection?.heading || propertiesMainHeading || "Available & Upcoming Properties"}
            </h2>
            <RichContent value={getRichField(currentDevRaw, "bodyText")} fallback={
              currentDevRaw?.bodyText && <p className="mb-5">{currentDevRaw.bodyText}</p>
            } />
            {categoryProperties?.length ? (
              <PropertyGrid properties={categoryProperties} />
            ) : (
              <p>{categoryProperties === null ? "Listings are temporarily unavailable." : "No matching properties are currently listed."}</p>
            )}
            <Link href="#get-in-touch" className="mt-6 inline-block rounded-full bg-[#ffcb05] px-6 py-3 text-black urw-bold">
              {categoryProperties?.length ? "Enquire About a Viewing" : "Enquire About Upcoming Properties"}
            </Link>
          </section>
          {viewingInvitation}
        </>
      )}
      {(pageData.pageVariant === "forSale" || (isCategory && pageData.livingInCCSection?.mainHeading)) &&
        pageData.livingInCCSection?.showSection !== false && (
          <LivingInCC
            smallHeading={livingInCCSmallHeading}
            mainHeading={livingInCCMainHeading}
            bodyText={livingInCCBodyText} bodyTextRich={getRichField(pageData.livingInCCSection, "bodyText")}
            listItems={livingInCCListItems}
            closingText={livingInCCClosingText} closingTextRich={getRichField(pageData.livingInCCSection, "closingText")}
            ctaLabel={livingInCCCtaLabel}
            ctaUrl={livingInCCCtaUrl}
            displayType={livingInCCDisplayType}
            imageSrc={livingInCCImageSrc}
            imageSrc2={livingInCCImageSrc2}
            imageAlt={livingInCCImageAlt}
            mapIframeUrl={livingInCCMapIframeUrl}
          />
        )}
      {pageData.pageVariant === "forSale" &&
        whyTownhousesPopularitySection?.showSection !== false &&
        whyTownhousesPopularitySection?.heading &&
        whyTownhousesPopularityBenefitsPadded.length > 0 && (
          <WhyTownhousesSection
            smallHeading={
              whyTownhousesPopularitySection.smallHeading || "MARKET SNAPSHOT"
            }
            heading={whyTownhousesPopularitySection.heading}
            bodyText={whyTownhousesPopularitySection.bodyText || ""} bodyTextRich={getRichField(whyTownhousesPopularitySection, "bodyText")}
            closingText={whyTownhousesPopularitySection.closingText} closingTextRich={getRichField(whyTownhousesPopularitySection, "closingText")}
            benefits={whyTownhousesPopularityBenefitsPadded}
            ctaLabel={whyTownhousesPopularitySection.ctaLabel || "EXPLORE RESIDENCES"}
            ctaUrl={whyTownhousesPopularitySection.ctaUrl || "/properties"}
          />
        )}
      {pageData.pageVariant === "forSale" &&
        typesOfTownhousesSection?.showSection !== false &&
        typesOfTownhousesSection?.heading &&
        (typesOfTownhousesSection.items?.length ?? 0) > 0 && (
          <TypesOfTownhousesSection
            smallHeading={
              typesOfTownhousesSection.smallHeading || "TYPES"
            }
            heading={typesOfTownhousesSection.heading}
            bodyText={typesOfTownhousesSection.bodyText} bodyTextRich={getRichField(typesOfTownhousesSection, "bodyText")}
            imageSrc={
              typesOfTownhousesSection &&
              "image" in typesOfTownhousesSection &&
              typesOfTownhousesSection.image
                ? getSanityImageUrl(typesOfTownhousesSection.image)
                : "/homepage/properties/house1.webp"
            }
            imageAlt="Types of properties and homes"
            items={typesOfTownhousesSection.items || []}
            ctaLabel={typesOfTownhousesSection.ctaLabel || "Contact Us"}
            ctaUrl={typesOfTownhousesSection.ctaUrl || "/contact-us"}
          />
        )}
      {pageData.pageVariant === "forSale" &&
        whyBuyReadyMadeSection?.showSection !== false &&
        whyBuyReadyMadeSection?.heading &&
        (whyBuyReadyMadeSection.features?.length ?? 0) > 0 && (
          <BuildingFeatures
            initialData={{
              sectionTitle: whyBuyReadyMadeSection.sectionTitle ?? "WHY READY-MADE",
              heading: whyBuyReadyMadeSection.heading ?? "",
              subtitle: whyBuyReadyMadeSection.bodyText ?? "",
              features: (whyBuyReadyMadeSection.features ?? [])
                .slice(0, 3)
                .map((f) => ({
                  title: f.title ?? "",
                  description: f.description ?? "",
                  icon: f.icon ?? "",
                })),
            }}
          />
        )}
      {!isCategory && pageData.pageVariant === "forSale" &&
        townhousesForYouSection?.showSection !== false &&
        townhousesForYouSection?.heading &&
        townhousesForYouProperties.length > 0 && (
          <TownhousesForYou
            smallHeading={
              townhousesForYouSection.smallHeading || "TOWNHOUSES FOR YOU"
            }
            heading={townhousesForYouSection.heading}
            properties={townhousesForYouProperties}
          />
        )}
      {pageData.pageVariant === "forSale" &&
        townhousesIdealForSection?.showSection !== false &&
        townhousesIdealForSection?.mainHeading &&
        (townhousesIdealForCards?.length ?? 0) > 0 && (
          <BenefitsProperties
            smallHeading={
              townhousesIdealForSection.smallHeading || "WHO THEY'RE FOR"
            }
            mainHeading={townhousesIdealForSection.mainHeading}
            bodyText={townhousesIdealForSection.bodyText} bodyTextRich={getRichField(townhousesIdealForSection, "bodyText")}
            cards={townhousesIdealForCards}
            ctaLabel={townhousesIdealForSection.ctaLabel}
            ctaUrl={townhousesIdealForSection.ctaUrl ?? "/contact-us"}
          />
        )}
      {!isCategory && pageData.pageVariant === "forSale" && viewingInvitation}
      {pageData.pageVariant === "forSale" && howWeWorkForSaleData && (
        <HowWeWork initialData={howWeWorkForSaleData} />
      )}
      {pageData.pageVariant === "forSale" &&
        whatMakesPRADifferentSection?.showSection !== false &&
        whatMakesPRADifferentSection?.mainHeading &&
        (whatMakesPRADifferentCards?.length ?? 0) > 0 && (
          <BenefitsProperties
            smallHeading={
              whatMakesPRADifferentSection.smallHeading ||
              "BUILDING DREAMS, ONE HOME AT A TIME"
            }
            mainHeading={whatMakesPRADifferentSection.mainHeading}
            bodyText={whatMakesPRADifferentSection.bodyText} bodyTextRich={getRichField(whatMakesPRADifferentSection, "bodyText")}
            cards={whatMakesPRADifferentCards}
            ctaLabel={whatMakesPRADifferentSection.ctaLabel}
            ctaUrl={whatMakesPRADifferentSection.ctaUrl ?? "/contact-us"}
          />
        )}
      {pageData.pageVariant === "developer" &&
        whyTownhousesSection?.showSection !== false &&
        whyTownhousesSection?.heading &&
        (whyTownhousesSection.benefits?.length ?? 0) > 0 && (
          <WhyTownhousesSection
            smallHeading={
              whyTownhousesSection.smallHeading || "MARKET SNAPSHOT"
            }
            heading={whyTownhousesSection.heading}
            bodyText={whyTownhousesSection.bodyText || ""} bodyTextRich={getRichField(whyTownhousesSection, "bodyText")}
            closingText={whyTownhousesSection.closingText} closingTextRich={getRichField(whyTownhousesSection, "closingText")}
            benefits={Array.from(
              { length: 6 },
              (_, i) =>
                whyTownhousesSection!.benefits![i] ??
                [
                  "Lower maintenance than standalone houses",
                  "Strong rental demand in well-connected locations",
                  "Efficient land use in growing suburbs",
                  "Ideal for first-home buyers and investors",
                  "Modern designs with premium finishes",
                  "Contemporary layouts meeting current standards",
                ][i]
            )}
            ctaLabel={whyTownhousesSection.ctaLabel || "EXPLORE RESIDENCES"}
            ctaUrl={whyTownhousesSection.ctaUrl || "/properties"}
          />
        )}
      {pageData.pageVariant === "developer" && (
        <CostValueInterest initialData={costValueData ?? undefined} />
      )}
      {pageData.pageVariant === "developer" && (
        <BuildingFeatures initialData={buildingFeaturesSection ?? undefined} />
      )}
      {!isCategory && pageData.pageVariant === "developer" &&
        (currentTownhouseDevelopmentsSection?.showSection !== false ? (
          <Properties
            smallHeading={
              currentTownhouseDevelopmentsSection?.smallHeading ||
              "CURRENT TOWNHOUSE DEVELOPMENTS IN PERTH"
            }
            mainHeading={
              currentTownhouseDevelopmentsSection?.heading ||
              "Our Townhouse Projects"
            }
            bodyText={currentTownhouseDevelopmentsSection?.bodyText} bodyTextRich={getRichField(currentTownhouseDevelopmentsSection, "bodyText")}
            initialProperties={initialProperties}
          />
        ) : (
          <Properties
            smallHeading={propertiesSmallHeading}
            mainHeading={propertiesMainHeading}
          />
        ))}
      {!isCategory && pageData.pageVariant === "developer" && viewingInvitation}
      {pageData.pageVariant === "developer" &&
        !["belmont-investment-property-developers", "perth-investment-property-developers"].includes(
          pageData.slug?.current ?? ""
        ) && (
          <BuyerPathways initialData={buyerPathwaysData ?? undefined} />
        )}
      {pageData.pageVariant === "developer" && (
        <StandardInclusions initialData={standardInclusionsData ?? undefined} />
      )}
      {pageData.pageVariant === "developer" &&
        offPlanConfidenceSection?.showSection !== false && (
          <OffPlanConfidenceSection
            smallHeading={offPlanConfidenceSection?.smallHeading}
            heading={offPlanConfidenceSection?.heading}
            bodyText={offPlanConfidenceSection?.bodyText} bodyTextRich={getRichField(offPlanConfidenceSection, "bodyText")}
            listTitle={offPlanConfidenceSection?.listTitle}
            listItems={offPlanConfidenceSection?.listItems}
            ctaLabel={offPlanConfidenceSection?.ctaLabel}
            ctaUrl={offPlanConfidenceSection?.ctaUrl}
            imageSrc={
              offPlanConfidenceSection?.image
                ? getSanityImageUrl(offPlanConfidenceSection.image)
                : offPlanConfidenceImageFallback
                  ? getSanityImageUrl(offPlanConfidenceImageFallback)
                  : undefined
            }
            imageAlt={
              offPlanConfidenceSection?.imageAlt ||
              "Modern townhouse development"
            }
          />
        )}
      {pageData.pageVariant === "developer" && howWeWorkInitialData && (
        <HowWeWork initialData={howWeWorkInitialData} />
      )}
      {pageData.pageVariant === "developer" && (
        <WhyChooseUs initialData={whyChooseUsData ?? undefined} />
      )}
      {/* What Sets Us Apart section removed from all developer pages */}
      {/* {pageData.pageVariant === "developer" &&
        strengthsMainHeading &&
        strengthsCards.length > 0 && (
          <BenefitsProperties
            smallHeading={
              strengthsSmallHeading || "WHAT SETS US APART"
            }
            mainHeading={strengthsMainHeading}
            bodyText=""
            cards={strengthsCards}
            ctaLabel={pageData.strengthsSection?.ctaLabel}
            ctaUrl={pageData.strengthsSection?.ctaUrl ?? "/contact-us"}
          />
        )} */}
      {isCategory && isDeveloperPage && developerFinalCTA}
      {pageData.pageVariant === "developer" && (
        <>
          <Testimonials initialData={testimonialsData ?? undefined} />
          <FAQ
            page={faqPage}
            customTitle={faqCustomTitle}
            customQuestions={faqCustomQuestions}
          />
          {isCategory ? (
            <GetInTouch heading={getInTouchHeading} description={getInTouchDescription} />
          ) : developerFinalCTA}
        </>
      )}
      {/* For-sale pages: only Testimonials, FAQ, GetInTouch CTA (sections you asked for; LivingInCC above after What Makes PRA) */}
      {pageData.pageVariant !== "developer" && (
        <>
          <Testimonials />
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
