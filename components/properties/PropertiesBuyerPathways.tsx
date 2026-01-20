"use client";

import { useState, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { GoArrowRight } from "react-icons/go";
import {
  getPropertiesBuyerPathwaysSection,
  PropertiesBuyerPathwaysSectionData,
} from "@/lib/properties-buyer-pathways-section";
import { getSanityImageUrl } from "@/lib/sanity-image";

export default function PropertiesBuyerPathways() {
  const [pathwaysData, setPathwaysData] =
    useState<PropertiesBuyerPathwaysSectionData | null>(null);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "0px 0px -100px 0px" });

  useEffect(() => {
    const fetchPathwaysData = async () => {
      try {
        const data = await getPropertiesBuyerPathwaysSection();
        setPathwaysData(data);
      } catch (error) {
        console.error("Failed to fetch buyer pathways section:", error);
      }
    };

    fetchPathwaysData();
  }, []);

  // Fallback content
  const heading = pathwaysData?.heading || "Choose the Path That Fits You";
  const firstHomeBuyerTitle =
    pathwaysData?.firstHomeBuyerTitle || "First‑Home Buyers";
  const firstHomeBuyerDescription =
    pathwaysData?.firstHomeBuyerDescription ||
    "Affordable, practical homes with clear pricing and guidance throughout the process.";
  const firstHomeBuyerCtaText =
    pathwaysData?.firstHomeBuyerCtaText || "First‑Home Buyer Guide";
  const firstHomeBuyerCtaLink =
    pathwaysData?.firstHomeBuyerCtaLink || "/first-home-buyer-guide";
  const firstHomeBuyerImage = pathwaysData?.firstHomeBuyerImage
    ? getSanityImageUrl(pathwaysData.firstHomeBuyerImage)
    : "/properties/banner-bg.jpg";

  const investorTitle = pathwaysData?.investorTitle || "Investors";
  const investorDescription =
    pathwaysData?.investorDescription ||
    "Properties selected for location strength, demand, and long‑term value.";
  const investorCtaText = pathwaysData?.investorCtaText || "Investment Guide";
  const investorCtaLink =
    pathwaysData?.investorCtaLink || "/investment-guide";
  const investorImage = pathwaysData?.investorImage
    ? getSanityImageUrl(pathwaysData.investorImage)
    : "/properties/banner-bg.jpg";

  return (
    <section
      ref={ref}
      className="relative h-auto bg-gray-50 py-16 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-zinc-700 urw-bold">
            {heading}
          </h2>
        </motion.div>

        {/* Buyer Pathway Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* First-Home Buyers Card */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
            transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
            className="group"
          >
            <Link href={firstHomeBuyerCtaLink} className="block h-full">
              <div className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 h-full flex flex-col border-t-4 border-[#ffcb05]">
                {/* Image */}
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={firstHomeBuyerImage}
                    alt={firstHomeBuyerTitle}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>

                {/* Content */}
                <div className="p-8 flex flex-col flex-grow">
                  <h3 className="text-2xl md:text-3xl font-bold text-zinc-700 mb-4 urw-bold">
                    {firstHomeBuyerTitle}
                  </h3>
                  <p className="text-base md:text-lg text-zinc-600 sentient-light leading-relaxed mb-6 flex-grow">
                    {firstHomeBuyerDescription}
                  </p>
                  <div className="inline-flex items-center gap-2 text-[#ffcb05] hover:text-[#e6b800] transition-colors urw-bold text-base md:text-lg group-hover:gap-3 transition-all">
                    <span>{firstHomeBuyerCtaText}</span>
                    <GoArrowRight className="w-5 h-5" />
                  </div>
                </div>
              </div>
            </Link>
          </motion.div>

          {/* Investors Card */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
            transition={{ duration: 0.6, delay: 0.4, ease: "easeOut" }}
            className="group"
          >
            <Link href={investorCtaLink} className="block h-full">
              <div className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 h-full flex flex-col border-t-4 border-[#ffcb05]">
                {/* Image */}
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={investorImage}
                    alt={investorTitle}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>

                {/* Content */}
                <div className="p-8 flex flex-col flex-grow">
                  <h3 className="text-2xl md:text-3xl font-bold text-zinc-700 mb-4 urw-bold">
                    {investorTitle}
                  </h3>
                  <p className="text-base md:text-lg text-zinc-600 sentient-light leading-relaxed mb-6 flex-grow">
                    {investorDescription}
                  </p>
                  <div className="inline-flex items-center gap-2 text-[#ffcb05] hover:text-[#e6b800] transition-colors urw-bold text-base md:text-lg group-hover:gap-3 transition-all">
                    <span>{investorCtaText}</span>
                    <GoArrowRight className="w-5 h-5" />
                  </div>
                </div>
              </div>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
