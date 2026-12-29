import type { Metadata } from "next";
import PortfolioPageClient from "./PortfolioPageClient";
import { getPortfolioPageData } from "@/lib/portfolio-page";
import {
  getPageSEOSettings,
  convertSEOSettingsToMetadata,
} from "@/lib/page-seo";
import { getAustralianInventory } from "@/lib/properties";
import PageStructuredData from "@/components/SEO/PageStructuredData";

export async function generateMetadata(): Promise<Metadata> {
  const seoSettings = await getPageSEOSettings("portfolioSEOSettings");
  return convertSEOSettingsToMetadata(
    seoSettings,
    "Portfolio | PRA Developments",
    "View our portfolio of completed and current properties. Explore successful developments by PRA Developments across Australia.",
    "/portfolio"
  );
}

export default async function PortfolioPage() {
  const [pageData, seoSettings, inventory] = await Promise.all([
    getPortfolioPageData(),
    getPageSEOSettings("portfolioSEOSettings"),
    getAustralianInventory(),
  ]);

  const bannerSection = pageData?.bannerSection || null;

  return (
    <>
      <PageStructuredData structuredData={seoSettings?.structuredData} />
      <PortfolioPageClient bannerSection={bannerSection} inventory={inventory} />
    </>
  );
}
