"use client";

import Navbar from "@/components/Navbar";
import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  getPropertiesForSale,
  getSoldOutProperties,
  HomeProperty,
} from "@/lib/properties";
import { getSanityImageUrl } from "@/lib/sanity-image";
import { GoArrowRight } from "react-icons/go";
import type { PropertiesBannerSection } from "@/lib/properties-page";

interface PropertiesPageClientProps {
  bannerSection: PropertiesBannerSection | null;
}

export default function PropertiesPageClient({
  bannerSection,
}: PropertiesPageClientProps) {
  const [properties, setProperties] = useState<HomeProperty[]>([]);
  const [portfolioProperties, setPortfolioProperties] = useState<
    HomeProperty[]
  >([]);
  const [isMobile, setIsMobile] = useState(false);
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);
  const [hoveredPortfolioCard, setHoveredPortfolioCard] = useState<
    string | null
  >(null);
  const ref = useRef(null);
  const portfolioRef = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "0px 0px -500px 0px" });
  const isPortfolioInView = useInView(portfolioRef, {
    once: true,
    margin: "0px 0px -500px 0px",
  });

  // Fetch properties from Sanity on mount
  useEffect(() => {
    const fetchProperties = async () => {
      try {
        const [forSale, soldOut] = await Promise.all([
          getPropertiesForSale(),
          getSoldOutProperties(),
        ]);
        setProperties(forSale);
        setPortfolioProperties(soldOut);
      } catch (error) {
        console.error("Failed to fetch properties for properties page:", error);
      }
    };

    fetchProperties();
  }, []);

  // Check if mobile on mount and resize
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 910); // 910px breakpoint
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // Hover handlers for explore button
  const handleMouseEnter = (propertyId: string) => {
    if (!isMobile) {
      setHoveredCard(propertyId);
    }
  };

  const handleMouseLeave = () => {
    setHoveredCard(null);
  };

  // Hover handlers for portfolio explore button
  const handlePortfolioMouseEnter = (propertyId: string) => {
    if (!isMobile) {
      setHoveredPortfolioCard(propertyId);
    }
  };

  const handlePortfolioMouseLeave = () => {
    setHoveredPortfolioCard(null);
  };

  const bannerTitle = bannerSection?.title || "Properties";
  const breadcrumbLabel = bannerSection?.breadcrumbLabel || "Properties";
  const bannerBackground =
    (bannerSection?.backgroundImage &&
      getSanityImageUrl(bannerSection.backgroundImage)) ||
    "/properties/banner-bg.jpg";

  return (
    <>
      <Navbar />

      {/* Banner Section */}
      <section
        className="relative h-[30vh] md:h-[50vh] w-full bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('${bannerBackground}')`,
        }}
      >
        <div className="absolute inset-0 bg-black/40 bg-opacity-40 flex flex-col items-center justify-center">
          <h1 className="text-4xl md:text-6xl lg:text-7xl urw-bold text-white text-center">
            {bannerTitle}
          </h1>
        </div>

        {/* Bottom Section with Divider and Breadcrumb */}
        <div className="absolute bottom-0 left-0 right-0 pb-8">
          {/* Divider Line */}
          <div className="w-full h-[1px] bg-white/30 mb-6"></div>

          {/* Breadcrumb */}
          <nav className="flex items-center justify-center space-x-2 text-white text-sm">
            <Link href="/" className="block relative group">
              <span className="relative z-10">Home</span>
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-white transition-all duration-300 group-hover:w-full"></span>
            </Link>
            <span className="text-gray-300">/</span>
            <span>{breadcrumbLabel}</span>
          </nav>
        </div>
      </section>

      {/* Properties Section */}
      <section ref={ref} className="relative h-auto bg-white py-16 px-8">
        <div className="max-w-7xl mx-auto">
          {/* Properties Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {properties.map((property, index) => {
              const propertySlug =
                property.slug ||
                property.title.toLowerCase().replace(/\s+/g, "-").replace(/,/g, "");
              const propertyUrl = `/properties/${propertySlug}`;

              return (
                <Link
                  key={property._id}
                  href={propertyUrl}
                  className="block"
                >
                  <motion.div
                    className="bg-white rounded-lg overflow-hidden shadow-sm relative group cursor-pointer"
                    initial={{ opacity: 0, y: 100 }}
                    animate={
                      isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 100 }
                    }
                    transition={{
                      duration: 0.6,
                      delay: index * 0.1,
                      ease: "easeOut",
                    }}
                    onMouseEnter={() => handleMouseEnter(property._id)}
                    onMouseLeave={handleMouseLeave}
                  >
                    {/* Property Image */}
                    <div className="relative h-64 md:h-80">
                      <Image
                        src={
                          getSanityImageUrl(property.mainImage) ||
                          "/homepage/properties/property-placeholder.webp"
                        }
                        alt={property.title}
                        fill
                        className="object-cover"
                      />
                      {/* Status Badge */}
                      <div
                        className={`absolute bottom-4 left-4 text-white px-3 py-1 rounded text-sm urw-bold z-10 ${
                          property.status === "for-sale"
                            ? "bg-green-600"
                            : "bg-red-600"
                        }`}
                      >
                        {property.status === "for-sale" ? "For Sale" : "Sold Out"}
                      </div>

                      {/* Explore Button - Desktop Only */}
                      {!isMobile && (
                        <div
                          className={`absolute inset-0 flex items-center justify-center transition-all duration-300 pointer-events-none ${
                            hoveredCard === property._id
                              ? "opacity-100 scale-100"
                              : "opacity-0 scale-75"
                          }`}
                        >
                          <div className="bg-[#ffcb05] text-white w-24 h-24 rounded-full text-sm shadow-lg flex items-center justify-center">
                            <span className="font-sans font-light">EXPLORE</span>
                            {hoveredCard === property._id && (
                              <motion.span
                                initial={{ x: -2, opacity: 0, scale: 1 }}
                                animate={{ x: 2, opacity: 1, scale: 1.3 }}
                                transition={{
                                  duration: 0.4,
                                  delay: 0.05,
                                  ease: "easeOut",
                                }}
                                className="font-light ml-0.5"
                              >
                                <GoArrowRight />
                              </motion.span>
                            )}
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Property Details */}
                    <div className="p-6 text-center">
                      {/* Property Title */}
                      <h3 className="text-3xl font-bold text-zinc-700 mb-4 urw-bold">
                        {property.title}
                      </h3>

                      {/* Property Specs */}
                      <div className="bg-white border border-zinc-200 rounded-full px-4 py-2 inline-block urw-bold">
                        <div className="flex items-center space-x-4 text-sm text-zinc-700">
                          <span>
                            Bed{" "}
                            <span className="font-bold">
                              {property.specs?.beds || "-"}
                            </span>
                          </span>
                          <span>
                            Bath{" "}
                            <span className="font-bold">
                              {property.specs?.baths || "-"}
                            </span>
                          </span>
                          <span>
                            Carpark{" "}
                            <span className="font-bold">
                              {property.specs?.carparks || "-"}
                            </span>
                          </span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section
        ref={portfolioRef}
        className="relative h-auto bg-gray-50 py-16 px-8"
      >
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="text-left mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-zinc-700 mb-4 urw-bold">
              Our Portfolio
            </h2>
          </div>

          {/* Portfolio Properties Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {portfolioProperties.map((property, index) => {
              const propertySlug =
                property.slug ||
                property.title.toLowerCase().replace(/\s+/g, "-").replace(/,/g, "");
              const propertyUrl = `/properties/${propertySlug}`;

              return (
                <Link
                  key={property._id}
                  href={propertyUrl}
                  className="block"
                >
                  <motion.div
                    className="bg-white rounded-lg overflow-hidden shadow-sm relative group cursor-pointer"
                    initial={{ opacity: 0, y: 100 }}
                    animate={
                      isPortfolioInView
                        ? { opacity: 1, y: 0 }
                        : { opacity: 0, y: 100 }
                    }
                    transition={{
                      duration: 0.6,
                      delay: index * 0.1,
                      ease: "easeOut",
                    }}
                    onMouseEnter={() => handlePortfolioMouseEnter(property._id)}
                    onMouseLeave={handlePortfolioMouseLeave}
                  >
                    {/* Property Image */}
                    <div className="relative h-64 md:h-80">
                      <Image
                        src={
                          getSanityImageUrl(property.mainImage) ||
                          "/homepage/properties/property-placeholder.webp"
                        }
                        alt={property.title}
                        fill
                        className="object-cover"
                      />
                      {/* Status Badge */}
                      <div className="absolute bottom-4 left-4 text-white px-3 py-1 rounded text-sm urw-bold bg-red-600 z-10">
                        Sold Out
                      </div>

                      {/* Explore Button - Desktop Only */}
                      {!isMobile && (
                        <div
                          className={`absolute inset-0 flex items-center justify-center transition-all duration-300 pointer-events-none ${
                            hoveredPortfolioCard === property._id
                              ? "opacity-100 scale-100"
                              : "opacity-0 scale-75"
                          }`}
                        >
                          <div className="bg-[#ffcb05] text-white w-24 h-24 rounded-full text-sm shadow-lg flex items-center justify-center">
                            <span className="font-sans font-light">EXPLORE</span>
                            {hoveredPortfolioCard === property._id && (
                              <motion.span
                                initial={{ x: -2, opacity: 0, scale: 1 }}
                                animate={{ x: 2, opacity: 1, scale: 1.3 }}
                                transition={{
                                  duration: 0.4,
                                  delay: 0.05,
                                  ease: "easeOut",
                                }}
                                className="font-light ml-0.5"
                              >
                                <GoArrowRight />
                              </motion.span>
                            )}
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Property Details */}
                    <div className="p-6 text-center">
                      {/* Property Title */}
                      <h3 className="text-3xl font-bold text-zinc-700 mb-4 urw-bold">
                        {property.title}
                      </h3>

                      {/* Property Specs */}
                      <div className="bg-white border border-zinc-200 rounded-full px-4 py-2 inline-block urw-bold">
                        <div className="flex items-center space-x-4 text-sm text-zinc-700">
                          <span>
                            Bed{" "}
                            <span className="font-bold">
                              {property.specs?.beds || "-"}
                            </span>
                          </span>
                          <span>
                            Bath{" "}
                            <span className="font-bold">
                              {property.specs?.baths || "-"}
                            </span>
                          </span>
                          <span>
                            Carpark{" "}
                            <span className="font-bold">
                              {property.specs?.carparks || "-"}
                            </span>
                          </span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}

