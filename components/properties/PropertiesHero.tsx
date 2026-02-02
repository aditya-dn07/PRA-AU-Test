"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { GoArrowRight } from "react-icons/go";
import { useState, useEffect } from "react";
import {
  getPropertiesHeroSection,
  PropertiesHeroSectionData,
} from "@/lib/properties-hero-section";
import { getSanityImageUrl } from "@/lib/sanity-image";

export default function PropertiesHero() {
  const [heroData, setHeroData] = useState<PropertiesHeroSectionData | null>(
    null
  );

  useEffect(() => {
    const fetchHeroData = async () => {
      try {
        const data = await getPropertiesHeroSection();
        setHeroData(data);
      } catch (error) {
        console.error("Failed to fetch properties hero section:", error);
      }
    };
    fetchHeroData();
  }, []);

  const handlePrimaryClick = () => {
    const link = heroData?.primaryCtaLink || "#properties-grid";
    if (link.startsWith("#")) {
      const section = document.getElementById(link.substring(1));
      if (section) {
        section.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      window.location.href = link;
    }
  };

  // Split title and highlight the specified portion
  const renderTitle = () => {
    const title = (heroData?.title || "Properties for Sale in Perth").trim();
    const highlightedText = heroData?.highlightedText?.trim() || "in Perth";

    if (!highlightedText) {
      // If no highlighted text, just return the title
      return <span className="block">{title}</span>;
    }

    // Case-insensitive search for the highlighted text
    const titleLower = title.toLowerCase();
    const highlightedLower = highlightedText.toLowerCase();
    const index = titleLower.indexOf(highlightedLower);

    if (index === -1) {
      // If highlighted text not found in title, append it as a separate highlighted line
      // This handles cases where the title doesn't include the highlighted portion
      return (
        <>
          <span className="block">{title}</span>
          <span className="block text-[#ffcb05] mt-2">{highlightedText}</span>
        </>
      );
    }

    // Use the actual case from the title for the highlighted portion
    const actualHighlightedText = title.substring(
      index,
      index + highlightedText.length
    );
    const before = title.substring(0, index).trim();
    const after = title.substring(index + actualHighlightedText.length).trim();

    return (
      <>
        {before && <span className="block">{before}</span>}
        <span className="block text-[#ffcb05] mt-2">
          {actualHighlightedText}
          {after && <span className="text-white"> {after}</span>}
        </span>
      </>
    );
  };

  // Parse supporting line with bullet points
  const parseSupportingLine = (line: string) => {
    const items = line.split("•").map((item) => item.trim()).filter(Boolean);
    return items;
  };

  const backgroundImageUrl = heroData?.backgroundImage
    ? getSanityImageUrl(heroData.backgroundImage)
    : "/properties/banner-bg.jpg";

  return (
    <section className="relative min-h-[70vh] h-[75vh] sm:h-[80vh] md:h-[85vh] lg:h-[90vh] w-full bg-cover bg-center bg-no-repeat bg-gray-900 overflow-hidden pt-16 sm:pt-20 md:pt-24 lg:pt-28 xl:pt-32 pb-16 sm:pb-20 md:pb-24 lg:pb-28 xl:pb-32">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105 transition-transform duration-700 hover:scale-100"
        style={{
          backgroundImage: `url('${backgroundImageUrl}')`,
        }}
      >
        {/* Gradient overlay for better text readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70"></div>
        <div className="absolute inset-0 bg-black/30"></div>
      </div>

      {/* Decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-transparent via-transparent to-black/20"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex items-center justify-center py-12 sm:py-16 md:py-20 lg:py-24 xl:py-28">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 md:px-10 lg:px-12 xl:px-16 text-center text-white">
          <motion.div
            className="flex flex-col items-center justify-center space-y-6 sm:space-y-7 md:space-y-8 lg:space-y-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            {/* H1 Title */}
            <motion.h1
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold urw-bold leading-[1.15] tracking-tight"
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{
                duration: 0.9,
                ease: [0.22, 1, 0.36, 1],
                delay: 0.2,
              }}
            >
              {renderTitle()}
            </motion.h1>

            {/* Subheading */}
            <motion.p
              className="text-lg sm:text-xl md:text-2xl lg:text-3xl max-w-5xl mx-auto text-white/95 font-light leading-relaxed mt-2 sm:mt-4 md:mt-6"
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{
                duration: 0.8,
                ease: [0.22, 1, 0.36, 1],
                delay: 0.4,
              }}
            >
              {heroData?.subheading ||
                "Explore available and upcoming properties by PRA Developments — with a current focus on Belmont and surrounding Perth suburbs."}
            </motion.p>

            {/* Supporting Line */}
            {heroData?.supportingLine && (
              <motion.div
                className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 md:gap-5 text-base md:text-lg lg:text-xl text-white/85 font-light mt-4 sm:mt-6"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{
                  duration: 0.8,
                  ease: [0.22, 1, 0.36, 1],
                  delay: 0.6,
                }}
              >
                {parseSupportingLine(heroData.supportingLine).map(
                  (item, index, array) => (
                    <span key={index} className="flex items-center">
                      <span className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-[#ffcb05]"></span>
                        {item}
                      </span>
                      {index < array.length - 1 && (
                        <span className="text-white/40 mx-3">•</span>
                      )}
                    </span>
                  )
                )}
              </motion.div>
            )}

            {/* CTA Buttons */}
            <motion.div
              className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-5 md:gap-6 mt-8 sm:mt-10 md:mt-12 lg:mt-14"
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{
                duration: 0.8,
                ease: [0.22, 1, 0.36, 1],
                delay: 0.8,
              }}
            >
              {/* Primary CTA */}
              <motion.button
                onClick={handlePrimaryClick}
                className="bg-[#ffcb05] text-black px-8 md:px-10 py-4 md:py-5 rounded-full font-semibold hover:bg-[#e6b800] transition-all duration-300 urw-bold text-sm md:text-base tracking-[0.2em] uppercase group flex items-center gap-3 shadow-lg hover:shadow-xl hover:scale-105"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
              >
                <span>
                  {heroData?.primaryCtaText || "👉 View Available Properties"}
                </span>
                <GoArrowRight className="text-xl md:text-2xl group-hover:translate-x-2 transition-transform duration-300" />
              </motion.button>

              {/* Secondary CTA */}
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
              >
                <Link
                  href={heroData?.secondaryCtaLink || "/contact-us"}
                  className="border-2 border-white/90 text-white px-8 md:px-10 py-4 md:py-5 rounded-full font-semibold hover:bg-white hover:text-black transition-all duration-300 urw-bold text-sm md:text-base tracking-[0.2em] uppercase group flex items-center gap-3 backdrop-blur-sm bg-white/5 hover:bg-white"
                >
                  <span>
                    {heroData?.secondaryCtaText ||
                      "👉 Contact for Pricing & Availability"}
                  </span>
                  <GoArrowRight className="text-xl md:text-2xl group-hover:translate-x-2 transition-transform duration-300" />
                </Link>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>

    </section>
  );
}
