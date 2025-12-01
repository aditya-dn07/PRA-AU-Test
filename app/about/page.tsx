import type { Metadata } from "next";
import AboutPageClient from "@/components/about/AboutPageClient";
import Footer from "@/components/Footer";
import { getAboutPageData } from "@/lib/about-page";
import {
  getPageSEOSettings,
  convertSEOSettingsToMetadata,
} from "@/lib/page-seo";
import PageStructuredData from "@/components/SEO/PageStructuredData";

export async function generateMetadata(): Promise<Metadata> {
  const seoSettings = await getPageSEOSettings("aboutSEOSettings");
  return convertSEOSettingsToMetadata(
    seoSettings,
    "About Us | PRA Developments",
    "Learn about PRA Developments, a dynamic, family-owned real estate development firm operating across New Zealand and Australia."
  );
}

export default async function AboutPage() {
  const [data, seoSettings] = await Promise.all([
    getAboutPageData(),
    getPageSEOSettings("aboutSEOSettings"),
  ]);

  return (
    <>
      <PageStructuredData structuredData={seoSettings?.structuredData} />
      <AboutPageClient data={data} />
      <Footer />
    </>
  );
}

