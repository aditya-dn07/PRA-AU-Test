import RelatedPages from "@/components/RelatedPages";
import { getRelatedLinks } from "@/lib/related-links";
import Link from "next/link";
import Banner from "@/components/footer-pages/Banner";
import BoldVision from "@/components/footer-pages/BoldVision";
import Properties from "@/components/homepage/Properties";
import FAQ from "@/components/FAQ";
import GetInTouch from "@/components/homepage/GetInTouch";
import OffPlanConfidence from "@/components/homepage/OffPlanConfidence";
import { offPlanPreviewEnabled, offPlanPreviewPath } from "@/lib/off-plan-preview";
import Navbar from "@/components/Navbar";
import PageStructuredData from "@/components/SEO/PageStructuredData";
import SEOSlugPageContent from "@/components/seo-pages/SEOSlugPageContent";
import {
  getSEOPageBySlug,
  getAllSEOPageSlugs,
  convertSEOAndOtherPageToMetadata,
} from "@/lib/seo-pages";
import { getCostValueInterestSection } from "@/lib/cost-value-interest-section";
import {
  getStandardInclusionsSection,
  convertPageStandardInclusionsToSectionData,
} from "@/lib/standard-inclusions-section";
import type { StandardInclusionsSectionData } from "@/lib/standard-inclusions-section";
import { getAustralianInventory, getPropertiesForSale } from "@/lib/properties";
import { categoryPropertyCriteria, filterAustralianProperties } from "@/lib/property-filters";
import {
  getWhyChooseUsSection,
  type WhyChooseUsSectionData,
} from "@/lib/why-choose-us-section";
import {
  getHomeBuyerPathwaysSection,
  type HomeBuyerPathwaysSectionData,
} from "@/lib/buyer-pathways-section";
import {
  getTestimonialsSection,
  type TestimonialsSectionData,
} from "@/lib/testimonials-section";
import { getOffPlanConfidenceSection } from "@/lib/off-plan-confidence-section";
import { getGetInTouchSection } from "@/lib/get-in-touch-section";
import { getRichField } from "@/lib/rich-text";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { unstable_noStore as noStore } from "next/cache";

// Always fetch from Sanity so newly seeded slugs (e.g. belmont-homes-developers) work without rebuild
export const dynamic = "force-dynamic";

type PageParams = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const sanitySlugs = await getAllSEOPageSlugs();
  if (!sanitySlugs || sanitySlugs.length === 0) return [];

  return sanitySlugs
    .filter(
      (slug): slug is string => typeof slug === "string" && slug.length > 0
    )
    .map((slug) => ({ slug: String(slug) }));
}

export async function generateMetadata({
  params,
}: PageParams): Promise<Metadata> {
  noStore();
  const { slug } = await params;

  if (`/${slug}` === offPlanPreviewPath && offPlanPreviewEnabled()) {
    return {
      title: process.env.PRA_AU_OFF_PLAN_TITLE || "Off-the-Plan Properties in Perth | PRA Developments",
      description: process.env.PRA_AU_OFF_PLAN_DESCRIPTION || "Explore off-the-plan projects and buying information in Perth.",
      robots: { index: false, follow: false },
    };
  }

  const pageData = await getSEOPageBySlug(slug);

  const fallbackTitle = pageData?.bannerSection?.heading;
  const fallbackDescription = pageData?.boldVisionSection?.text;

  return convertSEOAndOtherPageToMetadata(
    pageData,
    fallbackTitle,
    fallbackDescription
  );
}

