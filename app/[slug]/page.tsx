import RelatedPages from "@/components/RelatedPages";
import { getRelatedLinks } from "@/lib/related-links";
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
import { getPropertiesForSale } from "@/lib/properties";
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
  const initialProperties =
    pageData.pageVariant === "developer" ||
    (pageData.pageVariant === "forSale" &&
      pageData.townhousesForYouSection?.showSection !== false)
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
        pageData={pageData}
        showHomeownersAndInvestorsTable={showHomeownersAndInvestorsTable}
        costValueData={costValueData}
        initialProperties={initialProperties}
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
