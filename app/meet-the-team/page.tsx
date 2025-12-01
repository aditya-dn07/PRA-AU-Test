import type { Metadata } from "next";
import MeetTheTeamPageClient from "@/components/team/MeetTheTeamPageClient";
import Footer from "@/components/Footer";
import { getTeamPageData } from "@/lib/team-page";
import {
  getPageSEOSettings,
  convertSEOSettingsToMetadata,
} from "@/lib/page-seo";
import PageStructuredData from "@/components/SEO/PageStructuredData";

export async function generateMetadata(): Promise<Metadata> {
  const seoSettings = await getPageSEOSettings("teamSEOSettings");
  return convertSEOSettingsToMetadata(
    seoSettings,
    "Meet The Team | PRA Developments",
    "Meet the team behind PRA Developments, dedicated to delivering exceptional real estate experiences."
  );
}

export default async function MeetTheTeamPage() {
  const [data, seoSettings] = await Promise.all([
    getTeamPageData(),
    getPageSEOSettings("teamSEOSettings"),
  ]);

  return (
    <>
      <PageStructuredData structuredData={seoSettings?.structuredData} />
      <MeetTheTeamPageClient data={data} />
      <Footer />
    </>
  );
}