export default async function SEOSlugPage({ params }: PageParams) {
  noStore();
  const { slug } = await params;

  if (`/${slug}` === offPlanPreviewPath && offPlanPreviewEnabled()) {
    const [inventory, guidance, enquiry] = await Promise.all([
      getAustralianInventory(),
      getOffPlanConfidenceSection(),
      getGetInTouchSection(),
    ]);
    const properties = filterAustralianProperties(
      inventory?.filter((property) => property.status !== "sold-out") ?? [], { city: "Perth", offPlan: true }
    );
    return (
      <>
        <Navbar />
        <Banner title="The PRA Standard" heading="Off-the-Plan Properties in Perth" breadcrumbLabel="Off the Plan"
          backgroundImage="/wth/prop/5 Perman Place - PRA Development_files/Perman_Exterior_07-1.webp" />
        <BoldVision
          heading="Explore Off-the-Plan Projects in Perth"
          text="Ask our Perth team about available projects, plans, inclusions and the steps from enquiry to handover."
        />
        <Properties
          mainHeading="Off-the-Plan Properties for You"
          initialSectionData={null}
          initialProperties={properties}
          emptyMessage={inventory === null ? "Listings are temporarily unavailable." : "No off-the-plan projects are currently listed."}
        >
          <div className="mt-6 text-center">
            <Link className="inline-block rounded-full bg-[#ffcb05] px-6 py-3 text-black urw-bold" href="#get-in-touch">
              Enquire About Off-the-Plan Projects
            </Link>
          </div>
        </Properties>
        <OffPlanConfidence initialData={guidance} />
        <FAQ
          initialData={null}
          customQuestions={[
            {
              question: "How do I check which projects are available off the plan?",
              answer: "View the projects listed above or contact the Perth team for current availability.",
            },
            {
              question: "What can I ask for before choosing a property?",
              answer: "Ask the team which plans, specifications, inclusions and project documents are available for the home you are considering.",
            },
            {
              question: "How can I get an estimated completion date?",
              answer: "Ask the team for the current milestones and estimated handover date for your chosen development.",
            },
          ]}
        />
        <GetInTouch initialData={enquiry} heading="Enquire About Off-the-Plan Properties" purpose="property-enquiry" />
      </>
    );
  }

  const pageData = await getSEOPageBySlug(slug);

  if (!pageData) {
    notFound();
  }

  // Developer pages (e.g. perth-townhouse-developers) never show "Homeowners and Investors Table".
  // For-sale pages do (when we add that section).
  const showHomeownersAndInvestorsTable =
    pageData.pageVariant !== "developer";

  // Cost Value section: same Sanity document as homepage (homeCostValueInterestSection). Image from public/homepage/cost-value-interest.webp via seed.
  const costValueData =
    pageData.pageVariant === "developer"
      ? await getCostValueInterestSection()
      : null;

  // Properties: developer pages use for "Current Townhouse Developments"; forSale pages use for "Home for you" (Properties Listing Cards) when propertyRefs is empty.
  const criteria = Object.hasOwn(categoryPropertyCriteria, slug)
    ? categoryPropertyCriteria[slug]
    : undefined;
  const lifestyle = pageData.livingInCCSection;
  const useBelmontLifestyle = criteria?.suburb === "Belmont" &&
    slug !== "belmont-property-developers" && pageData.pageVariant === "developer" &&
    lifestyle?.showSection !== false && !lifestyle?.mainHeading?.trim() &&
    !lifestyle?.bodyText && !getRichField(lifestyle, "bodyText") && !lifestyle?.image && !lifestyle?.mapIframeUrl;
  const [inventory, belmontPage] = await Promise.all([
    criteria ? getAustralianInventory() : undefined,
    useBelmontLifestyle ? getSEOPageBySlug("belmont-property-developers") : undefined,
  ]);
  const belmontLifestyle = belmontPage?.livingInCCSection;
  const displayPageData = belmontLifestyle?.mainHeading && belmontLifestyle.showSection !== false
    ? { ...pageData, livingInCCSection: belmontLifestyle }
    : pageData;
  const categoryProperties = inventory === undefined ? undefined : inventory === null ? null
    : filterAustralianProperties(inventory.filter((property) => property.status !== "sold-out"), criteria);
  const initialProperties =
    !criteria && (pageData.pageVariant === "developer" ||
    (pageData.pageVariant === "forSale" &&
      pageData.townhousesForYouSection?.showSection !== false))
      ? await getPropertiesForSale()
      : undefined;

  // Standard Inclusions for developer pages: use page-specific if set, else global (Home Page → Standard Inclusions).
  const standardInclusionsData: StandardInclusionsSectionData | null =
    pageData.pageVariant === "developer"
      ? convertPageStandardInclusionsToSectionData(
          pageData.standardInclusionsSection ?? null
        ) ?? (await getStandardInclusionsSection())
      : null;

  // Why Choose Us for developer pages: use global Sanity doc (homeWhyChooseUsSection).
  const whyChooseUsData: WhyChooseUsSectionData | null =
    pageData.pageVariant === "developer"
      ? await getWhyChooseUsSection()
      : null;

  // Buyer Pathways (First-Home Buyers + Property Investors) for developer pages – same as homepage.
  const buyerPathwaysData: HomeBuyerPathwaysSectionData | null =
    pageData.pageVariant === "developer"
      ? await getHomeBuyerPathwaysSection()
      : null;

  // Testimonials for developer pages – same as homepage (homeTestimonialsSection in Sanity).
  const testimonialsData: TestimonialsSectionData | null =
    pageData.pageVariant === "developer"
      ? await getTestimonialsSection()
      : null;

  // Off-the-Plan Confidence: global image fallback for developer pages (edit in Home Page → Off-the-Plan Confidence Section).
  const offPlanConfidenceImageFallback =
    pageData.pageVariant === "developer"
      ? (await getOffPlanConfidenceSection())?.image ?? null
      : null;

  const relatedPages = await getRelatedLinks("seoAndOtherPages", slug);

  return (
    <div>
      <PageStructuredData
        structuredData={pageData?.seoSettings?.structuredData}
      />
      <Navbar />
      <SEOSlugPageContent
        pageData={displayPageData}
        showHomeownersAndInvestorsTable={showHomeownersAndInvestorsTable}
        costValueData={costValueData}
        initialProperties={initialProperties}
        categoryProperties={categoryProperties}
        standardInclusionsData={standardInclusionsData}
        whyChooseUsData={whyChooseUsData}
        buyerPathwaysData={buyerPathwaysData}
        testimonialsData={testimonialsData}
        offPlanConfidenceImageFallback={offPlanConfidenceImageFallback}
      />
          <RelatedPages links={relatedPages} />
    </div>
  );
}
