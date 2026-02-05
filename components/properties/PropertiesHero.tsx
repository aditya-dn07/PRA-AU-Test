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
          <span className="block text-[#ffcb05] mt-1">{highlightedText}</span>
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
        <span className="block text-[#ffcb05] mt-1">
          {actualHighlightedText}
          {after && <span className="text-white"> {after}</span>}
        </span>
      </>
    );
  };

  // Badges: from supportingLine (parsed) or homepage-style defaults
  const defaultBadges = [
    "Australian‑Standard Warranty",
    "Transparent Fixed Pricing",
    "Proven Track Record",
  ];
  const badgeLabels =
    heroData?.supportingLine?.trim()
      ? heroData.supportingLine
          .split("•")
          .map((s) => s.trim())
          .filter(Boolean)
      : defaultBadges;

  const backgroundImageUrl = heroData?.backgroundImage
    ? getSanityImageUrl(heroData.backgroundImage)
    : "/properties/banner-bg.jpg";

  // Encode URL for safe use in CSS (handles special chars, query params)
  const safeBgUrl =
    typeof backgroundImageUrl === "string"
      ? backgroundImageUrl.replace(/'/g, "%27")
      : "";

  return (
    <section
      className="relative w-full min-h-[420px] sm:min-h-[55vh] bg-gray-900 overflow-hidden pt-20 sm:pt-24 md:pt-28 pb-12 sm:pb-16 md:pb-20"
      style={{ scrollMarginTop: "5rem" }}
    >
      {/* Background Image - explicit size/position for cross-browser consistency */}
      <div
        className="absolute inset-0 scale-105 transition-transform duration-700 hover:scale-100"
        style={{
          backgroundImage: safeBgUrl ? `url("${safeBgUrl}")` : undefined,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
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
      <div className="relative z-10 flex min-h-[360px] sm:min-h-[45vh] items-center justify-center py-8 sm:py-10 md:py-12">
        <div className="max-w-5xl mx-auto px-6 sm:px-8 md:px-10 text-center text-white">
          <motion.div
            className="flex flex-col items-center justify-center space-y-4 sm:space-y-5 md:space-y-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            {/* H1 Title */}
            <motion.h1
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold urw-bold leading-[1.2] tracking-tight"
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
              className="text-base sm:text-lg md:text-xl max-w-3xl mx-auto text-white/95 font-light leading-relaxed"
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

            {/* Badges – same style as homepage Hero */}
            {badgeLabels.length > 0 && (
              <motion.ul
                className="flex flex-wrap items-center justify-center gap-3 md:gap-4"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{
                  duration: 0.8,
                  ease: [0.22, 1, 0.36, 1],
                  delay: 0.6,
                }}
                aria-label="Support badges"
              >
                {badgeLabels.map((label, index) => (
                  <li key={index}>
                    <span
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-white text-sm md:text-base border border-white/25 bg-black/40"
                      style={{
                        WebkitBackdropFilter: "blur(4px)",
                        backdropFilter: "blur(4px)",
                      }}
                    >
                      <span className="text-white/90 shrink-0" aria-hidden>
                        ✓
                      </span>
                      <span className="font-medium">{label}</span>
                    </span>
                  </li>
                ))}
              </motion.ul>
            )}

            {/* CTA Buttons */}
            <motion.div
              className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 mt-6 sm:mt-8"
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
                className="bg-[#ffcb05] text-black px-6 md:px-8 py-3 md:py-4 rounded-full font-semibold hover:bg-[#e6b800] transition-all duration-300 urw-bold text-xs md:text-sm tracking-[0.15em] uppercase group flex items-center gap-2 shadow-lg hover:shadow-xl hover:scale-105"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
              >
                <span>
                  {heroData?.primaryCtaText || "👉 View Available Properties"}
                </span>
                <GoArrowRight className="text-lg md:text-xl group-hover:translate-x-2 transition-transform duration-300" />
              </motion.button>

              {/* Secondary CTA */}
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
              >
                <Link
                  href={heroData?.secondaryCtaLink || "/contact-us"}
                  className="border-2 border-white/90 text-white px-6 md:px-8 py-3 md:py-4 rounded-full font-semibold hover:bg-white hover:text-black transition-all duration-300 urw-bold text-xs md:text-sm tracking-[0.15em] uppercase group flex items-center gap-2 bg-black/30 hover:bg-white"
                >
                  <span>
                    {heroData?.secondaryCtaText ||
                      "👉 Contact for Pricing & Availability"}
                  </span>
                  <GoArrowRight className="text-lg md:text-xl group-hover:translate-x-2 transition-transform duration-300" />
                </Link>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>

    </section>
  );
}
