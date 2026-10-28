import type { Metadata } from "next";
import FAQsPageClient from "@/components/faqs/FAQsPageClient";
import { getFAQPageFresh } from "@/lib/faq-page-server";
import { convertSEOSettingsToMetadata } from "@/lib/page-seo";

/** Always render on request — no static cache of FAQ content */
export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function generateMetadata(): Promise<Metadata> {
  const { seoSettings } = await getFAQPageFresh();
  return convertSEOSettingsToMetadata(
    seoSettings,
    "FAQs | PRA Developments",
    "Frequently asked questions about PRA Developments and our Perth property projects.",
    "/faqs"
  );
}

export default async function FAQsPage() {
  const { pageData, seoSettings } = await getFAQPageFresh();
  return (
    <FAQsPageClient initialData={pageData} initialSeo={seoSettings} />
  );
}
