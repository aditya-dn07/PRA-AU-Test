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
  const isInView = useInView(ref, { once: true, margin: "0px" });
  const [costValueInterestSection, setCostValueInterestSection] =
    useState<CostValueInterestSectionData | null>(null);
  const [animatedPrice, setAnimatedPrice] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);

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

  // Counter animation for property price
  useEffect(() => {
    if (isInView && !hasAnimated) {
      // Small delay to ensure the section is fully visible
      const timeoutId = setTimeout(() => {
        // Use the price from Sanity or fallback to default
        const priceString =
          costValueInterestSection?.averagePropertyPrice || "$769,984";
        
        // Extract numeric value from price string (e.g., "$769,984" -> 769984)
        const numericValue = parseInt(priceString.replace(/[^0-9]/g, ""), 10);

        if (isNaN(numericValue) || numericValue === 0) {
          // If we can't parse, just show the original string
          return;
        }

        // Start animation
        setHasAnimated(true);
        setAnimatedPrice(0); // Start from 0

        const duration = 2000; // 2 seconds
        const steps = 60; // Number of animation steps
        const increment = numericValue / steps;
        const stepDuration = duration / steps;

        let currentStep = 0;
        let timer: NodeJS.Timeout | null = null;
        
        timer = setInterval(() => {
          currentStep++;
          const currentValue = Math.min(
            Math.floor(increment * currentStep),
            numericValue
          );
          setAnimatedPrice(currentValue);

          if (currentStep >= steps || currentValue >= numericValue) {
            setAnimatedPrice(numericValue);
            if (timer) clearInterval(timer);
          }
        }, stepDuration);
      }, 100); // 100ms delay

      return () => {
        clearTimeout(timeoutId);
      };
    }
  }, [isInView, hasAnimated, costValueInterestSection?.averagePropertyPrice]);

  // Format number with commas and currency symbol
  const formatPrice = (value: number): string => {
    return `$${value.toLocaleString("en-US")}`;
  };
  return (
    <section
      ref={ref}
      className="cost-value-section relative min-h-screen flex items-center justify-center overflow-hidden"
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
        <h2 className="font-bold text-white leading-none urw-bold cost-value-heading">
          <motion.span
            className="block"
            initial={{ opacity: 0, x: -100 }}
            animate={
              isHovered || isInView
                ? { opacity: 1, x: 0 }
                : { opacity: 0, x: -100 }
            }
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            Cost.
          </motion.span>
          <motion.span
            className="block"
            initial={{ opacity: 0, x: -100 }}
            animate={
              isHovered || isInView
                ? { opacity: 1, x: 0 }
                : { opacity: 0, x: -100 }
            }
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
          >
            Value.
          </motion.span>
          <motion.span
            className="block"
            initial={{ opacity: 0, x: -100 }}
            animate={
              isHovered || isInView
                ? { opacity: 1, x: 0 }
                : { opacity: 0, x: -100 }
            }
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.6 }}
          >
            Interest.
          </motion.span>
        </h2>
      </div>

      {/* Data Points - Left Bottom on mobile, Right Bottom on desktop */}
      <div className="absolute bottom-8 left-8 md:bottom-0 md:left-auto md:right-16 z-10">
        <div className="flex flex-col md:flex-row items-start md:items-end space-y-4 md:space-y-0 md:space-x-6 lg:space-x-8 cost-value-data-columns">
          {/* Divider Line - Hidden on mobile */}
          <div className="hidden md:block w-px h-32 md:h-40 lg:h-64 bg-white cost-value-divider"></div>

          {/* Average Property Price */}
          <div className="text-left cost-value-column">
            <div className="text-4xl md:text-3xl lg:text-5xl font-bold text-white mb-8 md:mb-36 urw-bold cost-value-number">
              {isInView && hasAnimated && animatedPrice > 0
                ? formatPrice(animatedPrice)
                : costValueInterestSection?.averagePropertyPrice || "$769,984"}
            </div>
            <div className="text-md md:text-sm lg:text-lg text-white leading-tight mb-4 md:mb-8 cost-value-label">
              <div>Average Property</div>
              <div>Price</div>
            </div>
          </div>

          {/* Divider Line - Hidden on mobile */}
          <div className="hidden md:block w-px h-32 md:h-40 lg:h-64 bg-white cost-value-divider"></div>

          {/* Annual Value Growth */}
          <div className="text-left cost-value-column">
            <div className="text-4xl md:text-3xl lg:text-5xl font-bold text-white mb-8 md:mb-36 urw-bold cost-value-number">
              {costValueInterestSection?.annualValueGrowth || "5.27%"}
            </div>
            <div className="text-md md:text-sm lg:text-lg text-white leading-tight mb-4 md:mb-8 cost-value-label">
              <div>Annual Value</div>
              <div>Growth</div>
            </div>
          </div>

          {/* Divider Line - Hidden on mobile */}
          <div className="hidden md:block w-px h-32 md:h-40 lg:h-64 bg-white cost-value-divider"></div>

          {/* Current Mortgage Rates */}
          <div className="text-left cost-value-column">
            <div className="text-4xl md:text-3xl lg:text-5xl font-bold text-white mb-8 md:mb-36 urw-bold cost-value-number">
              {costValueInterestSection?.currentMortgageRates || "4.99%"}
            </div>
            <div className="text-md md:text-sm lg:text-lg text-white leading-tight mb-4 md:mb-8 cost-value-label">
              <div>Current Mortgage</div>
              <div>Rates</div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        /* Dynamic font size based on viewport width */
        .cost-value-heading {
          font-size: clamp(3.5rem, 9vw, 8rem);
        }
        
        /* Override global 910px breakpoint - force 768px breakpoint for this component */
        @media (max-width: 767px) {
          .cost-value-section [class*="md:"] {
            /* Reset all md: classes to mobile behavior below 768px */
          }
        }
        
        @media (min-width: 768px) and (max-width: 909px) {
          /* Force desktop behavior between 768px and 909px for this component */
          .cost-value-section .md\\:top-16 {
            top: 4rem !important;
          }
          .cost-value-section .md\\:left-10 {
            left: 2.5rem !important;
          }
          .cost-value-section .md\\:bottom-0 {
            bottom: 0 !important;
          }
          .cost-value-section .md\\:left-auto {
            left: auto !important;
          }
          .cost-value-section .md\\:right-16 {
            right: 4rem !important;
          }
          .cost-value-section .md\\:flex-row {
            flex-direction: row !important;
          }
          .cost-value-section .md\\:items-end {
            align-items: flex-end !important;
          }
          .cost-value-section .md\\:space-y-0 > * + * {
            margin-top: 0 !important;
          }
          .cost-value-section .md\\:space-x-6 > * + * {
            margin-left: 1.5rem !important;
          }
          .cost-value-section .md\\:block {
            display: block !important;
          }
          .cost-value-section .md\\:text-3xl {
            font-size: 1.875rem !important;
          }
          .cost-value-section .md\\:text-sm {
            font-size: 0.875rem !important;
          }
          .cost-value-section .md\\:mb-36 {
            margin-bottom: 9rem !important;
          }
          .cost-value-section .md\\:mb-8 {
            margin-bottom: 2rem !important;
          }
          .cost-value-section .md\\:h-40 {
            height: 10rem !important;
          }
        }
        
        @media (min-width: 1170px) and (max-width: 1180px) {
          .cost-value-data-columns {
            gap: 2rem !important;
          }
          .cost-value-number {
            font-size: 2.5rem !important;
            margin-bottom: 2rem !important;
          }
          .cost-value-label {
            font-size: 0.875rem !important;
            text-align: center !important;
          }
          .cost-value-label div {
            white-space: normal !important;
            word-wrap: break-word;
            max-width: 120px;
            margin: 0 auto;
          }
          .cost-value-column {
            text-align: center !important;
          }
        }
      `}</style>
    </section>
  );
}
