"use client";

import { useState, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { GoArrowRight } from "react-icons/go";
import {
  getPropertiesOffPlanTurnkeySection,
  PropertiesOffPlanTurnkeySectionData,
} from "@/lib/properties-off-plan-turnkey-section";
import { getSanityImageUrl } from "@/lib/sanity-image";

export default function PropertiesOffPlanTurnkey() {
  const [offPlanData, setOffPlanData] =
    useState<PropertiesOffPlanTurnkeySectionData | null>(null);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "0px 0px -100px 0px" });

  useEffect(() => {
    const fetchOffPlanData = async () => {
      try {
        const data = await getPropertiesOffPlanTurnkeySection();
        setOffPlanData(data);
      } catch (error) {
        console.error("Failed to fetch off-plan turnkey section:", error);
      }
    };

    fetchOffPlanData();
  }, []);

  // Fallback content
  const heading =
    offPlanData?.heading || "Move‑In Ready & Off‑the‑Plan Options";
  const content =
    offPlanData?.content ||
    "Some buyers prefer immediate certainty, while others are open to off‑the‑plan opportunities. PRA Developments offers both, with a clear explanation of pricing, timelines, and inclusions.";
  const keyAssurances = offPlanData?.keyAssurances || [
    "Fixed‑price contracts",
    "Clear documentation",
    "Australian‑standard warranties",
    "Transparent communication",
  ];
  const buyingOffPlanLink =
    offPlanData?.buyingOffPlanLink || "/buying-off-the-plan-guide";
  const buyingOffPlanText = offPlanData?.buyingOffPlanText || "Buying Off the Plan";
  const turnkeyHomesLink =
    offPlanData?.turnkeyHomesLink || "/perth-turnkey-homes-developers";
  const turnkeyHomesText = offPlanData?.turnkeyHomesText || "Turnkey Homes";
  const offPlanImage = offPlanData?.offPlanImage
    ? getSanityImageUrl(offPlanData.offPlanImage)
    : "/properties/banner-bg.jpg";
  const turnkeyImage = offPlanData?.turnkeyImage
    ? getSanityImageUrl(offPlanData.turnkeyImage)
    : "/properties/banner-bg.jpg";

  return (
    <section
      ref={ref}
      className="relative h-auto bg-white py-16 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto">
        {/* Heading & Content */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="max-w-4xl mx-auto text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-zinc-700 mb-6 urw-bold">
            {heading}
          </h2>
          <p className="text-lg md:text-xl text-zinc-600 sentient-light leading-relaxed mb-8">
            {content}
          </p>
        </motion.div>

        {/* Key Assurances */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
          className="mb-12"
        >
          <h3 className="text-xl md:text-2xl font-bold text-zinc-700 mb-6 urw-bold text-center">
            Key assurances:
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl mx-auto">
            {keyAssurances.map((assurance, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={
                  isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }
                }
                transition={{
                  duration: 0.5,
                  delay: 0.3 + index * 0.1,
                  ease: "easeOut",
                }}
                className="bg-gray-50 rounded-lg p-4 text-center"
              >
                <p className="text-base md:text-lg text-zinc-700 sentient-light">
                  {assurance}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Image Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {/* Off-the-Plan Card */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.6, delay: 0.5, ease: "easeOut" }}
            className="group"
          >
            <Link href={buyingOffPlanLink} className="block">
              <div className="relative h-80 md:h-96 rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300">
                <Image
                  src={offPlanImage}
                  alt={buyingOffPlanText}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                {/* Dark overlay */}
                <div className="absolute inset-0 bg-black/50 group-hover:bg-black/60 transition-colors"></div>
                {/* Content */}
                <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center z-10">
                  <h3 className="text-3xl md:text-4xl font-bold text-white mb-4 urw-bold">
                    {buyingOffPlanText}
                  </h3>
                  <div className="flex items-center gap-2 text-white urw-bold text-lg group-hover:translate-x-2 transition-transform">
                    <span>Learn More</span>
                    <GoArrowRight className="w-5 h-5" />
                  </div>
                </div>
              </div>
            </Link>
          </motion.div>

          {/* Turnkey Homes Card */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.6, delay: 0.7, ease: "easeOut" }}
            className="group"
          >
            <Link href={turnkeyHomesLink} className="block">
              <div className="relative h-80 md:h-96 rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300">
                <Image
                  src={turnkeyImage}
                  alt={turnkeyHomesText}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                {/* Dark overlay */}
                <div className="absolute inset-0 bg-black/50 group-hover:bg-black/60 transition-colors"></div>
                {/* Content */}
                <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center z-10">
                  <h3 className="text-3xl md:text-4xl font-bold text-white mb-4 urw-bold">
                    {turnkeyHomesText}
                  </h3>
                  <div className="flex items-center gap-2 text-white urw-bold text-lg group-hover:translate-x-2 transition-transform">
                    <span>Learn More</span>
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
