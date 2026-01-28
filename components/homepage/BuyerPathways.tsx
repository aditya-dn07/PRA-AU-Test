"use client";

import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { GoArrowRight } from "react-icons/go";
import { HiOutlineHome, HiOutlineTrendingUp } from "react-icons/hi";
import { HiOutlineDocumentText } from "react-icons/hi";
import { IoHomeOutline } from "react-icons/io5";
import {
  getHomeBuyerPathwaysSection,
  fallbackBuyerPathwaysData,
  type HomeBuyerPathwaysSectionData,
} from "@/lib/buyer-pathways-section";

const GOVERNMENT_ICONS = [
  IoHomeOutline,
  HiOutlineDocumentText,
  IoHomeOutline,
  HiOutlineDocumentText,
];
const TILE_ICONS = [HiOutlineHome, HiOutlineTrendingUp];

interface BuyerPathwaysProps {
  initialData?: HomeBuyerPathwaysSectionData | null;
}

export default function BuyerPathways({ initialData }: BuyerPathwaysProps = {}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "0px 0px -80px 0px" });
  const [data, setData] = useState<HomeBuyerPathwaysSectionData | null>(
    initialData ?? null
  );

  useEffect(() => {
    if (initialData !== undefined) return;
    getHomeBuyerPathwaysSection().then(setData);
  }, [initialData]);

  const sectionLabel =
    data?.sectionLabel ?? fallbackBuyerPathwaysData.sectionLabel;
  const heading = data?.heading ?? fallbackBuyerPathwaysData.heading;
  const govHeading =
    data?.governmentSupportHeading ??
    fallbackBuyerPathwaysData.governmentSupportHeading;
  const govIntro =
    data?.governmentSupportIntro ??
    fallbackBuyerPathwaysData.governmentSupportIntro;
  const govItems =
    data?.governmentSupportItems && data.governmentSupportItems.length > 0
      ? data.governmentSupportItems
      : fallbackBuyerPathwaysData.governmentSupportItems;
  const tiles =
    data?.tiles && data.tiles.length >= 2
      ? data.tiles
      : fallbackBuyerPathwaysData.tiles;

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
          className="text-3xl md:text-4xl lg:text-5xl font-bold text-zinc-800 urw-bold leading-tight mb-8 max-w-4xl"
          initial={{ opacity: 1, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 1, y: 24 }}
          transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
        >
          {heading}
        </motion.h2>

        {/* Government Support block */}
        <motion.div
          className="mb-14 md:mb-16 p-8 md:p-10 rounded-xl bg-zinc-50 border border-zinc-200"
          initial={{ opacity: 1, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 1, y: 24 }}
          transition={{ duration: 0.5, delay: 0.15, ease: "easeOut" }}
        >
          <h3 className="text-xl md:text-2xl font-bold text-zinc-800 urw-bold mb-3">
            {govHeading}
          </h3>
          <p className="text-gray-600 sentient-light leading-relaxed mb-8 max-w-3xl">
            {govIntro}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {govItems.map((item, index) => {
              const Icon = GOVERNMENT_ICONS[index % GOVERNMENT_ICONS.length];
              const points = item.points ?? [];
              return (
                <div key={index} className="flex gap-4">
                  <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-zinc-200 flex items-center justify-center text-zinc-700">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-zinc-800 urw-bold mb-2">
                      {item.title}
                    </h4>
                    {points.length > 0 && (
                      <ul className="space-y-1 text-gray-600 sentient-light text-sm leading-relaxed">
                        {points.map((point, i) => (
                          <li key={i} className="flex gap-2">
                            <span className="text-[#ffcb05] mt-1.5">•</span>
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Two tiles side by side */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
          {tiles.slice(0, 2).map((tile, index) => {
            const Icon = TILE_ICONS[index % TILE_ICONS.length];
            return (
              <motion.article
                key={index}
                className="relative p-8 md:p-10 rounded-xl border border-zinc-200 bg-zinc-50/50 hover:border-zinc-300 hover:bg-zinc-50 transition-colors"
                initial={{ opacity: 1, y: 24 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 1, y: 24 }}
                transition={{
                  duration: 0.5,
                  delay: 0.2 + index * 0.1,
                  ease: "easeOut",
                }}
              >
                <div className="flex flex-col h-full">
                  <div className="mb-5">
                    <div className="w-12 h-12 rounded-lg bg-zinc-200 flex items-center justify-center text-zinc-700 mb-4">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl md:text-2xl font-bold text-zinc-800 urw-bold">
                      {tile.title}
                    </h3>
                  </div>
                  <p className="text-gray-600 sentient-light leading-relaxed mb-6 flex-grow">
                    {tile.copy}
                  </p>
                  <Link
                    href={tile.href}
                    className="inline-flex items-center gap-2 text-[#ffcb05] hover:text-[#e6b800] transition-colors urw-bold text-base group w-fit"
                  >
                    <span>{tile.buttonText}</span>
                    <GoArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-200" />
                  </Link>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
