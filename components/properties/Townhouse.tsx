"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

const features = [
  {
    icon: "/properties/townhouse/1.svg",
    title: "Premium Location",
    description: "Convenient access to shops, restaurants, public transportation, and parks."
  },
  {
    icon: "/properties/townhouse/2.svg",
    title: "High-Quality Finish",
    description: "Designed with premium quality materials and finishes."
  },
  {
    icon: "/properties/townhouse/3.svg",
    title: "Sustainability",
    description: "Eco-friendly construction and energy efficient systems."
  },
  {
    icon: "/properties/townhouse/4.svg",
    title: "Low Maintenance",
    description: "Designed for easy upkeep and hassle-free living."
  }
];

export default function Townhouse() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "0px 0px -200px 0px" });

  return (
    <section ref={ref} className="relative bg-[#f6f1ea] py-16 px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
          className="text-center"
        >
          {/* Header Section */}
          <div className="mb-24">
            <h2 className="text-4xl md:text-6xl font-bold text-zinc-800 mb-6 urw-bold">
              Townhouse Features
            </h2>
            <p className="text-lg md:text-[22px] text-zinc-700 max-w-4xl mx-auto leading-relaxed sentient-light">
              Our townhouses are designed with a focus on comfort, quality and sustainability 
              providing the perfect blend of modern living and convenience. Each feature is 
              thoughtfully integrated to provide a premium lifestyle experience in an ideal location.
            </p>
          </div>

          {/* Features Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ duration: 0.6, delay: 0.4 + index * 0.1, ease: "easeOut" }}
                className="bg-white py-12 px-8"
              >
                <div className="flex flex-col items-center text-center">
                  {/* Icon */}
                  <div className="mb-6">
                    <Image
                      src={feature.icon}
                      alt={feature.title}
                      width={64}
                      height={64}
                      className="w-16 h-16"
                    />
                  </div>
                  
                  {/* Title */}
                  <h3 className="text-xl text-zinc-800 mb-4 urw-bold">
                    {feature.title}
                  </h3>
                  
                  {/* Description */}
                  <p className="text-zinc-600 text-lg leading-relaxed sentient-light">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
