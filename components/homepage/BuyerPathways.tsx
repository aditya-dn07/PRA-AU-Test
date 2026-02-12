"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { HiOutlineHome, HiOutlineTrendingUp } from "react-icons/hi";
import {
  getHomeBuyerPathwaysSection,
  fallbackBuyerPathwaysData,
  type HomeBuyerPathwaysSectionData,
} from "@/lib/buyer-pathways-section";

const BUYER_ICONS = [HiOutlineHome, HiOutlineTrendingUp];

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
  const buyerTypes =
    data?.buyerTypes && data.buyerTypes.length >= 2
      ? data.buyerTypes
      : fallbackBuyerPathwaysData.buyerTypes;

  return (
    <section
      ref={ref}
      className="relative pt-8 md:pt-12 pb-16 md:pb-24 px-4 sm:px-6 lg:px-8 bg-white"
    >
      <div className="max-w-7xl mx-auto">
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
          className="text-4xl md:text-5xl lg:text-6xl font-bold text-zinc-700 urw-bold leading-tight mb-12 md:mb-16 max-w-4xl"
          initial={{ opacity: 1, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 1, y: 24 }}
          transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
        >
          {heading}
        </motion.h2>

        {/* Two buyer type cards side by side */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
          {buyerTypes.slice(0, 2).map((buyerType, index) => {
            const Icon = BUYER_ICONS[index % BUYER_ICONS.length];
            const points = buyerType.points ?? [];
            return (
              <motion.article
                key={index}
                className="relative p-8 md:p-10 rounded-xl border border-zinc-200 bg-zinc-50/50 hover:border-zinc-300 hover:bg-zinc-50 transition-colors"
                initial={{ opacity: 1, y: 24 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 1, y: 24 }}
                transition={{
                  duration: 0.5,
                  delay: 0.15 + index * 0.1,
                  ease: "easeOut",
                }}
              >
                <div className="flex flex-col h-full">
                  <div className="mb-6">
                    <div className="w-12 h-12 rounded-lg bg-zinc-200 flex items-center justify-center text-zinc-700 mb-4">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl md:text-2xl font-bold text-zinc-800 urw-bold">
                      {buyerType.title}
                    </h3>
                  </div>
                  <ul className="space-y-3 text-zinc-600 sentient-light leading-relaxed">
                    {points.map((point, i) => (
                      <li key={i} className="flex gap-3">
                        <span className="text-[#ffcb05] shrink-0 mt-1">•</span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
