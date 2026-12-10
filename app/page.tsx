import type { Metadata } from "next";
import Hero from "../components/homepage/Hero";
import HolidayPopup from "../components/homepage/HolidayPopup";
import Welcome from "../components/homepage/Welcome";
import WhatWeDo from "../components/homepage/WhatWeDo";
import AboutUs from "../components/homepage/AboutUs";
import Marquee from "../components/homepage/Marquee";
import WhyChooseUs from "../components/homepage/WhyChooseUs";
import Neighborhood from "../components/homepage/Neighborhood";
import CostValueInterest from "../components/homepage/CostValueInterest";
import Properties from "../components/homepage/Properties";
import HomeContactSection from "../components/homepage/HomeContactSection";
import StandardInclusions from "../components/homepage/StandardInclusions";
import OffPlanConfidence from "../components/homepage/OffPlanConfidence";
import HowWeWork from "../components/homepage/HowWeWork";
import OurBuildingPhilosophy from "../components/homepage/OurBuildingPhilosophy";
import BuyerPathways from "../components/homepage/BuyerPathways";
import Testimonials from "../components/Testimonials";
import LatestBlogs from "../components/homepage/LatestBlogs";
import FAQ from "../components/FAQ";
import GetInTouch from "../components/homepage/GetInTouch";
import {
  getPageSEOSettings,
  convertSEOSettingsToMetadata,
} from "@/lib/page-seo";
import PageStructuredData from "@/components/SEO/PageStructuredData";
import { getHeroSection } from "@/lib/hero-section";
import { getHeaderSettings } from "@/lib/header-settings";
import { getWelcomeSection } from "@/lib/welcome-section";
import { getWhatWeDoSection } from "@/lib/what-we-do-section";
import { getCostValueInterestSection } from "@/lib/cost-value-interest-section";
import { getPropertiesSection } from "@/lib/properties-section";
import { getPropertiesForSale } from "@/lib/properties";
import { getHomeContactSection } from "@/lib/home-contact-section";
import { getBuildingPhilosophySection } from "@/lib/building-philosophy-section";
import { getHomeBuyerPathwaysSection } from "@/lib/buyer-pathways-section";
import { getStandardInclusionsSection } from "@/lib/standard-inclusions-section";
import { getOffPlanConfidenceSection } from "@/lib/off-plan-confidence-section";
import { getHomeHowWeWorkSection } from "@/lib/home-how-we-work-section";
import { getWhyChooseUsSection } from "@/lib/why-choose-us-section";
import { getNeighborhoodSection } from "@/lib/neighborhood-section";
import { getAboutUsSection } from "@/lib/about-us-section";
import { getMarqueeSection } from "@/lib/marquee-section";
import { getTestimonialsSection } from "@/lib/testimonials-section";
import { getLatestBlogsSection } from "@/lib/blogs";
import { getFAQSection } from "@/lib/faq-section";
import { getGetInTouchSection } from "@/lib/get-in-touch-section";
import type { FAQProps } from "@/components/FAQ";
import type { GetInTouchProps } from "@/components/homepage/GetInTouch";

// Ensure home page is always server-rendered with fresh Sanity data (no static cache / flash of old content)
export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function generateMetadata(): Promise<Metadata> {
  const seoSettings = await getPageSEOSettings("homeSEOSettings");
  return convertSEOSettingsToMetadata(
    seoSettings,
    "Property Developers in Perth | PRA Developments",
    "Welcome to PRA Developments – premium property development in Perth, Western Australia.",
    "/"
  );
}

export default async function Home() {
  const [seoSettings, heroData, headerData, welcomeData, whatWeDoData, costValueData, propertiesSectionData, propertiesForSale, homeContactData, buildingPhilosophyData, buyerPathwaysData, standardInclusionsData, offPlanData, howWeWorkData, whyChooseUsData, neighborhoodData, aboutUsData, marqueeData, testimonialsData, latestBlogsData, faqData, getInTouchData] =
    await Promise.all([
      getPageSEOSettings("homeSEOSettings"),
      getHeroSection(),
      getHeaderSettings(),
      getWelcomeSection(),
      getWhatWeDoSection(),
      getCostValueInterestSection(),
      getPropertiesSection(),
      getPropertiesForSale(),
      getHomeContactSection(),
      getBuildingPhilosophySection(),
      getHomeBuyerPathwaysSection(),
      getStandardInclusionsSection(),
      getOffPlanConfidenceSection(),
      getHomeHowWeWorkSection(),
      getWhyChooseUsSection(),
      getNeighborhoodSection(),
      getAboutUsSection(),
      getMarqueeSection(),
      getTestimonialsSection(),
      getLatestBlogsSection(),
      getFAQSection(),
      getGetInTouchSection(),
    ]);

  return (
    <div className="sentient-light">
      <HolidayPopup />
      <PageStructuredData structuredData={seoSettings?.structuredData} />
      <Hero initialHeroData={heroData} initialHeaderData={headerData} />
      <Welcome initialData={welcomeData} />
      <CostValueInterest initialData={costValueData} />
      <WhatWeDo initialData={whatWeDoData} />
      <Properties
        initialSectionData={propertiesSectionData}
        initialProperties={propertiesForSale}
      />
      <HomeContactSection initialData={homeContactData} />
      <OurBuildingPhilosophy initialData={buildingPhilosophyData} />
      <BuyerPathways initialData={buyerPathwaysData} />
      <StandardInclusions initialData={standardInclusionsData} />
      <OffPlanConfidence initialData={offPlanData} />
      <HowWeWork initialData={howWeWorkData} />
      <WhyChooseUs initialData={whyChooseUsData} />
      <Neighborhood initialData={neighborhoodData} />
      <Marquee initialData={marqueeData} />
      <AboutUs initialData={aboutUsData} />
      <Testimonials initialData={testimonialsData} />
      <LatestBlogs initialData={latestBlogsData} />
      <FAQ {...({ initialData: faqData } as FAQProps)} />
      <GetInTouch {...({ initialData: getInTouchData } as GetInTouchProps)} />
    </div>
  );
}
