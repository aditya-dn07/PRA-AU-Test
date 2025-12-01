import type { Metadata } from "next";
import {
  getPageSEOSettings,
  convertSEOSettingsToMetadata,
} from "@/lib/page-seo";

export async function generateMetadata(): Promise<Metadata> {
  const seoSettings = await getPageSEOSettings("accessibilitySEOSettings");
  return convertSEOSettingsToMetadata(
    seoSettings,
    "Accessibility | PRA Developments",
    "Learn about PRA Developments' commitment to digital and physical accessibility."
  );
}

export default function AccessibilityLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <>{children}</>;
}
