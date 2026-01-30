import InvestorsPageClient from "@/components/investors/InvestorsPageClient";
import { getInvestorsPageData } from "@/lib/investors-page";
import { getPageSEOSettings } from "@/lib/page-seo";
import { getTestimonialsSection } from "@/lib/testimonials-section";
import PageStructuredData from "@/components/SEO/PageStructuredData";

export default async function InvestorsPage() {
  const [data, seoSettings, testimonialsData] = await Promise.all([
    getInvestorsPageData(),
    getPageSEOSettings("investorsSEOSettings"),
    getTestimonialsSection(),
  ]);

  return (
    <>
      <PageStructuredData structuredData={seoSettings?.structuredData} />
      <InvestorsPageClient
        data={data}
        testimonialsData={testimonialsData}
      />
    </>
  );
}
