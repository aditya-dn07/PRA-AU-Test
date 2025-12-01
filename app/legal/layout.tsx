import type { Metadata } from "next";
import {
  getPageSEOSettings,
  convertSEOSettingsToMetadata,
} from "@/lib/page-seo";

export async function generateMetadata(): Promise<Metadata> {
  const seoSettings = await getPageSEOSettings("legalSEOSettings");
  return convertSEOSettingsToMetadata(
    seoSettings,
    "Legal | PRA Developments",
    "Legal information, terms and conditions, and important notices from PRA Developments."
  );
}

export default function LegalLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <>{children}</>;
}
