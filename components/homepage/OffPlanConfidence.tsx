"use client";
import { getRichField } from "@/lib/rich-text";
import RichContent from "@/components/RichContent";

import Image from "next/image";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { GoArrowRight } from "react-icons/go";
import {
  getOffPlanConfidenceSection,
  fallbackOffPlanConfidenceData,
  type OffPlanConfidenceSectionData,
} from "@/lib/off-plan-confidence-section";
import { getSanityImageUrl } from "@/lib/sanity-image";

/** Fallback image when none is set in Sanity (from public) */
const FALLBACK_IMAGE = "/howwebuild/banner-bg.webp";

interface OffPlanConfidenceProps {
  initialData?: OffPlanConfidenceSectionData | null;
}

export default function OffPlanConfidence({
  initialData,
}: OffPlanConfidenceProps = {}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "0px 0px -80px 0px" });
  const [data, setData] = useState<OffPlanConfidenceSectionData | null>(
    initialData ?? null
  );

  useEffect(() => {
    if (initialData !== undefined) return;
    getOffPlanConfidenceSection().then(setData);
  }, [initialData]);

  // Prefer server-passed data for first paint to avoid flash of fallback content/images
  const display = initialData ?? data;
  const sectionLabel =
    display?.sectionLabel ?? fallbackOffPlanConfidenceData.sectionLabel;
  const heading =
    display?.heading ?? fallbackOffPlanConfidenceData.heading;
  const copy = display?.copy ?? fallbackOffPlanConfidenceData.copy;
  // Single CTA: How we build (secondary link kept as the only button)
  const ctaText =
    display?.secondaryLinkText ?? fallbackOffPlanConfidenceData.secondaryLinkText;
  const ctaUrl =
    display?.secondaryLinkUrl ?? fallbackOffPlanConfidenceData.secondaryLinkUrl;
  const imageUrl = display?.image
    ? getSanityImageUrl(display.image)
    : FALLBACK_IMAGE;

  return (
    <section
      ref={ref}
      className="relative bg-white py-16 md:py-24 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-10 lg:gap-14 items-stretch">
          {/* Left column: text (~40–50%) */}
          <div className="lg:w-[45%] flex flex-col justify-center">
            {/* Sub-heading + yellow underline */}
            <motion.div
              className="mb-6"
              initial={{ opacity: 1, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 1, y: 20 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            >
              <p className="text-[12px] tracking-[0.2em] uppercase font-medium text-zinc-900 urw-bold whitespace-nowrap">
                {sectionLabel}
                <span className="block h-1 w-20 bg-[#ffcb05] mt-2" />
              </p>
            </motion.div>

            {/* Main heading */}
            <motion.h2
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-zinc-700 urw-bold leading-tight mb-6"
              initial={{ opacity: 1, y: 24 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 1, y: 24 }}
              transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
            >
              {heading}
            </motion.h2>

            {/* Body copy */}
            <motion.p
              className="text-zinc-600 sentient-light leading-relaxed mb-8 max-w-xl"
              initial={{ opacity: 1, y: 24 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 1, y: 24 }}
              transition={{ duration: 0.5, delay: 0.15, ease: "easeOut" }}
            >
              {<RichContent value={getRichField(display, "copy")} fallback={copy} />}
            </motion.p>

            {/* CTA: How we build */}
            <motion.div
              className="flex flex-col sm:flex-row sm:items-center gap-6"
              initial={{ opacity: 1, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 1, y: 20 }}
              transition={{ duration: 0.5, delay: 0.25, ease: "easeOut" }}
            >
              <Link
                href={ctaUrl}
                className="inline-flex items-center gap-2 text-zinc-800 hover:text-zinc-600 urw-bold text-sm md:text-base tracking-wide uppercase border-b-2 border-zinc-800 hover:border-zinc-600 pb-1 transition-colors group w-fit"
              >
                <span>{ctaText}</span>
                <GoArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
              </Link>
            </motion.div>
          </div>

          {/* Right column: image (~50–55%) */}
          <motion.div
            className="lg:w-[55%] relative aspect-[4/3] lg:aspect-auto lg:min-h-[420px] rounded-lg overflow-hidden bg-zinc-100"
            initial={{ opacity: 1, y: 24 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 1, y: 24 }}
            transition={{ duration: 0.5, delay: 0.2, ease: "easeOut" }}
          >
            <Image
              src={imageUrl}
              alt=""
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 55vw"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
