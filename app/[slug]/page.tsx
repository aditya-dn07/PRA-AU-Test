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
  getFeaturedPropertiesSection,
  type FeaturedPropertiesSectionData,
} from "@/lib/featured-properties-section";
import { getPropertiesForSale } from "@/lib/properties";
import {
  getWhyChooseUsSection,
  type WhyChooseUsSectionData,
} from "@/lib/why-choose-us-section";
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

  // Properties for developer pages: one section "Current Townhouse Developments" with property cards.
  const initialProperties =
    pageData.pageVariant === "developer"
      ? await getPropertiesForSale()
      : undefined;

  // Featured Properties for developer pages: use global Sanity doc or Perth dummy when empty.
  const featuredPropertiesRaw =
    pageData.pageVariant === "developer"
      ? await getFeaturedPropertiesSection()
      : null;
  const featuredPropertiesData: FeaturedPropertiesSectionData | null =
    featuredPropertiesRaw ??
    (pageData.pageVariant === "developer"
      ? {
          smallTitle: "Featured Properties",
          heading: "Step Inside Your Future Home",
          description:
            "Discover modern townhouse living in Perth – thoughtfully designed units with premium finishes, versatile layouts and strong appeal for owner-occupiers and investors in Belmont and beyond.",
        }
      : null);

  // Why Choose Us for developer pages: use global Sanity doc (homeWhyChooseUsSection).
  const whyChooseUsData: WhyChooseUsSectionData | null =
    pageData.pageVariant === "developer"
      ? await getWhyChooseUsSection()
      : null;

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
        featuredPropertiesData={featuredPropertiesData}
        whyChooseUsData={whyChooseUsData}
      />
    </div>
  );
}
