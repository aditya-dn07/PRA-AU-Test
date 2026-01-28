"use client";

import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { GoArrowRight } from "react-icons/go";
import {
  getStandardInclusionsSection,
  fallbackStandardInclusionsData,
  type StandardInclusionsSectionData,
} from "@/lib/standard-inclusions-section";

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

  return (
    <section
      ref={ref}
      className="relative py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-white"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section label + line */}
        <motion.div
          className="flex items-center gap-4 mb-6"
          initial={{ opacity: 1, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 1, y: 20 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <h3 className="text-sm tracking-[0.2em] uppercase text-gray-600 urw-bold whitespace-nowrap">
            {sectionLabel}
          </h3>
          <span className="h-px flex-1 max-w-[200px] bg-gray-300" />
        </motion.div>

        {/* Main heading */}
        <motion.h2
          className="text-3xl md:text-4xl lg:text-5xl font-bold text-zinc-800 urw-bold leading-tight mb-10 md:mb-12 max-w-4xl"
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
              <span className="text-gray-700 sentient-light leading-relaxed">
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
            className="inline-flex items-center gap-2 bg-[#ffcb05] hover:bg-[#e6b800] text-zinc-900 font-bold urw-bold px-6 py-3 rounded-lg transition-colors text-base group"
          >
            <span>{ctaText}</span>
            <GoArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-200" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
