"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { getSanityImageUrl } from "@/lib/sanity-image";
import { GoArrowRight } from "react-icons/go";
import type { HomeProperty } from "@/lib/properties";

interface TownhousesForYouProps {
  smallHeading?: string;
  heading?: string;
  properties?: HomeProperty[];
}

export default function TownhousesForYou({
  smallHeading = "TOWNHOUSES FOR YOU",
  heading = "Townhouses For You",
  properties = [],
}: TownhousesForYouProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "0px 0px -100px 0px" });

  if (properties.length === 0) return null;

  return (
    <section
      ref={ref}
      className="relative bg-white py-16 px-6 lg:px-16 border-b border-zinc-200"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header - same style as Properties section */}
        <div className="mb-16">
          <div className="mb-6 flex flex-col items-center">
            <h3 className="text-[12px] tracking-[0.2em] uppercase font-medium text-zinc-900 urw-bold text-center">
              {smallHeading}
              <span className="block h-1 w-20 bg-[#ffcb05] mt-2 mx-auto" />
            </h3>
          </div>
          <div className="flex justify-center">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-center text-zinc-700 urw-bold leading-tight">
              {heading}
            </h2>
          </div>
        </div>

        {/* Property cards - same style as Properties, link to property page */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {properties.map((property, cardIndex) => {
            const propertySlug =
              property.slug ||
              property.title
                .toLowerCase()
                .replace(/\s+/g, "-")
                .replace(/,/g, "");
            const propertyUrl = `/properties/${propertySlug}`;
            const isComingSoon = property.status === "coming-soon";

            return (
              <Link key={property._id} href={propertyUrl} className="block">
                <motion.div
                  className="bg-white rounded-lg overflow-hidden shadow-sm relative group cursor-pointer h-full flex flex-col"
                  initial={{ opacity: 0, y: 60 }}
                  animate={
                    isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 60 }
                  }
                  transition={{
                    duration: 0.5,
                    delay: cardIndex * 0.1,
                    ease: "easeOut",
                  }}
                >
                  {/* Property Image */}
                  <div className="relative h-64 md:h-80 flex-shrink-0">
                    <Image
                      src={
                        getSanityImageUrl(property.mainImage) ||
                        "/homepage/properties/house1.webp"
                      }
                      alt={property.title}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                    {/* Badge: For Sale or Coming Soon */}
                    <div
                      className={`absolute bottom-4 left-4 text-white px-3 py-1 rounded text-sm urw-bold z-10 ${
                        isComingSoon ? "bg-amber-500" : "bg-green-600"
                      }`}
                    >
                      {isComingSoon ? "Coming Soon" : "For Sale"}
                    </div>
                    {/* Explore overlay - desktop */}
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100 pointer-events-none bg-black/20">
                      <div className="bg-[#ffcb05] text-black w-24 h-24 rounded-full text-sm shadow-lg flex items-center justify-center">
                        <span className="urw-bold text-[12px] tracking-[0.2em] uppercase">EXPLORE</span>
                        <GoArrowRight className="ml-1 w-5 h-5" />
                      </div>
                    </div>
                  </div>

                  {/* Property Details */}
                  <div className="p-6 text-center flex-1 flex flex-col">
                    <h3 className="text-2xl md:text-3xl font-bold text-zinc-700 mb-4 urw-bold">
                      {property.title}
                    </h3>
                    {(property.specs?.beds ||
                      property.specs?.baths ||
                      property.specs?.carparks) && (
                      <div className="bg-white border border-zinc-200 rounded-full px-4 py-2 inline-block urw-bold mt-auto">
                        <div className="flex flex-wrap justify-center gap-x-4 gap-y-1 text-sm text-zinc-700">
                          {property.specs?.beds && (
                            <span>
                              Bed{" "}
                              <span className="font-bold">
                                {property.specs.beds}
                              </span>
                            </span>
                          )}
                          {property.specs?.baths && (
                            <span>
                              Bath{" "}
                              <span className="font-bold">
                                {property.specs.baths}
                              </span>
                            </span>
                          )}
                          {property.specs?.carparks && (
                            <span>
                              Car{" "}
                              <span className="font-bold">
                                {property.specs.carparks}
                              </span>
                            </span>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                </motion.div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
