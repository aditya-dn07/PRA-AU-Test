import type { Metadata } from "next";
import MediaPageClient from "@/components/media/MediaPageClient";
import { getMediaPageData } from "@/lib/media-page";
import {
  getPageSEOSettings,
  convertSEOSettingsToMetadata,
} from "@/lib/page-seo";
import PageStructuredData from "@/components/SEO/PageStructuredData";

export async function generateMetadata(): Promise<Metadata> {
  const seoSettings = await getPageSEOSettings("mediaSEOSettings");
  return convertSEOSettingsToMetadata(
    seoSettings,
    "Media | PRA Developments",
    "View our latest media coverage, press releases, and news about PRA Developments.",
    "/media"
  );
}

export default async function MediaPage() {
  const [data, seoSettings] = await Promise.all([
    getMediaPageData(),
    getPageSEOSettings("mediaSEOSettings"),
  ]);

  return (
    <>
      <PageStructuredData structuredData={seoSettings?.structuredData} />
      <MediaPageClient data={data} />
    </>
  );
}
