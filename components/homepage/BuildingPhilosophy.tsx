"use client";
import { getRichField } from "@/lib/rich-text";
import RichContent from "@/components/RichContent";

import Image from "next/image";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { GoArrowRight } from "react-icons/go";
import {
  getBuildingPhilosophySection,
  BuildingPhilosophySectionData,
} from "@/lib/building-philosophy-section";
import { getSanityImageUrl } from "@/lib/sanity-image";

export default function BuildingPhilosophy() {
  const [philosophyData, setPhilosophyData] =
    useState<BuildingPhilosophySectionData | null>(null);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "0px 0px -100px 0px" });

  useEffect(() => {
    const fetchPhilosophyData = async () => {
      try {
        const data = await getBuildingPhilosophySection();
        setPhilosophyData(data);
      } catch (error) {
        console.error("Failed to fetch building philosophy section:", error);
      }
    };

    fetchPhilosophyData();
  }, []);

  // Fallback content
  const sectionTitle = philosophyData?.sectionTitle || "OUR BUILDING PHILOSOPHY";
  const heading =
    philosophyData?.heading || "Designed for Real Living";
  const bodyText =
    philosophyData?.bodyText ||
    "We don&apos;t just build houses — we design homes that fit everyday life. Every layout, fixture and detail is thoughtfully planned for comfort, durability and practicality.";
  const features = philosophyData?.features || [
    {
      icon: "/heiglight_section/game-room.jpg",
      title: "Modern open‑plan layouts",
    },
    {
      icon: "/heiglight_section/play.jpg",
      title: "Premium yet affordable finishes",
    },
    {
      icon: "/heiglight_section/sauna.jpg",
      title: "Smart space utilisation",
    },
  ].map((f) => ({ ...f, icon: f.icon || "" }));
  const linkText = philosophyData?.linkText || "How we build";
  const linkUrl = philosophyData?.linkUrl || "/how-we-build";

  return (
    <section
      ref={ref}
      className="relative py-16 md:py-20 px-4 sm:px-6 lg:px-8 bg-white"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Title and Heading */}
        <div className="mb-12 md:mb-16">
          {/* Section Title */}
          <motion.div
            className="mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <p className="text-[12px] tracking-[0.2em] uppercase font-medium text-zinc-900 urw-bold">
              {sectionTitle}
              <span className="block h-1 w-20 bg-[#ffcb05] mt-2"></span>
            </p>
          </motion.div>

          {/* Main Heading */}
          <motion.h2
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-zinc-700 mb-6 md:mb-8 urw-bold leading-tight"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
          >
            {heading}
          </motion.h2>

          {/* Body Text */}
          <motion.p
            className="text-lg md:text-xl text-zinc-700 leading-relaxed sentient-light max-w-4xl"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.6, delay: 0.4, ease: "easeOut" }}
          >
            {<RichContent value={getRichField(philosophyData, "bodyText")} fallback={bodyText} />}
          </motion.p>
        </div>

        {/* Three Icons Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 mb-12 md:mb-16 relative"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              className="text-center"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{
                duration: 0.6,
                delay: 0.8 + index * 0.1,
                ease: "easeOut",
              }}
            >
              {/* Icon */}
              <div className="flex justify-center mb-6">
                {feature.icon ? (
                  <div className="relative w-20 h-20 md:w-24 md:h-24 rounded-full overflow-hidden">
                    <Image
                      src={feature.icon}
                      alt={feature.title}
                      fill
                      className="object-cover" sizes="80px"
                    />
                  </div>
                ) : (
                  <div className="w-20 h-20 md:w-24 md:h-24 bg-gray-200 rounded-full flex items-center justify-center">
                    <span className="text-3xl">🏠</span>
                  </div>
                )}
              </div>

              {/* Title */}
              <h3 className="text-xl md:text-2xl font-bold text-zinc-700 urw-bold">
                {feature.title}
              </h3>
            </motion.div>
          ))}

          {/* Divider lines positioned in the middle */}
          <div className="hidden md:block absolute left-1/3 top-0 bottom-0 w-px bg-gray-300 transform -translate-x-1/2"></div>
          <div className="hidden md:block absolute left-2/3 top-0 bottom-0 w-px bg-gray-300 transform -translate-x-1/2"></div>
        </motion.div>

        {/* Internal Link */}
        <motion.div
          className="flex justify-start"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 1.1, ease: "easeOut" }}
        >
          <Link
            href={linkUrl}
            className="inline-flex items-center gap-2 text-[#ffcb05] hover:text-[#e6b800] transition-colors urw-bold text-lg md:text-xl group"
          >
            <span>{linkText}</span>
            <GoArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform duration-300" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
