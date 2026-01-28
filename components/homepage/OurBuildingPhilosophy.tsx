"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { GoArrowRight } from "react-icons/go";
import { TbLayout } from "react-icons/tb";
import { IoDiamondOutline } from "react-icons/io5";
import { HiLightBulb } from "react-icons/hi";
import {
  getBuildingPhilosophySection,
  BuildingPhilosophySectionData,
} from "@/lib/building-philosophy-section";

const DEFAULT_ICONS = [TbLayout, IoDiamondOutline, HiLightBulb] as const;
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
            {sectionTitle}
          </h3>
          <span className="h-px flex-1 max-w-[200px] bg-gray-300" />
        </motion.div>

        {/* Main section title */}
        <motion.h2
          className="text-3xl md:text-4xl lg:text-5xl font-bold text-zinc-800 urw-bold leading-tight mb-6 max-w-4xl"
          initial={{ opacity: 1, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 1, y: 24 }}
          transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
        >
          {heading}
        </motion.h2>

        {/* Body text */}
        <motion.p
          className="text-lg text-gray-600 leading-relaxed sentient-light max-w-3xl mb-12 md:mb-16"
          initial={{ opacity: 1, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 1, y: 24 }}
          transition={{ duration: 0.5, delay: 0.2, ease: "easeOut" }}
        >
          {bodyText}
        </motion.p>

        {/* Three columns: icon/image, title, description */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-12 mb-14 md:mb-16">
          {features.map((feature, index) => {
            const Icon = DEFAULT_ICONS[index];
            const hasImage = feature.icon && typeof feature.icon === "string";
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
                <div className="flex justify-center md:justify-start mb-5">
                  {hasImage ? (
                    <div className="relative w-14 h-14 rounded-lg overflow-hidden bg-zinc-100">
                      <Image
                        src={feature.icon as string}
                        alt={feature.title}
                        fill
                        className="object-cover"
                      />
                    </div>
                  ) : (
                    <div className="w-14 h-14 rounded-lg bg-zinc-100 flex items-center justify-center text-zinc-700">
                      <Icon className="w-7 h-7" />
                    </div>
                  )}
                </div>
                <h3 className="text-xl md:text-2xl font-bold text-zinc-800 urw-bold mb-3">
                  {feature.title}
                </h3>
                {feature.description && (
                  <p className="text-gray-600 sentient-light leading-relaxed">
                    {feature.description}
                  </p>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Internal link */}
        <motion.div
          initial={{ opacity: 1, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 1, y: 20 }}
          transition={{ duration: 0.5, delay: 0.7, ease: "easeOut" }}
        >
          <Link
            href={linkUrl}
            className="inline-flex items-center gap-2 text-[#ffcb05] hover:text-[#e6b800] transition-colors urw-bold text-lg group"
          >
            <span>{linkText}</span>
            <GoArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-200" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
