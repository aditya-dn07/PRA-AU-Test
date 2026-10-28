"use client";
import { getRichField } from "@/lib/rich-text";
import RichContent from "@/components/RichContent";

import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { GoArrowRight } from "react-icons/go";

interface DeveloperFinalCTAProps {
  heading?: string;
  content?: string;
  contentRich?: import("sanity").PortableTextBlock[];
  primaryCtaText?: string;
  primaryCtaLink?: string;
  secondaryCtaText?: string;
  secondaryCtaLink?: string;
}

const defaultHeading = "Looking for Trusted Townhouse Developers in Perth?";
const defaultContent =
  "Explore our current townhouse developments or speak with our team today to understand your best options in Belmont and surrounding Perth suburbs.";
const defaultPrimaryText = "👉 View Available Townhouses";
const defaultPrimaryLink = "#properties-section";
const defaultSecondaryText = "Contact Us";
const defaultSecondaryLink = "/contact-us";

export default function DeveloperFinalCTA({
  heading = defaultHeading,
  content = defaultContent, contentRich,
  primaryCtaText = defaultPrimaryText,
  primaryCtaLink = defaultPrimaryLink,
  secondaryCtaText = defaultSecondaryText,
  secondaryCtaLink = defaultSecondaryLink,
}: DeveloperFinalCTAProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "0px 0px -100px 0px" });

  const primaryHref = primaryCtaLink ?? defaultPrimaryLink;
  const secondaryHref = secondaryCtaLink ?? defaultSecondaryLink;

  const handlePrimaryClick = (e: React.MouseEvent) => {
    if (primaryHref.startsWith("#")) {
      e.preventDefault();
      const el = document.getElementById(primaryHref.slice(1));
      el?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      ref={ref}
      className="relative py-20 md:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-zinc-900 via-zinc-800 to-zinc-900 overflow-hidden"
    >
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#ffcb05]/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#ffcb05]/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto text-center">
        <motion.h2
          className="text-5xl md:text-5xl lg:text-6xl font-bold text-white mb-6 md:mb-8 urw-bold leading-tight"
          initial={{ y: 50, opacity: 0 }}
          animate={isInView ? { y: 0, opacity: 1 } : { y: 50, opacity: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
        >
          {heading}
        </motion.h2>

        <motion.p
          className="text-lg md:text-xl lg:text-2xl text-white/90 max-w-3xl mx-auto mb-10 md:mb-12 leading-relaxed sentient-light"
          initial={{ y: 30, opacity: 0 }}
          animate={isInView ? { y: 0, opacity: 1 } : { y: 30, opacity: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.4 }}
        >
          {<RichContent value={contentRich} fallback={content} />}
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center gap-4 md:gap-6"
          initial={{ y: 30, opacity: 0 }}
          animate={isInView ? { y: 0, opacity: 1 } : { y: 30, opacity: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.6 }}
        >
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.98 }}>
            <Link
              href={primaryHref}
              onClick={handlePrimaryClick}
              className="bg-[#ffcb05] text-black px-8 md:px-10 py-4 md:py-5 rounded-full font-semibold hover:bg-[#e6b800] transition-all duration-300 urw-bold text-[12px] tracking-[0.2em] uppercase group flex items-center gap-3 shadow-lg hover:shadow-xl inline-flex"
            >
              <span>{primaryCtaText}</span>
              <GoArrowRight className="text-xl md:text-2xl group-hover:translate-x-2 transition-transform duration-300" />
            </Link>
          </motion.div>

          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.98 }}>
            <Link
              href={secondaryHref}
              className="border-2 border-white/90 text-white px-8 md:px-10 py-4 md:py-5 rounded-full font-semibold hover:bg-white hover:text-black transition-all duration-300 urw-bold text-[12px] tracking-[0.2em] uppercase group flex items-center gap-3 backdrop-blur-sm bg-white/5 hover:bg-white"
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
