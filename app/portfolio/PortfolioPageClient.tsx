"use client";

import Navbar from "@/components/Navbar";
import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { getPortfolioProperties, HomeProperty } from "@/lib/properties";
import { getSanityImageUrl } from "@/lib/sanity-image";
import { GoArrowRight } from "react-icons/go";
import type { PortfolioBannerSection } from "@/lib/portfolio-page";

interface PortfolioPageClientProps {
  bannerSection: PortfolioBannerSection | null;
}

export default function PortfolioPageClient({
  bannerSection,
}: PortfolioPageClientProps) {
  const [properties, setProperties] = useState<HomeProperty[]>([]);
  const [isMobile, setIsMobile] = useState(false);
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "0px 0px -500px 0px" });

  // Fetch portfolio properties (sold-out + for-sale) from Sanity on mount
  useEffect(() => {
    const fetchProperties = async () => {
      try {
        const portfolioProperties = await getPortfolioProperties();
        setProperties(portfolioProperties);
      } catch (error) {
        console.error("Failed to fetch portfolio properties:", error);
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

  const bannerTitle = bannerSection?.title || "Portfolio";
  const breadcrumbLabel = bannerSection?.breadcrumbLabel || "Portfolio";
  const bannerBackground =
    (bannerSection?.backgroundImage &&
      getSanityImageUrl(bannerSection.backgroundImage)) ||
    "/portfolio/Exterior_02-B.webp";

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
          {/* Section intro when we have properties */}
          {properties.length > 0 && (
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-zinc-700 urw-bold mb-4">
                Our Developments
              </h2>
              <p className="text-lg text-zinc-600 sentient-light max-w-2xl mx-auto">
                Completed projects and current developments across Australia.
              </p>
            </div>
          )}

          {/* Properties Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {properties.map((property, index) => {
              const propertySlug =
                property.slug ||
                property.title
                  .toLowerCase()
                  .replace(/\s+/g, "-")
                  .replace(/,/g, "");
              const propertyUrl = `/properties/${propertySlug}`;
              const isSoldOut = property.status === "sold-out";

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
                      {isSoldOut ? (
                        <div className="absolute bottom-4 left-4 text-white px-3 py-1 rounded text-sm urw-bold bg-red-600 z-10">
                          Sold Out
                        </div>
                      ) : (
                        <div className="absolute bottom-4 left-4 text-zinc-800 px-3 py-1 rounded text-sm urw-bold bg-[#ffcb05] z-10">
                          Available
                        </div>
                      )}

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
                            <span className="urw-bold text-[12px] tracking-[0.2em] uppercase">EXPLORE</span>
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

          {/* Empty state when no properties in Sanity */}
          {properties.length === 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.5 }}
              className="text-center py-16 px-6"
            >
              <h2 className="text-2xl md:text-3xl font-bold text-zinc-700 urw-bold mb-4">
                Our Developments
              </h2>
              <p className="text-lg text-zinc-600 sentient-light max-w-xl mx-auto mb-8">
                View our completed and current developments across Australia.
                Properties will appear here once added to the portfolio.
              </p>
              <Link
                href="/properties"
                className="inline-flex items-center gap-2 bg-[#ffcb05] text-zinc-800 font-semibold py-3 px-6 rounded-full hover:bg-[#e6b800] transition-colors urw-bold"
              >
                View available properties
                <GoArrowRight className="w-5 h-5" />
              </Link>
            </motion.div>
          )}
        </div>
      </section>
    </>
  );
}

