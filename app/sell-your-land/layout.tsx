import type { Metadata } from "next";
import {
  getPageSEOSettings,
  convertSEOSettingsToMetadata,
} from "@/lib/page-seo";

export async function generateMetadata(): Promise<Metadata> {
  const seoSettings = await getPageSEOSettings("sellYourLandSEOSettings");
  return convertSEOSettingsToMetadata(
    seoSettings,
    "Sell Your Land | PRA Developments",
    "Sell your land to PRA Developments. We're actively seeking land for development in Christchurch."
  );
}

export default function SellYourLandLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <>{children}</>;
}
