import type { Metadata } from "next";
import {
  getPageSEOSettings,
  convertSEOSettingsToMetadata,
} from "@/lib/page-seo";

export async function generateMetadata(): Promise<Metadata> {
  const seoSettings = await getPageSEOSettings("resourcesSEOSettings");
  return convertSEOSettingsToMetadata(
    seoSettings,
    "Resources | PRA Developments",
    "Explore resources, guides, and helpful information from PRA Developments."
  );
}

export default function ResourcesLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <>{children}</>;
}
