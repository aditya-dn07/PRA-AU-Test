import type { Metadata } from "next";
import Hero from "../components/homepage/Hero";
import Welcome from "../components/homepage/Welcome";
import WhatWeDo from "../components/homepage/WhatWeDo";
import AboutUs from "../components/homepage/AboutUs";
import WhyChooseUs from "../components/homepage/WhyChooseUs";
import Neighborhood from "../components/homepage/Neighborhood";
import CostValueInterest from "../components/homepage/CostValueInterest";
import Properties from "../components/homepage/Properties";
import HomeContactSection from "../components/homepage/HomeContactSection";
import BuildingPhilosophy from "../components/homepage/BuildingPhilosophy";
import FeaturedProperties from "../components/homepage/FeaturedProperties";
import ContactUs from "../components/homepage/ContactUs";
import Marquee from "../components/homepage/Marquee";
import Testimonials from "../components/Testimonials";
import LatestBlogs from "../components/homepage/LatestBlogs";
import FAQ from "../components/FAQ";
import GetInTouch from "../components/homepage/GetInTouch";
import {
  getPageSEOSettings,
  convertSEOSettingsToMetadata,
} from "@/lib/page-seo";
import PageStructuredData from "@/components/SEO/PageStructuredData";

export async function generateMetadata(): Promise<Metadata> {
  const seoSettings = await getPageSEOSettings("homeSEOSettings");
  return convertSEOSettingsToMetadata(
    seoSettings,
    "Property Developers in Christchurch | PRA Developments",
    "Welcome to PRA Developments, a dynamic, family-owned real estate development firm operating across New Zealand and Australia."
  );
}

export default async function Home() {
  const seoSettings = await getPageSEOSettings("homeSEOSettings");

  return (
    <div className="sentient-light">
      <PageStructuredData structuredData={seoSettings?.structuredData} />
      <Hero />
      <Welcome />
      <WhatWeDo />
      <CostValueInterest />
      <Properties />
      <HomeContactSection />
      <BuildingPhilosophy />
      <FeaturedProperties />
      <ContactUs />
      <Neighborhood />
      <WhyChooseUs />
      <Marquee />
      <AboutUs />
      <Testimonials />
      <LatestBlogs />
      <FAQ />
      <GetInTouch />
    </div>
  );
}
