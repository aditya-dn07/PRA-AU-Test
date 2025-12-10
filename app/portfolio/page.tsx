import type { Metadata } from "next";
import PortfolioPageClient from "./PortfolioPageClient";
import { getPortfolioPageData } from "@/lib/portfolio-page";
import {
  getPageSEOSettings,
  convertSEOSettingsToMetadata,
} from "@/lib/page-seo";
import PageStructuredData from "@/components/SEO/PageStructuredData";

export async function generateMetadata(): Promise<Metadata> {
  const seoSettings = await getPageSEOSettings("portfolioSEOSettings");
  return convertSEOSettingsToMetadata(
    seoSettings,
    "Portfolio | PRA Developments",
    "View our portfolio of completed and sold-out properties. Explore successful developments by PRA Developments across New Zealand and Australia."
  );
}

export default async function PortfolioPage() {
  const [pageData, seoSettings] = await Promise.all([
    getPortfolioPageData(),
    getPageSEOSettings("portfolioSEOSettings"),
  ]);

  const bannerSection = pageData?.bannerSection || null;

  return (
    <>
      <PageStructuredData structuredData={seoSettings?.structuredData} />
      <PortfolioPageClient bannerSection={bannerSection} />
    </>
  );
}
