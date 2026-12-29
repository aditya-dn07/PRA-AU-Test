import type { Metadata } from "next";
import PropertiesPageClient from "./PropertiesPageClient";
import { getPropertiesPageData } from "@/lib/properties-page";
import {
  getPageSEOSettings,
  convertSEOSettingsToMetadata,
} from "@/lib/page-seo";
import PageStructuredData from "@/components/SEO/PageStructuredData";
import { getAustralianInventory } from "@/lib/properties";
import { propertyCriteriaFromQuery } from "@/lib/property-filters";

export async function generateMetadata(): Promise<Metadata> {
  const seoSettings = await getPageSEOSettings("propertiesSEOSettings");
  return convertSEOSettingsToMetadata(
    seoSettings,
    "Properties | PRA Developments",
    "Explore our premium properties for sale in Perth and Western Australia. Browse available homes, townhouses, and developments from PRA Developments.",
    "/properties"
  );
}

export default async function PropertiesPage({ searchParams }: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const [pageData, seoSettings, inventory, query] = await Promise.all([
    getPropertiesPageData(),
    getPageSEOSettings("propertiesSEOSettings"),
    getAustralianInventory(),
    searchParams,
  ]);

  const bannerSection = pageData?.bannerSection || null;

  return (
    <>
      <PageStructuredData structuredData={seoSettings?.structuredData} />
      <PropertiesPageClient
        bannerSection={bannerSection}
        inventory={inventory}
        criteria={propertyCriteriaFromQuery(query)}
      />
    </>
  );
}
