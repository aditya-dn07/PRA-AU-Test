"use client";
import { getRichField } from "@/lib/rich-text";

import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import {
  getPropertiesIntroSection,
  PropertiesIntroSectionData,
} from "@/lib/properties-intro-section";
import { getSanityImageUrl } from "@/lib/sanity-image";

import RichTextRenderer from "@/components/RichTextRenderer";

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

  const configuredImage = getSanityImageUrl(introData?.image);
  const imageUrl = configuredImage || "/wth/prop/5 Perman Place - PRA Development_files/Perman_Exterior_04-1.webp";
  const configuredAlt = introData?.imageAlt?.trim();
  const imageAlt = configuredImage
    ? (configuredAlt && configuredAlt.toLowerCase() !== "whatever" ? configuredAlt : "PRA Developments properties in Perth")
    : "Exterior of 5 Perman Place in Kewdale, Perth";

  return (
    <section
      ref={ref}
      className="overflow-x-clip relative bg-white py-16 md:py-24 px-4 sm:px-6 lg:px-8"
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
                <RichTextRenderer content={(getRichField(introData, "content") || introData.content)} paragraphClassName="text-lg md:text-xl text-zinc-600 sentient-light leading-relaxed mb-4 last:mb-0" />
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
              alt={imageAlt}
              fill
              className="object-cover" sizes="(max-width: 910px) 100vw, (max-width: 1280px) 50vw, 640px"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
