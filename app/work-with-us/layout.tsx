import type { Metadata } from "next";
import {
  getPageSEOSettings,
  convertSEOSettingsToMetadata,
} from "@/lib/page-seo";

export async function generateMetadata(): Promise<Metadata> {
  const seoSettings = await getPageSEOSettings("workWithUsSEOSettings");
  return convertSEOSettingsToMetadata(
    seoSettings,
    "Work With Us | PRA Developments",
    "Join PRA Developments as a contractor or partner. Work with us to build exceptional properties in Christchurch."
  );
}

export default function WorkWithUsLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <>{children}</>;
}
