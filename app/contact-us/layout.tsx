import type { Metadata } from "next";
import {
  getPageSEOSettings,
  convertSEOSettingsToMetadata,
} from "@/lib/page-seo";
import PageStructuredData from "@/components/SEO/PageStructuredData";

export async function generateMetadata(): Promise<Metadata> {
  // Since there's no contactSEOSettings, use default metadata
  return {
    title: "Contact Us | PRA Developments",
    description: "Get in touch with PRA Developments. Contact us for property inquiries, land sales, or general questions about our developments in Christchurch.",
  };
}

export default async function ContactUsLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Since there's no contactSEOSettings schema, we'll use null for structured data
  return (
    <>
      <PageStructuredData structuredData={undefined} />
      {children}
    </>
  );
}

