"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import {
  getHomeHowWeWorkSection,
  fallbackHowWeWorkData,
  type HomeHowWeWorkSectionData,
} from "@/lib/home-how-we-work-section";

interface HowWeWorkProps {
  initialData?: HomeHowWeWorkSectionData | null;
}

export default function HowWeWork({ initialData }: HowWeWorkProps = {}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "0px 0px -80px 0px" });
  const [data, setData] = useState<HomeHowWeWorkSectionData | null>(
    initialData ?? null
  );

  useEffect(() => {
    if (initialData !== undefined) return;
    getHomeHowWeWorkSection().then(setData);
  }, [initialData]);

  const sectionLabel =
    data?.sectionLabel ?? fallbackHowWeWorkData.sectionLabel;
  const heading = data?.heading ?? fallbackHowWeWorkData.heading;
  const steps =
    data?.steps && data.steps.length > 0
      ? data.steps
      : fallbackHowWeWorkData.steps;

  return (
    <section
      ref={ref}
      className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-[#f9fbfd]"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section label + line */}
        <motion.div
          className="flex items-center gap-4 mb-6"
          initial={{ opacity: 1, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 1, y: 20 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <h3 className="text-sm tracking-[0.2em] uppercase text-gray-500 urw-bold whitespace-nowrap">
            {sectionLabel}
          </h3>
          <span className="h-px flex-1 max-w-[200px] bg-gray-300" />
        </motion.div>

        {/* Main heading */}
        <motion.h2
          className="text-3xl md:text-4xl lg:text-5xl font-bold text-zinc-800 urw-bold leading-tight mb-12 md:mb-16 max-w-4xl"
          initial={{ opacity: 1, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 1, y: 24 }}
          transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
        >
          {heading}
        </motion.h2>

        {/* Steps with connector (match sell-your-land How It Works layout) */}
        <div className="relative">
          {/* Dotted connector line: same width as grid, passes through center of each circle (3 steps) */}
          <div className="pointer-events-none absolute left-0 right-0 top-0 h-24">
            <svg
              className="hidden md:block w-full h-full"
              viewBox="0 0 1000 96"
              preserveAspectRatio="none"
              aria-hidden
            >
              {/* 1→2: arc goes UP; 2→3: arc goes DOWN (y smaller = up, y larger = down) */}
              <path
                d="M 167 48 C 333 12, 500 12, 500 48 C 500 84, 667 84, 833 48"
                stroke="#d4d4d8"
                strokeWidth="3"
                fill="none"
                strokeDasharray="6 10"
                strokeLinecap="round"
              />
            </svg>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-8 relative z-10 items-start">
            {steps.slice(0, 3).map((step, index) => (
              <motion.div
                key={index}
                className="text-center flex flex-col items-center"
                initial={{ y: 50, opacity: 0 }}
                animate={
                  isInView ? { y: 0, opacity: 1 } : { y: 50, opacity: 0 }
                }
                transition={{
                  duration: 0.8,
                  ease: "easeOut",
                  delay: 0.1 * (index + 1),
                }}
              >
                <div className="relative mb-4">
                  <div className="w-24 h-24 bg-[#ffcb05] rounded-full flex items-center justify-center mx-auto shrink-0">
                    <span className="text-2xl font-bold text-zinc-900 urw-bold">
                      {index + 1}
                    </span>
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-zinc-700 urw-bold mb-3">
                  {step.title}
                </h3>
                <p className="text-lg md:text-xl text-zinc-600 sentient-light leading-relaxed max-w-xs mx-auto">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
