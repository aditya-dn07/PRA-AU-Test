"use client";
import { getRichField } from "@/lib/rich-text";
import RichContent from "@/components/RichContent";

import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { GoArrowRight } from "react-icons/go";
import {
  getPropertiesFinalCTASection,
  PropertiesFinalCTASectionData,
} from "@/lib/properties-final-cta-section";

export default function PropertiesFinalCTA() {
  const [ctaData, setCtaData] =
    useState<PropertiesFinalCTASectionData | null>(null);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "0px 0px -100px 0px" });

  useEffect(() => {
    const fetchCTAData = async () => {
      try {
        const data = await getPropertiesFinalCTASection();
        setCtaData(data);
      } catch (error) {
        console.error("Failed to fetch properties final CTA section:", error);
      }
    };

    fetchCTAData();
  }, []);

  const handlePrimaryClick = () => {
    const link = ctaData?.primaryCtaLink || "#properties-grid";
    if (link.startsWith("#")) {
      const section = document.getElementById(link.substring(1));
      if (section) {
        section.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      window.location.href = link;
    }
  };

  // Fallback content
  const heading =
    ctaData?.heading || "Ready to Find the Right Property in Perth?";
  const content =
    ctaData?.content ||
    "Tell us what you&apos;re looking for and our team will guide you through available and upcoming properties in Belmont and surrounding suburbs.";
  const primaryCtaText =
    ctaData?.primaryCtaText || "👉 View Available Properties";
  const primaryCtaLink = ctaData?.primaryCtaLink || "#properties-grid";
  const secondaryCtaText =
    ctaData?.secondaryCtaText || "Contact Us";
  const secondaryCtaLink = ctaData?.secondaryCtaLink || "/contact-us";

  return (
    <section
      ref={ref}
      className="relative py-20 md:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-zinc-900 via-zinc-800 to-zinc-900 overflow-hidden"
    >
      {/* Decorative background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#ffcb05]/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#ffcb05]/5 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-5xl mx-auto text-center">
        {/* Heading */}
        <motion.h2
          className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 md:mb-8 urw-bold leading-tight"
          initial={{ y: 50, opacity: 0 }}
          animate={isInView ? { y: 0, opacity: 1 } : { y: 50, opacity: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
        >
          {heading}
        </motion.h2>

        {/* Content */}
        <motion.p
          className="text-lg md:text-xl lg:text-2xl text-white/90 max-w-3xl mx-auto mb-10 md:mb-12 leading-relaxed sentient-light"
          initial={{ y: 30, opacity: 0 }}
          animate={isInView ? { y: 0, opacity: 1 } : { y: 30, opacity: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.4 }}
        >
          {<RichContent value={getRichField(ctaData, "content")} fallback={content} />}
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center gap-4 md:gap-6"
          initial={{ y: 30, opacity: 0 }}
          animate={isInView ? { y: 0, opacity: 1 } : { y: 30, opacity: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.6 }}
        >
          {/* Primary CTA */}
          <motion.button
            onClick={handlePrimaryClick}
            className="bg-[#ffcb05] text-black px-8 md:px-10 py-4 md:py-5 rounded-full font-semibold hover:bg-[#e6b800] transition-all duration-300 urw-bold text-sm md:text-base tracking-[0.2em] uppercase group flex items-center gap-3 shadow-lg hover:shadow-xl"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
          >
            <span>{primaryCtaText}</span>
            <GoArrowRight className="text-xl md:text-2xl group-hover:translate-x-2 transition-transform duration-300" />
          </motion.button>

          {/* Secondary CTA */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
          >
            <Link
              href={secondaryCtaLink}
              className="border-2 border-white/90 text-white px-8 md:px-10 py-4 md:py-5 rounded-full font-semibold hover:bg-white hover:text-black transition-all duration-300 urw-bold text-sm md:text-base tracking-[0.2em] uppercase group flex items-center gap-3 backdrop-blur-sm bg-white/5 hover:bg-white"
            >
              <span>{secondaryCtaText}</span>
              <GoArrowRight className="text-xl md:text-2xl group-hover:translate-x-2 transition-transform duration-300" />
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
