"use client";
import { getRichField } from "@/lib/rich-text";
import RichContent from "@/components/RichContent";

import { useState, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { GoArrowRight } from "react-icons/go";
import {
  getPropertiesBelmontFocusSection,
  PropertiesBelmontFocusSectionData,
} from "@/lib/properties-belmont-focus-section";
import { getSanityImageUrl } from "@/lib/sanity-image";

export default function PropertiesBelmontFocus() {
  const [belmontData, setBelmontData] =
    useState<PropertiesBelmontFocusSectionData | null>(null);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "0px 0px -100px 0px" });

  useEffect(() => {
    const fetchBelmontData = async () => {
      try {
        const data = await getPropertiesBelmontFocusSection();
        setBelmontData(data);
      } catch (error) {
        console.error("Failed to fetch Belmont focus section:", error);
      }
    };

    fetchBelmontData();
  }, []);

  // Fallback content
  const heading =
    belmontData?.heading || "Properties in Belmont, Perth";
  const content =
    belmontData?.content ||
    "Belmont is one of Perth&apos;s fastest‑growing residential areas, offering excellent connectivity, lifestyle convenience, and strong buyer demand. PRA Developments has strategically concentrated its current pipeline in Belmont to deliver high‑quality homes where people genuinely want to live and invest.";
  const bulletPoints = belmontData?.bulletPoints || [
    "Proximity to Perth CBD",
    "Strong rental demand",
    "Infrastructure and lifestyle growth",
    "Suitable for owner‑occupiers and investors",
  ];
  const ctaText = belmontData?.ctaText || "Explore Belmont Properties";
  const ctaLink = belmontData?.ctaLink || "/properties?suburb=Belmont";
  const backgroundImageUrl =
    belmontData?.backgroundImage
      ? getSanityImageUrl(belmontData.backgroundImage)
      : "/properties/banner-bg.jpg";

  return (
    <section
      ref={ref}
      className="relative h-auto py-16 md:py-24 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src={backgroundImageUrl}
          alt="Belmont Properties Background"
          fill
          className="object-cover"
          priority sizes="(max-width: 910px) 100vw, (max-width: 1280px) 50vw, 640px"
        />
        {/* Dark overlay for text readability */}
        <div className="absolute inset-0 bg-black/50"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="max-w-4xl mx-auto text-center"
        >
          {/* Heading */}
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6 urw-bold">
            {heading}
          </h2>

          {/* Content */}
          <p className="text-lg md:text-xl text-white/90 sentient-light leading-relaxed mb-8">
            {<RichContent value={getRichField(belmontData, "content")} fallback={content} />}
          </p>

          {/* Bullet Points */}
          <ul className="space-y-3 mb-10 text-left max-w-2xl mx-auto">
            {bulletPoints.map((point, index) => (
              <motion.li
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={
                  isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }
                }
                transition={{
                  duration: 0.5,
                  delay: 0.2 + index * 0.1,
                  ease: "easeOut",
                }}
                className="flex items-start text-base md:text-lg text-white/90 sentient-light"
              >
                <span className="text-[#ffcb05] mr-3 mt-1 text-xl">•</span>
                <span>{point}</span>
              </motion.li>
            ))}
          </ul>

          {/* CTA Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.6, ease: "easeOut" }}
          >
            <Link href={ctaLink}>
              <span className="bg-[#ffcb05] text-black px-8 py-4 rounded-full font-semibold hover:bg-[#e6b800] transition-colors urw-bold text-sm md:text-base flex items-center justify-center gap-2 group mx-auto">
                <span>{ctaText}</span>
                <GoArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
