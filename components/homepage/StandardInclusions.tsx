"use client";

import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import {
  getStandardInclusionsSection,
  fallbackStandardInclusionsData,
  type StandardInclusionsSectionData,
} from "@/lib/standard-inclusions-section";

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
      className="relative overflow-x-clip bg-white px-4 py-12 sm:px-6 md:py-16 lg:px-8"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12 xl:gap-16">
          <div>
            {/* Section label + yellow underline */}
            <motion.div
              className="mb-6"
              initial={{ opacity: 1, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 1, y: 20 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            >
              <p className="text-[12px] tracking-[0.2em] uppercase font-medium text-zinc-900 urw-bold">
                {sectionLabel}
                <span className="block h-1 w-20 bg-[#ffcb05] mt-2" />
              </p>
            </motion.div>

            {/* Main heading */}
            <motion.h2
              className="mb-6 max-w-4xl text-4xl font-bold leading-tight text-zinc-700 urw-bold md:mb-8 md:text-5xl lg:text-6xl"
              initial={{ opacity: 1, y: 24 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 1, y: 24 }}
              transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
            >
              {heading}
            </motion.h2>

            {/* Bullets with checkmarks */}
            <motion.ul
              className="max-w-2xl space-y-3"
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
          </div>

          {/* Right: images grid (from Sanity or defaults) */}
          <motion.div
            className={`mx-auto grid w-full max-w-xl items-start gap-3 sm:gap-4 ${rightImages.length > 1 ? "grid-cols-2" : "grid-cols-1"}`}
            initial={{ opacity: 0, x: 24 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 24 }}
            transition={{ duration: 0.5, delay: 0.25, ease: "easeOut" }}
          >
            {rightImages.map((src, index) => (
              <div
                key={index}
                className={`relative overflow-hidden rounded-xl shadow-md ${rightImages.length === 3 && index === 1
                  ? "row-span-2 aspect-[4/5] self-center"
                  : "aspect-[4/3]"}`}
              >
                <Image
                  src={src}
                  alt="Standard inclusions"
                  fill
                  className="object-cover"
                  sizes={rightImages.length === 1
                    ? "(max-width: 607px) 100vw, 36rem"
                    : "(max-width: 607px) 50vw, 17.5rem"}
                />
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
