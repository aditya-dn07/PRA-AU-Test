"use client";

import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import {
  getPropertiesIntroSection,
  PropertiesIntroSectionData,
} from "@/lib/properties-intro-section";
import { getSanityImageUrl } from "@/lib/sanity-image";

// Helper function to render portable text
const renderPortableText = (blocks: any[]): React.ReactNode => {
  if (!blocks || !Array.isArray(blocks)) {
    return null;
  }

  return blocks.map((block, blockIndex) => {
    if (block._type !== "block" || !block.children) {
      return null;
    }

    return (
      <p
        key={block._key || blockIndex}
        className="text-lg md:text-xl text-zinc-600 sentient-light leading-relaxed"
      >
        {block.children.map((child: any, childIndex: number) => {
          if (child._type !== "span" || !child.text) {
            return null;
          }

          const marks = child.marks || [];
          const isBold = marks.includes("strong");
          const isItalic = marks.includes("em");

          if (isBold || isItalic) {
            return (
              <span
                key={child._key || childIndex}
                className={isBold ? "font-bold" : isItalic ? "italic" : ""}
              >
                {child.text}
              </span>
            );
          }

          return <span key={child._key || childIndex}>{child.text}</span>;
        })}
      </p>
    );
  });
};

export default function PropertiesIntro() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "0px 0px -100px 0px" });
  const [introData, setIntroData] = useState<PropertiesIntroSectionData | null>(
    null
  );

  useEffect(() => {
    const fetchIntroData = async () => {
      try {
        const data = await getPropertiesIntroSection();
        setIntroData(data);
      } catch (error) {
        console.error("Failed to fetch properties intro section:", error);
      }
    };
    fetchIntroData();
  }, []);

  const imageUrl = introData?.image
    ? getSanityImageUrl(introData.image)
    : "/properties/intro-image.jpg";

  return (
    <section
      ref={ref}
      className="relative bg-white py-16 md:py-24 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Text Content */}
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            {/* H2 Heading */}
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-zinc-700 urw-bold leading-tight">
              {introData?.heading || "Find the Right Property for Your Needs"}
            </h2>

            {/* Content Paragraphs */}
            <div className="space-y-6">
              {introData?.content && Array.isArray(introData.content) ? (
                renderPortableText(introData.content)
              ) : (
                <>
                  <p className="text-lg md:text-xl text-zinc-600 sentient-light leading-relaxed">
                    Whether you&apos;re a first‑home buyer, investor, or upgrading
                    your lifestyle, PRA Developments offers a carefully curated
                    range of properties in Perth. Our portfolio includes
                    move‑in ready homes and off‑the‑plan opportunities
                    designed with practical layouts, premium finishes, and
                    transparent pricing.
                  </p>
                  <p className="text-lg md:text-xl text-zinc-600 sentient-light leading-relaxed">
                    We currently focus on Belmont and nearby suburbs, where
                    demand, infrastructure growth, and lifestyle convenience
                    align strongly.
                  </p>
                </>
              )}
            </div>
          </motion.div>

          {/* Right Side - Image */}
          <motion.div
            className="relative h-[400px] md:h-[500px] rounded-lg overflow-hidden shadow-lg"
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          >
            <Image
              src={imageUrl}
              alt={introData?.imageAlt || "PRA Developments properties in Perth"}
              fill
              className="object-cover"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
