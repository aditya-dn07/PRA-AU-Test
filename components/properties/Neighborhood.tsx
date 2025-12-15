"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

interface Property {
  id: number;
  title: string;
  image: string;
  status: string;
  specs: {
    beds: string;
    baths: string;
    carparks: string;
  };
  units: Array<{
    name: string;
    bedroom: number;
    bathroom: number;
    carpark: number;
    floorArea: number;
    price: number;
  }>;
  about?: string;
  neighborhoodimage?: string;
  neighborhoodtext?: string;
  images?: string[];
}

interface NeighborhoodProps {
  property: Property;
}

export default function Neighborhood({ property }: NeighborhoodProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "0px 0px -200px 0px" });

  // Don't render if neighborhood data is missing
  if (!property.neighborhoodtext || !property.neighborhoodimage) {
    return null;
  }

  return (
    <section ref={ref} className="relative bg-[#C4D9D5] py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
          className="flex flex-col lg:flex-row"
        >
          {/* Left Text Section - 50% */}
          <div className="lg:w-1/2 flex items-center px-8 lg:px-12 py-12 lg:py-16">
            <div className="w-full">
              {/* Small Title */}
              <div className="mb-6">
                <div className="inline-block">
                  <span className="text-sm font-medium text-zinc-700 uppercase tracking-[0.2em] urw-bold block mb-2">
                    NEIGHBORHOOD
                  </span>
                  <div className="w-full h-[2px] bg-black"></div>
                </div>
              </div>

              {/* Main Heading */}
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-zinc-700 mb-8 leading-tight urw-bold">
                A vibrant neighborhood
              </h2>

              {/* Description Text */}
              <p className="text-lg md:text-[22px] text-zinc-700 leading-relaxed sentient-light">
                {property.neighborhoodtext}
              </p>
            </div>
          </div>

          {/* Right Image Section - 50% */}
          <div className="lg:w-1/2 relative min-h-[400px] lg:min-h-[600px]">
            <motion.div
              initial={{ opacity: 0, scale: 1.05 }}
              animate={
                isInView
                  ? { opacity: 1, scale: 1 }
                  : { opacity: 0, scale: 1.05 }
              }
              transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
              className="relative w-full h-full"
            >
              <Image
                src={property.neighborhoodimage}
                alt="Neighborhood view"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority
              />
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
