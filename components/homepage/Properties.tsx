"use client";
import { getRichField } from "@/lib/rich-text";
import RichContent from "@/components/RichContent";

import { useState, useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";
import Link from "next/link";
import {
  getPropertiesSection,
  PropertiesSectionData,
} from "@/lib/properties-section";
import { getPropertiesForSale, HomeProperty } from "@/lib/properties";
import {
  getPropertyStatusBadgeClasses,
  getPropertyStatusLabel,
} from "@/lib/property-status";
import { getSanityImageUrl } from "@/lib/sanity-image";
import PropertyImageSlot from "@/components/PropertyImageSlot";
import { GoArrowRight } from "react-icons/go";

interface PropertiesProps {
  smallHeading?: string;
  mainHeading?: string;
  bodyText?: string;
  bodyTextRich?: import("sanity").PortableTextBlock[];
  initialSectionData?: PropertiesSectionData | null;
  initialProperties?: HomeProperty[];
}

export default function Properties({
  smallHeading,
  mainHeading,
  bodyText, bodyTextRich,
  initialSectionData,
  initialProperties,
}: PropertiesProps = {} as PropertiesProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, {
    once: true,
    margin: "0px 0px -500px 0px",
  });

  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);
  const [propertiesSection, setPropertiesSection] =
    useState<PropertiesSectionData | null>(initialSectionData ?? null);
  const [properties, setProperties] = useState<HomeProperty[]>(
    initialProperties ?? []
  );

  useEffect(() => {
    if (initialSectionData !== undefined) return;
    getPropertiesSection().then(setPropertiesSection).catch(console.error);
  }, [initialSectionData]);

  useEffect(() => {
    if (initialProperties !== undefined) return;
    getPropertiesForSale().then(setProperties).catch(console.error);
  }, [initialProperties]);

  // Calculate total slides based on screen size
  const [isMobile, setIsMobile] = useState(false);

  // Check if mobile on mount and resize
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 910); // 910px breakpoint
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // Reset current slide when screen size changes
  useEffect(() => {
    setCurrentSlide(0);
  }, [isMobile]);

  const itemsPerSlide = isMobile ? 1 : 3;
  const totalSlides =
    properties.length > 0 ? Math.ceil(properties.length / itemsPerSlide) : 1;

  // Show navigation arrows only if there are more than 3 properties
  const showNavigation = properties.length > 3;

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % totalSlides);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  // Swipe detection functions
  const minSwipeDistance = 50;

  const onTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const onTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return;

    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;

    if (isLeftSwipe && currentSlide < totalSlides - 1) {
      nextSlide();
    }
    if (isRightSwipe && currentSlide > 0) {
      prevSlide();
    }
  };

  // Hover handlers for explore button
  const handleMouseEnter = (propertyId: string) => {
    if (!isMobile) {
      setHoveredCard(propertyId);
    }
  };

  const handleMouseLeave = () => {
    setHoveredCard(null);
  };

  return (
    <section
      id="properties-section"
      ref={ref}
      className="relative h-auto md:min-h-screen bg-white py-16 px-8 scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="mb-16">
          {/* Small Title - Centered */}
          <div className="mb-6 flex flex-col items-center">
            <p className="text-[12px] tracking-[0.2em] uppercase font-medium text-zinc-900 urw-bold text-center">
              {smallHeading || propertiesSection?.subtitle || "Properties"}
              <span className="block h-1 w-20 bg-[#ffcb05] mt-2 mx-auto"></span>
            </p>
          </div>

          {/* Main Heading - Centered */}
          <div className="flex justify-center">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-center text-zinc-700 urw-bold leading-tight">
              {mainHeading ||
                propertiesSection?.title ||
                "Explore Our Properties"}
            </h2>
          </div>
          {<RichContent value={bodyTextRich} fallback={bodyText && (
            <p className="mt-6 text-center text-lg text-zinc-600 sentient-light max-w-3xl mx-auto leading-relaxed">
              {bodyText}
            </p>
          )} />}
        </div>

        {/* Properties Carousel */}
        <div className="relative overflow-hidden">
          {/* Properties Container with Sliding Animation */}
          <div
            className="flex transition-transform duration-500 ease-in-out"
            style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            onTouchStart={onTouchStart}
            onTouchMove={onTouchMove}
            onTouchEnd={onTouchEnd}
          >
            {/* Generate slides dynamically */}
            {Array.from({ length: totalSlides }).map((_, slideIndex) => (
              <div key={slideIndex} className="w-full flex-shrink-0">
                <div
                  className={`grid gap-8 mb-8 ${
                    isMobile ? "grid-cols-1" : "grid-cols-1 md:grid-cols-3"
                  }`}
                >
                  {properties
                    .slice(
                      slideIndex * itemsPerSlide,
                      (slideIndex + 1) * itemsPerSlide
                    )
                    .map((property, cardIndex) => {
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
                              isInView
                                ? { opacity: 1, y: 0 }
                                : { opacity: 0, y: 100 }
                            }
                            transition={{
                              duration: 0.6,
                              delay: cardIndex * 0.1,
                              ease: "easeOut",
                            }}
                            onMouseEnter={() => handleMouseEnter(property._id)}
                            onMouseLeave={handleMouseLeave}
                          >
                            {/* Property Image */}
                            <div className="relative h-64 md:h-80">
                              <PropertyImageSlot
                                src={getSanityImageUrl(property.mainImage)}
                                alt={property.title}
                                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                              />
                              <div
                                className={`absolute bottom-4 left-4 px-3 py-1 rounded text-sm urw-bold z-10 ${getPropertyStatusBadgeClasses(property.status)}`}
                              >
                                {getPropertyStatusLabel(property.status)}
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
                                    <span className="urw-bold text-[12px] tracking-[0.2em] uppercase">
                                      EXPLORE
                                    </span>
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
                                      {property.specs?.beds}
                                    </span>
                                  </span>
                                  <span>
                                    Bath{" "}
                                    <span className="font-bold">
                                      {property.specs?.baths}
                                    </span>
                                  </span>
                                  <span>
                                    Carpark{" "}
                                    <span className="font-bold">
                                      {property.specs?.carparks}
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
            ))}
          </div>

          {/* Arrow Navigation - Only show if there are more than 3 properties */}
          {showNavigation && (
            <div className="flex justify-center items-center space-x-4">
              {/* Previous Button */}
              <button
                onClick={prevSlide}
                className="flex items-center justify-center w-12 h-12 bg-white border-2 border-gray-300 rounded-full hover:border-gray-900 hover:bg-[#ffcb05] transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                disabled={currentSlide === 0}
              >
                <svg
                  className="w-6 h-6 text-zinc-700"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
              </button>

              {/* Navigation Dots */}
              <div className="flex space-x-2">
                {Array.from({ length: totalSlides }).map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentSlide(index)}
                    className={`w-3 h-3 rounded-full transition-colors ${
                      index === currentSlide ? "bg-gray-900" : "bg-gray-300"
                    }`}
                  />
                ))}
              </div>

              {/* Next Button */}
              <button
                onClick={nextSlide}
                className="flex items-center justify-center w-12 h-12 bg-white border-2 border-gray-300 rounded-full hover:border-gray-900 hover:bg-[#ffcb05] transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                disabled={currentSlide === totalSlides - 1}
              >
                <svg
                  className="w-6 h-6 text-zinc-700"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
