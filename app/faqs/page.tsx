import FAQsPageClient from "@/components/faqs/FAQsPageClient";
import { getFAQPageFresh } from "@/lib/faq-page-server";

/** Always render on request — no static cache of FAQ content */
export const dynamic = "force-dynamic";
export const revalidate = 0;

export default async function FAQsPage() {
  const { pageData, seoSettings } = await getFAQPageFresh();
  return (
    <FAQsPageClient initialData={pageData} initialSeo={seoSettings} />
  );
}
