import type { Metadata } from "next";
import {
  getPageSEOSettings,
  convertSEOSettingsToMetadata,
} from "@/lib/page-seo";

export async function generateMetadata(): Promise<Metadata> {
  const seoSettings = await getPageSEOSettings("privacyPolicySEOSettings");
  return convertSEOSettingsToMetadata(
    seoSettings,
    "Privacy Policy | PRA Developments",
    "Read PRA Developments' privacy policy and learn how we protect your personal information."
  );
}

export default function PrivacyPolicyLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <>{children}</>;
}
