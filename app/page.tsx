import type { Metadata } from "next";
import Hero from "../components/homepage/Hero";
import HolidayPopup from "../components/homepage/HolidayPopup";
import Welcome from "../components/homepage/Welcome";
import AboutUs from "../components/homepage/AboutUs";
import Marquee from "../components/homepage/Marquee";
import WhyChooseUs from "../components/homepage/WhyChooseUs";
import Neighborhood from "../components/homepage/Neighborhood";
import BuyingSections from "../components/homepage/BuyingSections";
import CostValueInterest from "../components/homepage/CostValueInterest";
import Properties from "../components/homepage/Properties";
import HomeContactSection from "../components/homepage/HomeContactSection";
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
import { getWelcomeSection } from "@/lib/welcome-section";
import { getCostValueInterestSection } from "@/lib/cost-value-interest-section";
import { getPropertiesSection } from "@/lib/properties-section";
import { getAustralianInventory, getPropertyBySlug } from "@/lib/properties";
import { getFeaturedPropertiesSection } from "@/lib/featured-properties-section";
import { FeaturedAustralianProperty, InteriorShowcase } from "@/components/homepage/HomePropertyShowcase";
import ContactUs from "@/components/homepage/ContactUs";
import { getHomeContactSection } from "@/lib/home-contact-section";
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
  const [
    seoSettings, heroData, welcomeData, costValueData, propertiesSectionData,
    inventory, homeContactData, whyChooseUsData, neighborhoodData, aboutUsData,
    marqueeData, testimonialsData, latestBlogsData, faqData, getInTouchData, showcase,
  ] = await Promise.all([
    getPageSEOSettings("homeSEOSettings"), getHeroSection(), getWelcomeSection(),
    getCostValueInterestSection(), getPropertiesSection(), getAustralianInventory(),
    getHomeContactSection(), getWhyChooseUsSection(), getNeighborhoodSection(),
    getAboutUsSection(), getMarqueeSection(), getTestimonialsSection(), getLatestBlogsSection(),
    getFAQSection(), getGetInTouchSection(), getFeaturedPropertiesSection(),
  ]);
  const featured = inventory?.find((property) => property.slug === (showcase?.propertySlug || "5-perman-place"));
  const featuredDetails = featured ? await getPropertyBySlug(featured.slug) : null;
  const featuredIntro = showcase?.propertySlug ? showcase.propertyIntro
    : "A completed PRA Developments project in Kewdale, Perth.";

  return (
    <div className="sentient-light">
      <HolidayPopup />
      <PageStructuredData structuredData={seoSettings?.structuredData} />
      <Hero initialHeroData={heroData} />
      <Welcome initialData={welcomeData} />
      <CostValueInterest initialData={costValueData} />
      <Properties
        initialSectionData={propertiesSectionData}
        initialProperties={inventory?.filter(({ status }) => status !== "sold-out") ?? []}
      />
      <div className={featured && featuredDetails?.image
        ? "grid gap-10 px-4 py-12 sm:px-8 lg:grid-cols-[minmax(0,65fr)_minmax(0,35fr)] lg:gap-16 lg:py-16"
        : "mx-auto max-w-7xl px-4 py-12 sm:px-8 lg:py-16"}
      >
        <InteriorShowcase settings={showcase} />
        {featured && featuredDetails?.image && (
          <FeaturedAustralianProperty listing={featured} details={featuredDetails} description={featuredIntro} />
        )}
      </div>
      <HomeContactSection initialData={homeContactData} />
      <Neighborhood initialData={neighborhoodData} />
      <WhyChooseUs initialData={whyChooseUsData} />
      <BuyingSections />
      <Marquee initialData={marqueeData} />
      <AboutUs initialData={aboutUsData} />
      <Testimonials initialData={testimonialsData} />
      <LatestBlogs initialData={latestBlogsData} />
      <FAQ {...({ initialData: faqData } as FAQProps)} />
      <GetInTouch {...({ initialData: getInTouchData } as GetInTouchProps)} />
      <ContactUs />
    </div>
  );
}
