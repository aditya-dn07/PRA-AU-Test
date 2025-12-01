import AboutPageClient from "@/components/about/AboutPageClient";
import { getAboutPageData } from "@/lib/about-page";

export default async function AboutPage() {
  const data = await getAboutPageData();

  return <AboutPageClient data={data} />;
}

