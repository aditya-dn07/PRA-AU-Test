"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { GoArrowRight } from "react-icons/go";
import {
  getStandardInclusionsSection,
  fallbackStandardInclusionsData,
  type StandardInclusionsSectionData,
} from "@/lib/standard-inclusions-section";

/** Images shown on the right (inclusions: kitchen, bathroom, living). */
const RIGHT_IMAGES = [
  "/homepage/featuredproperties/kitchen.webp",
  "/homepage/featuredproperties/bathroom.webp",
  "/homepage/featuredproperties/livingroom.webp",
] as const;

interface StandardInclusionsProps {
  initialData?: StandardInclusionsSectionData | null;
}

export default function StandardInclusions({
  initialData,
}: StandardInclusionsProps = {}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "0px 0px -80px 0px" });
  const [data, setData] = useState<StandardInclusionsSectionData | null>(
    initialData ?? null
  );

  useEffect(() => {
    if (initialData !== undefined) return;
    getStandardInclusionsSection().then(setData);
  }, [initialData]);

  const sectionLabel =
    data?.sectionLabel ?? fallbackStandardInclusionsData.sectionLabel;
  const heading = data?.heading ?? fallbackStandardInclusionsData.heading;
  const bullets =
    data?.bullets && data.bullets.length > 0
      ? data.bullets
      : fallbackStandardInclusionsData.bullets;
  const ctaText = data?.ctaText ?? fallbackStandardInclusionsData.ctaText;
  const ctaLink = data?.ctaLink ?? fallbackStandardInclusionsData.ctaLink;
  const rightSideImagesList = Array.isArray(data?.rightSideImages)
    ? data.rightSideImages
    : [];
  const rightImages =
    rightSideImagesList.length > 0
      ? rightSideImagesList.slice(0, 3)
      : [...RIGHT_IMAGES];

  return (
    <section
      ref={ref}
      className="relative py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-white"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: label, heading, bullets, CTA */}
          <div>
            {/* Section label + yellow underline */}
            <motion.div
              className="mb-6"
              initial={{ opacity: 1, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 1, y: 20 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            >
              <h3 className="text-[12px] tracking-[0.2em] uppercase font-medium text-zinc-900 urw-bold whitespace-nowrap">
                {sectionLabel}
                <span className="block h-1 w-20 bg-[#ffcb05] mt-2" />
              </h3>
            </motion.div>

            {/* Main heading */}
            <motion.h2
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-zinc-700 urw-bold leading-tight mb-10 md:mb-12 max-w-4xl"
              initial={{ opacity: 1, y: 24 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 1, y: 24 }}
              transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
            >
              {heading}
            </motion.h2>

            {/* Bullets with checkmarks */}
            <motion.ul
              className="space-y-4 mb-10 md:mb-12 max-w-2xl"
              initial={{ opacity: 1, y: 24 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 1, y: 24 }}
              transition={{ duration: 0.5, delay: 0.2, ease: "easeOut" }}
            >
              {bullets.map((item, index) => (
                <li key={index} className="flex gap-3 items-start">
                  <span
                    className="flex-shrink-0 mt-0.5 text-[#ffcb05]"
                    aria-hidden
                  >
                    ✔
                  </span>
                  <span className="text-zinc-700 sentient-light leading-relaxed">
                    {item}
                  </span>
                </li>
              ))}
            </motion.ul>

            {/* CTA Button */}
            <motion.div
              initial={{ opacity: 1, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 1, y: 20 }}
              transition={{ duration: 0.5, delay: 0.3, ease: "easeOut" }}
            >
              <Link
                href={ctaLink}
                className="inline-flex items-center gap-2 bg-[#ffcb05] hover:bg-[#e6b800] text-black font-semibold urw-bold px-6 py-3 rounded-full transition-colors text-[12px] tracking-[0.2em] uppercase group"
              >
                <span>{ctaText}</span>
                <GoArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-200" />
              </Link>
            </motion.div>
          </div>

          {/* Right: images grid (from Sanity or defaults) */}
          <motion.div
            className="grid grid-cols-2 gap-3 md:gap-4"
            initial={{ opacity: 0, x: 24 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 24 }}
            transition={{ duration: 0.5, delay: 0.25, ease: "easeOut" }}
          >
            {rightImages[0] && (
              <div className="relative aspect-[4/5] rounded-xl overflow-hidden shadow-md">
                <Image
                  src={rightImages[0]}
                  alt="Standard inclusions"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 50vw, 33vw"
                />
              </div>
            )}
            {rightImages[1] && (
              <div className="relative aspect-[4/5] rounded-xl overflow-hidden shadow-md mt-6 md:mt-8">
                <Image
                  src={rightImages[1]}
                  alt="Standard inclusions"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 50vw, 33vw"
                />
              </div>
            )}
            {rightImages[2] && (
              <div className="relative aspect-[4/5] rounded-xl overflow-hidden shadow-md col-span-2 max-w-[60%] mx-auto md:max-w-none md:col-span-1 md:mx-0 md:-mt-12">
                <Image
                  src={rightImages[2]}
                  alt="Standard inclusions"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 80vw, (max-width: 1024px) 60vw, 33vw"
                />
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
