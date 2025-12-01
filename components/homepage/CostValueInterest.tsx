"use client";

import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { useState, useRef, useEffect } from "react";
import {
  getCostValueInterestSection,
  CostValueInterestSectionData,
} from "@/lib/cost-value-interest-section";
import { getSanityImageUrl } from "@/lib/sanity-image";

export default function CostValueInterest() {
  const [isHovered, setIsHovered] = useState(false);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "0px 0px -500px 0px" });
  const [costValueInterestSection, setCostValueInterestSection] =
    useState<CostValueInterestSectionData | null>(null);

  useEffect(() => {
    const fetchCostValueInterestSection = async () => {
      try {
        const data = await getCostValueInterestSection();
        setCostValueInterestSection(data);
      } catch (error) {
        console.error("Failed to fetch cost value interest section:", error);
      }
    };
    fetchCostValueInterestSection();
  }, []);
  return (
    <section 
      ref={ref}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src={
            costValueInterestSection?.backgroundImage
              ? getSanityImageUrl(costValueInterestSection.backgroundImage) ||
                "/homepage/cost-value-interest.webp"
              : "/homepage/cost-value-interest.webp"
          }
          alt="Christchurch Cityscape"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/50"></div>
      </div>

      {/* Text Overlay - Left Top Corner */}
      <div className="absolute top-8 left-8 md:top-16 md:left-10 z-10">
        <h2 className="text-6xl md:text-6xl lg:text-9xl font-bold text-white leading-none urw-bold">
          <motion.span 
            className="block"
            initial={{ opacity: 0, x: -100 }}
            animate={(isHovered || isInView) ? { opacity: 1, x: 0 } : { opacity: 0, x: -100 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            Cost.
          </motion.span>
          <motion.span 
            className="block"
            initial={{ opacity: 0, x: -100 }}
            animate={(isHovered || isInView) ? { opacity: 1, x: 0 } : { opacity: 0, x: -100 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
          >
            Value.
          </motion.span>
          <motion.span 
            className="block"
            initial={{ opacity: 0, x: -100 }}
            animate={(isHovered || isInView) ? { opacity: 1, x: 0 } : { opacity: 0, x: -100 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.6 }}
          >
            Interest.
          </motion.span>
        </h2>
      </div>

      {/* Data Points - Left Bottom on mobile, Right Bottom on desktop */}
      <div className="absolute bottom-8 left-8 md:bottom-0 md:left-auto md:right-16 z-10">
        <div className="flex flex-col md:flex-row items-start md:items-end space-y-4 md:space-y-0 md:space-x-6 lg:space-x-8">

          {/* Divider Line - Hidden on mobile */}
          <div className="hidden md:block w-px h-32 md:h-40 lg:h-64 bg-white"></div>

          {/* Average Property Price */}
          <div className="text-left">
            <div className="text-4xl md:text-3xl lg:text-5xl font-bold text-white mb-8 md:mb-36 urw-bold">
              {costValueInterestSection?.averagePropertyPrice || "$769,984"}
            </div>
            <div className="text-md md:text-sm lg:text-lg text-white leading-tight mb-4 md:mb-8">
              <div>Average Property</div>
              <div>Price</div>
            </div>
          </div>

          {/* Divider Line - Hidden on mobile */}
          <div className="hidden md:block w-px h-32 md:h-40 lg:h-64 bg-white"></div>

          {/* Annual Value Growth */}
          <div className="text-left">
            <div className="text-4xl md:text-3xl lg:text-5xl font-bold text-white mb-8 md:mb-36 urw-bold">
              {costValueInterestSection?.annualValueGrowth || "5.27%"}
            </div>
            <div className="text-md md:text-sm lg:text-lg text-white leading-tight mb-4 md:mb-8">
              <div>Annual Value</div>
              <div>Growth</div>
            </div>
          </div>

          {/* Divider Line - Hidden on mobile */}
          <div className="hidden md:block w-px h-32 md:h-40 lg:h-64 bg-white"></div>

          {/* Current Mortgage Rates */}
          <div className="text-left">
            <div className="text-4xl md:text-3xl lg:text-5xl font-bold text-white mb-8 md:mb-36 urw-bold">
              {costValueInterestSection?.currentMortgageRates || "4.99%"}
            </div>
            <div className="text-md md:text-sm lg:text-lg text-white leading-tight mb-4 md:mb-8">
              <div>Current Mortgage</div>
              <div>Rates</div>
            </div>
          </div>
        </div>
      </div>
      
    </section>
  );
}
