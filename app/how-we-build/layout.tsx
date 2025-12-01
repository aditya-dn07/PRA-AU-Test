import type { Metadata } from "next";
import {
  getPageSEOSettings,
  convertSEOSettingsToMetadata,
} from "@/lib/page-seo";

export async function generateMetadata(): Promise<Metadata> {
  const seoSettings = await getPageSEOSettings("howWeBuildSEOSettings");
  return convertSEOSettingsToMetadata(
    seoSettings,
    "How We Build | PRA Developments",
    "Discover our building process and how we create exceptional properties in Christchurch."
  );
}

export default function HowWeBuildLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <>{children}</>;
}
