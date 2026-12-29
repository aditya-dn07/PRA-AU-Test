import SellYourLandPageClient from "./SellYourLandPageClient";
import { getSellYourLandPageData } from "@/lib/sell-your-land-page";
import { getPageSEOSettings } from "@/lib/page-seo";
import { getTestimonialsSection } from "@/lib/testimonials-section";

export default async function SellYourLandPage() {
  const [data, seoSettings, testimonials] = await Promise.all([
    getSellYourLandPageData(),
    getPageSEOSettings("sellYourLandSEOSettings"),
    getTestimonialsSection(),
  ]);

  return <SellYourLandPageClient data={data} seoSettings={seoSettings} testimonials={testimonials} />;
}
