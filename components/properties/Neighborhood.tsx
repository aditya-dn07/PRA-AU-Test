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
    <section ref={ref} className="relative bg-[#bdcacb] py-16">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
          className="flex flex-col lg:flex-row min-h-[600px]"
        >
          {/* Left Text Section - 40% */}
          <div className="lg:w-2/5 bg-[#bdcacb flex items-center px-8 lg:pl-0 lg:pr-12 py-12">
            <div className="w-full">
              {/* Small Title */}
              <div className="mb-6">
                <span className="text-sm font-medium text-black uppercase tracking-[0.2em] urw-bold">
                  NEIGHBORHOOD
                </span>
                <div className="w-16 h-0.5 bg-black mt-2"></div>
              </div>

              {/* Main Heading */}
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-zinc-800 mb-8 leading-tight urw-bold">
                A vibrant neighborhood
              </h2>

              {/* Description Text */}
              <p className="text-lg md:text-[22px] text-zinc-700 leading-relaxed sentient-light">
                {property.neighborhoodtext}
              </p>
            </div>
          </div>

          {/* Right Image Section - 60% */}
          <div className="lg:w-3/5 relative">
            <motion.div
              initial={{ opacity: 0, scale: 1.05 }}
              animate={
                isInView
                  ? { opacity: 1, scale: 1 }
                  : { opacity: 0, scale: 1.05 }
              }
              transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
              className="relative w-full h-full min-h-[400px] lg:min-h-[600px]"
            >
              <Image
                src={property.neighborhoodimage}
                alt="Neighborhood view"
                fill
                className="object-cover"
                sizes="(max-width: 910px) 100vw, (max-width: 1200px) 60vw, 60vw"
                priority
              />
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
