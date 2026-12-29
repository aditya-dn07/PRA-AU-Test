import HowWeBuildPageClient from "./HowWeBuildPageClient";
import { getHowWeBuildPageData } from "@/lib/how-we-build-page";
import { getPageSEOSettings } from "@/lib/page-seo";
import { getTestimonialsSection } from "@/lib/testimonials-section";

export default async function HowWeBuildPage() {
  const [data, seoSettings, testimonials] = await Promise.all([
    getHowWeBuildPageData(),
    getPageSEOSettings("howWeBuildSEOSettings"),
    getTestimonialsSection(),
  ]);

  return <HowWeBuildPageClient data={data} seoSettings={seoSettings} testimonials={testimonials} />;
}
