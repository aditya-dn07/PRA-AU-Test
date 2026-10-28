"use client";
import { getRichField } from "@/lib/rich-text";
import RichContent from "@/components/RichContent";

import { useState, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  getPropertiesTypesExplainerSection,
  PropertiesTypesExplainerSectionData,
} from "@/lib/properties-types-explainer-section";

export default function PropertiesTypesExplainer() {
  const [typesData, setTypesData] =
    useState<PropertiesTypesExplainerSectionData | null>(null);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "0px 0px -100px 0px" });

  useEffect(() => {
    const fetchTypesData = async () => {
      try {
        const data = await getPropertiesTypesExplainerSection();
        setTypesData(data);
      } catch (error) {
        console.error("Failed to fetch property types explainer section:", error);
      }
    };

    fetchTypesData();
  }, []);

  // Fallback content
  const heading =
    typesData?.heading || "What Types of Properties Do We Offer?";
  const townhousesDescription =
    typesData?.townhousesDescription ||
    "Designed for low‑maintenance living with modern layouts and efficient use of space.";
  const housesDescription =
    typesData?.housesDescription ||
    "Standalone homes with practical floor plans, premium finishes, and move‑in ready inclusions.";
  const availabilityNote =
    typesData?.availabilityNote ||
    "Availability depends on project and location. View individual listings for details.";

  return (
    <section
      ref={ref}
      className="overflow-x-clip relative h-auto bg-white py-16 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-zinc-700 urw-bold">
            {heading}
          </h2>
        </motion.div>

        {/* Property Types Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 max-w-5xl mx-auto mb-8">
          {/* Townhouses */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
            className="bg-gray-50 rounded-lg p-8"
          >
            <h3 className="text-2xl md:text-3xl font-bold text-zinc-700 mb-4 urw-bold">
              Townhouses
            </h3>
            <p className="text-base md:text-lg text-zinc-600 sentient-light leading-relaxed">
              {<RichContent value={getRichField(typesData, "townhousesDescription")} fallback={townhousesDescription} />}
            </p>
          </motion.div>

          {/* Houses */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.6, delay: 0.4, ease: "easeOut" }}
            className="bg-gray-50 rounded-lg p-8"
          >
            <h3 className="text-2xl md:text-3xl font-bold text-zinc-700 mb-4 urw-bold">
              Houses
            </h3>
            <p className="text-base md:text-lg text-zinc-600 sentient-light leading-relaxed">
              {<RichContent value={getRichField(typesData, "housesDescription")} fallback={housesDescription} />}
            </p>
          </motion.div>
        </div>

        {/* Availability Note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.6, ease: "easeOut" }}
          className="text-center"
        >
          <p className="text-sm md:text-base text-zinc-500 sentient-light italic">
            {<RichContent value={getRichField(typesData, "availabilityNote")} fallback={availabilityNote} />}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
