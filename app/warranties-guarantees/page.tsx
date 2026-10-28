import type { Metadata } from "next";
import WarrantiesGuaranteesPageClient from "@/components/warranties-guarantees/WarrantiesGuaranteesPageClient";
import { getWarrantiesGuaranteesPageData } from "@/lib/warranties-guarantees-page";
import {
  getPageSEOSettings,
  convertSEOSettingsToMetadata,
} from "@/lib/page-seo";
import PageStructuredData from "@/components/SEO/PageStructuredData";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const seoSettings =
    await getPageSEOSettings("warrantiesGuaranteesSEOSettings");
  return convertSEOSettingsToMetadata(
    seoSettings,
    "Townhouse Warranties & Guarantees in Perth | PRA Developments",
    "Understand the warranties and guarantees that protect your investment when buying a new townhouse in Perth. PRA Developments offers clarity and peace of mind.",
    "/warranties-guarantees",
  );
}

export default async function WarrantiesGuaranteesPage() {
  const [data, seoSettings] = await Promise.all([
    getWarrantiesGuaranteesPageData(),
    getPageSEOSettings("warrantiesGuaranteesSEOSettings"),
  ]);

  return (
    <>
      <PageStructuredData structuredData={seoSettings?.structuredData} />
      <WarrantiesGuaranteesPageClient data={data} />
    </>
  );
}
