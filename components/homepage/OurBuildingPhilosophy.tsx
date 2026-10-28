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
import RichTextRenderer from "@/components/RichTextRenderer";

/** Default images from public (used when Sanity has no image for the feature). */
const DEFAULT_IMAGES = [
  "/homepage/featuredproperties/livingroom.webp", // Modern open‑plan layouts
  "/homepage/featuredproperties/bathroom.webp", // Premium yet affordable finishes
  "/homepage/featuredproperties/kitchen.webp", // Smart space utilisation
] as const;

const DEFAULT_FEATURES = [
  {
    title: "Modern open‑plan layouts",
    description:
      "Spacious, flowing living areas that connect kitchen, dining and living for everyday comfort and entertaining.",
  },
  {
    title: "Premium yet affordable finishes",
    description:
      "Quality materials and thoughtful details that look and feel premium without the premium price tag.",
  },
  {
    title: "Smart space utilisation",
    description:
      "Every square metre is designed with purpose — storage, flow and functionality that fits real life.",
  },
];

interface OurBuildingPhilosophyProps {
  initialData?: BuildingPhilosophySectionData | null;
}

export default function OurBuildingPhilosophy({
  initialData,
}: OurBuildingPhilosophyProps = {}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "0px 0px -80px 0px" });
  const [data, setData] = useState<BuildingPhilosophySectionData | null>(
    initialData ?? null
  );

  useEffect(() => {
    if (initialData !== undefined) return;
    getBuildingPhilosophySection().then(setData);
  }, [initialData]);

  const sectionTitle = data?.sectionTitle ?? "OUR BUILDING PHILOSOPHY";
  const heading = data?.heading ?? "Designed for Real Living";
  const bodyText =
    data?.bodyText ??
    "We don't just build houses — we design homes that fit everyday life. Every layout, fixture and detail is thoughtfully planned for comfort, durability and practicality.";
  const features = [0, 1, 2].map((i) => ({
    title: data?.features?.[i]?.title ?? DEFAULT_FEATURES[i]?.title ?? "",
    description:
      data?.features?.[i]?.description ?? DEFAULT_FEATURES[i]?.description ?? "",
    icon: data?.features?.[i]?.icon,
  }));
  const linkText = data?.linkText ?? "How we build";
  const linkUrl = data?.linkUrl ?? "/how-we-build";

  return (
    <section
      ref={ref}
      className="relative pt-16 md:pt-24 pb-8 md:pb-12 px-4 sm:px-6 lg:px-8 bg-white"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section label + yellow underline */}
        <motion.div
          className="mb-6"
          initial={{ opacity: 1, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 1, y: 20 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <p className="text-[12px] tracking-[0.2em] uppercase font-medium text-zinc-900 urw-bold whitespace-nowrap text-center md:text-left">
            {sectionTitle}
            <span className="block h-1 w-20 bg-[#ffcb05] mt-2 mx-auto md:mx-0" />
          </p>
        </motion.div>

        {/* Main section title */}
        <motion.h2
          className="text-4xl md:text-5xl lg:text-6xl font-bold text-zinc-700 urw-bold leading-tight mb-6 max-w-4xl text-center md:text-left"
          initial={{ opacity: 1, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 1, y: 24 }}
          transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
        >
          {heading}
        </motion.h2>

        {/* Body text */}
        <motion.p
          className="text-lg text-zinc-600 leading-relaxed sentient-light max-w-3xl mb-12 md:mb-16 text-center md:text-left"
          initial={{ opacity: 1, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 1, y: 24 }}
          transition={{ duration: 0.5, delay: 0.2, ease: "easeOut" }}
        >
          {<RichContent value={getRichField(data, "bodyText")} fallback={bodyText} />}
        </motion.p>

        {/* Three columns: image, title, description */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-14 lg:gap-16 mb-14 md:mb-16">
          {features.map((feature, index) => {
            const imageSrc =
              (feature.icon && typeof feature.icon === "string"
                ? feature.icon
                : null) ?? DEFAULT_IMAGES[index];
            return (
              <motion.div
                key={index}
                className="flex flex-col"
                initial={{ opacity: 1, y: 32 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 1, y: 32 }}
                transition={{
                  duration: 0.5,
                  delay: 0.3 + index * 0.1,
                  ease: "easeOut",
                }}
              >
                <div className="flex justify-center md:justify-start mb-6">
                  <div className="relative w-full max-w-[280px] aspect-square md:max-w-none md:w-full md:aspect-square rounded-2xl overflow-hidden bg-zinc-100 shadow-md ring-1 ring-zinc-200/50">
                    <Image
                      src={imageSrc}
                      alt={feature.title}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 280px, (max-width: 1024px) 33vw, 400px"
                    />
                  </div>
                </div>
                <h3 className="text-xl md:text-2xl font-bold text-zinc-800 urw-bold mb-3 text-center md:text-left">
                  {feature.title}
                </h3>
                {feature.description && (
                  <RichTextRenderer 
                    content={feature.description} 
                    paragraphClassName="text-zinc-600 sentient-light leading-relaxed text-center md:text-left mb-4 last:mb-0" 
                  />
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Internal link - Button */}
        <motion.div
          className="flex justify-center md:justify-start"
          initial={{ opacity: 1, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 1, y: 20 }}
          transition={{ duration: 0.5, delay: 0.7, ease: "easeOut" }}
        >
          <Link
            href={linkUrl}
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#ffcb05] hover:bg-[#e6b800] text-black font-semibold urw-bold text-[12px] tracking-[0.2em] uppercase rounded-full transition-colors group"
          >
            <span>{linkText}</span>
            <GoArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-200" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
