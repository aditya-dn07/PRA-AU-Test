import type { Metadata } from "next";
import {
  getPageSEOSettings,
  convertSEOSettingsToMetadata,
} from "@/lib/page-seo";

export async function generateMetadata(): Promise<Metadata> {
  const seoSettings = await getPageSEOSettings("investorsSEOSettings");
  return convertSEOSettingsToMetadata(
    seoSettings,
    "Investors | PRA Developments",
    "Invest in PRA Developments – property development opportunities for investors in Perth, Australia.",
    "/investors"
  );
}

export default function InvestorsLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <>{children}</>;
}
