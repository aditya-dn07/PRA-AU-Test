"use client";

import Navbar from "@/components/Navbar";
import Link from "next/link";
import { useEffect, useState } from "react";
import Footer from "@/components/Footer";
import WhyWorkWithUs from "@/components/workwithus/WhyWorkWithUs";
import BecomeContractor from "@/components/workwithus/BecomeContractor";
import RaisingTheBar from "@/components/workwithus/RaisingTheBar";
import {
  getWorkWithUsPageData,
  type WorkWithUsBannerSection,
  type WorkWithUsPageData,
} from "@/lib/work-with-us-page";
import { getSanityImageUrl } from "@/lib/sanity-image";
import { getPageSEOSettings } from "@/lib/page-seo";
import PageStructuredData from "@/components/SEO/PageStructuredData";

export default function WorkWithUsPage() {
  const [data, setData] = useState<WorkWithUsPageData | null>(null);
  const [seoSettings, setSeoSettings] = useState<any>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [pageData, seoData] = await Promise.all([
          getWorkWithUsPageData(),
          getPageSEOSettings("workWithUsSEOSettings"),
        ]);
        setData(pageData);
        setSeoSettings(seoData);
      } catch (error) {
        console.error("Failed to fetch Work With Us page data:", error);
      }
    };

    fetchData();
  }, []);

  const banner: WorkWithUsBannerSection | null | undefined = data?.bannerSection;
  const bannerTitle = banner?.title || "Work With Us";
  const breadcrumbLabel = banner?.breadcrumbLabel || "Work With Us";
  const bannerBackground =
    (banner?.backgroundImage && getSanityImageUrl(banner.backgroundImage)) ||
    "/workwithus/banner-bg.webp";

  return (
    <>
      <PageStructuredData structuredData={seoSettings?.structuredData} />
      <Navbar />
      
      {/* Banner Section */}
      <section 
        className="relative h-[30vh] md:h-[50vh] w-full bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('${bannerBackground}')`
        }}
      >
        <div className="absolute inset-0 bg-black/40 bg-opacity-40 flex flex-col items-center justify-center">
          <h1 className="text-4xl md:text-6xl lg:text-7xl urw-bold text-white text-center">
            {bannerTitle}
          </h1>
        </div>
        
        {/* Bottom Section with Divider and Breadcrumb */}
        <div className="absolute bottom-0 left-0 right-0 pb-8">
          {/* Divider Line */}
          <div className="w-full h-[1px] bg-white/30 mb-6"></div>
          
          {/* Breadcrumb */}
          <nav className="flex items-center justify-center space-x-2 text-white text-sm">
            <Link href="/" className="block relative group">
              <span className="relative z-10">Home</span>
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-white transition-all duration-300 group-hover:w-full"></span>
            </Link>
            <span className="text-gray-300">/</span>
            <span>{breadcrumbLabel}</span>
          </nav>
        </div>
      </section>

      {/* Why Work With Us Section */}
      <WhyWorkWithUs data={data?.whyWorkWithUsSection} />

      {/* Become Contractor Section */}
      <BecomeContractor data={data?.becomeContractorSection} />

      {/* Raising The Bar Section */}
      <RaisingTheBar data={data?.raisingTheBarSection} />
      
      <Footer />
    </>
  );
}
