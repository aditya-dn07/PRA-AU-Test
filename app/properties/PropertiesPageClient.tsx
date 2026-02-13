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
import PropertiesHero from "@/components/properties/PropertiesHero";
import PropertiesIntro from "@/components/properties/PropertiesIntro";
import PropertyFilters, {
  FilterState,
} from "@/components/properties/PropertyFilters";
import PropertiesBelmontFocus from "@/components/properties/PropertiesBelmontFocus";
import PropertiesTypesExplainer from "@/components/properties/PropertiesTypesExplainer";
import PropertiesOffPlanTurnkey from "@/components/properties/PropertiesOffPlanTurnkey";
import PropertiesBuyerPathways from "@/components/properties/PropertiesBuyerPathways";
import PropertiesFAQs from "@/components/properties/PropertiesFAQs";
import PropertiesFinalCTA from "@/components/properties/PropertiesFinalCTA";

interface PropertiesPageClientProps {
  bannerSection: PropertiesBannerSection | null;
  initialSoldOutProperties?: HomeProperty[];
}

export default function PropertiesPageClient({
  bannerSection,
  initialSoldOutProperties = [],
}: PropertiesPageClientProps) {
  const [allProperties, setAllProperties] = useState<HomeProperty[]>([]);
  const [properties, setProperties] = useState<HomeProperty[]>([]);
  const [soldOutProperties, setSoldOutProperties] = useState<HomeProperty[]>(
    initialSoldOutProperties
  );
  const [filters, setFilters] = useState<FilterState>({
    status: null,
    suburb: null,
    propertyType: null,
    bedrooms: null,
    buyerType: null,
  });
  const [isMobile, setIsMobile] = useState(false);
  const ref = useRef(null);
  const portfolioRef = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "0px 0px -500px 0px" });
  const isPortfolioInView = useInView(portfolioRef, {
    once: true,
    margin: "0px 0px -200px 0px",
  });

  // Fetch properties from Sanity on mount (sold-out comes from server via initialSoldOutProperties)
  useEffect(() => {
    const fetchProperties = async () => {
      try {
        const forSale = await getPropertiesForSale();
        setAllProperties(forSale);
        setProperties(forSale);
        // Only fetch sold-out on client if not provided from server
        if (initialSoldOutProperties.length === 0) {
          const soldOut = await getSoldOutProperties();
          setSoldOutProperties(soldOut);
        }
      } catch (error) {
        console.error("Failed to fetch properties for properties page:", error);
      }
    };

    fetchProperties();
  }, [initialSoldOutProperties.length]);

  // Filter properties based on selected filters
  useEffect(() => {
    let filtered = [...allProperties];

    // Filter by status (map "for-sale" to "Available" for now)
    if (filters.status) {
      if (filters.status === "Available") {
        filtered = filtered.filter((p) => p.status === "for-sale");
      } else if (filters.status === "Under Construction") {
        // Will work once we add constructionStatus field
        // filtered = filtered.filter((p) => p.constructionStatus === "under-construction");
      } else if (filters.status === "Coming Soon") {
        // Will work once we add constructionStatus field
        // filtered = filtered.filter((p) => p.constructionStatus === "coming-soon");
      }
    }

    // Filter by bedrooms
    if (filters.bedrooms) {
      const bedCount = parseInt(filters.bedrooms);
      filtered = filtered.filter((p) => {
        const beds = p.specs?.beds;
        if (!beds) return false;
        // Handle ranges like "2-3" or single values like "2"
        const bedNumbers = beds
          .split("-")
          .map((b) => parseInt(b.trim()))
          .filter((b) => !isNaN(b));
        // Check if the selected bedroom count is within the range or matches exactly
        if (bedNumbers.length === 1) {
          return bedNumbers[0] === bedCount;
        } else if (bedNumbers.length === 2) {
          return bedCount >= bedNumbers[0] && bedCount <= bedNumbers[1];
        }
        return bedNumbers.includes(bedCount);
      });
    }

    // Filter by suburb (will work once we add suburb field)
    // if (filters.suburb) {
    //   filtered = filtered.filter((p) => p.suburb === filters.suburb);
    // }

    // Filter by property type (will work once we add propertyType field)
    // if (filters.propertyType) {
    //   filtered = filtered.filter((p) => p.propertyType === filters.propertyType.toLowerCase());
    // }

    // Filter by buyer type (will work once we add buyerTypes field)
    // if (filters.buyerType) {
    //   filtered = filtered.filter((p) => 
    //     p.buyerTypes?.includes(filters.buyerType?.toLowerCase().replace("‑", "-") || "")
    //   );
    // }

    setProperties(filtered);
  }, [filters, allProperties]);

  // Check if mobile on mount and resize
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 910); // 910px breakpoint
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  return (
    <>
      <Navbar />

      {/* Hero Section */}
      <PropertiesHero />

      {/* Intro Section */}
      <PropertiesIntro />

      {/* Property Filters */}
      <PropertyFilters filters={filters} onFilterChange={setFilters} />

      {/* Properties Section */}
      <section
        id="properties-grid"
        ref={ref}
        className="relative h-auto bg-white py-16 px-8"
      >
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-zinc-700 urw-bold mb-4">
              Available & Upcoming Properties
            </h2>
            <p className="text-lg text-zinc-600 sentient-light">
              {properties.length === 0
                ? "No properties match your filters. Try adjusting your search."
                : `Showing ${properties.length} ${properties.length === 1 ? "property" : "properties"}`}
            </p>
          </div>

          {/* Properties Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {properties.map((property, index) => {
              const propertySlug =
                property.slug ||
                property.title.toLowerCase().replace(/\s+/g, "-").replace(/,/g, "");
              const propertyUrl = `/properties/${propertySlug}`;
              
              // Extract suburb from title or use placeholder
              // Format: "4‑Bedroom Modern Home – Belmont" or similar
              // Handle both en dash (–) and hyphen (-)
              let suburb = "Perth"; // Default
              let displayTitle = property.title;
              
              if (property.title.includes("–")) {
                const parts = property.title.split("–");
                displayTitle = parts[0]?.trim() || property.title;
                suburb = parts[1]?.trim() || "Perth";
              } else if (property.title.includes(" - ")) {
                const parts = property.title.split(" - ");
                displayTitle = parts[0]?.trim() || property.title;
                suburb = parts[1]?.trim() || "Perth";
              }

              // Placeholder for price (will come from schema later)
              const price = null; // Will be property.price when schema is updated

              return (
                <motion.div
                  key={property._id}
                  className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-300 flex flex-col"
                  initial={{ opacity: 0, y: 100 }}
                  animate={
                    isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 100 }
                  }
                  transition={{
                    duration: 0.6,
                    delay: index * 0.1,
                    ease: "easeOut",
                  }}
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
                      className={`absolute top-4 left-4 text-white px-3 py-1.5 rounded-full text-xs md:text-sm urw-bold z-10 ${
                        property.status === "for-sale"
                          ? "bg-green-600"
                          : "bg-orange-500"
                      }`}
                    >
                      {property.status === "for-sale" ? "Available" : "Coming Soon"}
                    </div>
                  </div>

                  {/* Property Details */}
                  <div className="p-6 flex flex-col flex-grow">
                    {/* Property Title */}
                    <h3 className="text-2xl md:text-3xl font-bold text-zinc-700 mb-2 urw-bold">
                      {displayTitle}
                    </h3>

                    {/* Suburb */}
                    <p className="text-base text-zinc-600 mb-4 sentient-light">
                      {suburb}
                    </p>

                    {/* Property Specs */}
                    <div className="flex items-center gap-4 mb-4 text-sm text-zinc-700 urw-bold">
                      <span>
                        <span className="font-bold">{property.specs?.beds || "-"}</span> Bed
                      </span>
                      <span className="text-zinc-300">|</span>
                      <span>
                        <span className="font-bold">{property.specs?.baths || "-"}</span> Bath
                      </span>
                      <span className="text-zinc-300">|</span>
                      <span>
                        <span className="font-bold">{property.specs?.carparks || "-"}</span> Parking
                      </span>
                    </div>

                    {/* Price */}
                    <div className="mb-4">
                      {price ? (
                        <p className="text-2xl font-bold text-zinc-700 urw-bold">
                          {price}
                        </p>
                      ) : (
                        <p className="text-lg text-zinc-600 urw-bold">
                          Price on Enquiry
                        </p>
                      )}
                    </div>

                    {/* Bullet Points */}
                    <ul className="space-y-2 mb-6 flex-grow">
                      <li className="flex items-start text-sm text-zinc-600 sentient-light">
                        <span className="text-[#ffcb05] mr-2">•</span>
                        <span>Fixed‑Price Property</span>
                      </li>
                      <li className="flex items-start text-sm text-zinc-600 sentient-light">
                        <span className="text-[#ffcb05] mr-2">•</span>
                        <span>Premium inclusions</span>
                      </li>
                      <li className="flex items-start text-sm text-zinc-600 sentient-light">
                        <span className="text-[#ffcb05] mr-2">•</span>
                        <span>Ideal for families & investors</span>
                      </li>
                    </ul>

                    {/* View Property CTA */}
                    <Link href={propertyUrl} className="block mt-auto">
                      <button className="w-full bg-[#ffcb05] text-black px-6 py-3 rounded-full font-semibold hover:bg-[#e6b800] transition-colors urw-bold text-sm md:text-base flex items-center justify-center gap-2 group">
                        <span>
                          {bannerSection?.viewPropertyButtonText ?? "View Property"}
                        </span>
                        <GoArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </button>
                    </Link>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Portfolio Section - Sold Out Properties */}
      <section
        id="portfolio"
        ref={portfolioRef}
        className="relative h-auto bg-zinc-50 py-16 md:py-20 px-8 border-t border-zinc-200"
      >
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="mb-12">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-zinc-700 urw-bold">
              Portfolio
            </h2>
            <p className="text-lg text-zinc-600 sentient-light mt-2">
              Previously sold properties by PRA Developments
            </p>
          </div>

          {/* Portfolio Grid */}
          {soldOutProperties.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {soldOutProperties.slice(0, 3).map((property, index) => {
                const propertySlug =
                  property.slug ||
                  property.title
                    .toLowerCase()
                    .replace(/\s+/g, "-")
                    .replace(/,/g, "");
                const propertyUrl = `/properties/${propertySlug}`;

                let suburb = "Perth";
                let displayTitle = property.title;
                if (property.title.includes("–")) {
                  const parts = property.title.split("–");
                  displayTitle = parts[0]?.trim() || property.title;
                  suburb = parts[1]?.trim() || "Perth";
                } else if (property.title.includes(" - ")) {
                  const parts = property.title.split(" - ");
                  displayTitle = parts[0]?.trim() || property.title;
                  suburb = parts[1]?.trim() || "Perth";
                }

                return (
                  <motion.div
                    key={property._id}
                    className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-300 flex flex-col"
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
                  >
                    <Link href={propertyUrl} className="block flex flex-col flex-grow">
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
                        {/* Sold Out Badge */}
                        <div className="absolute top-4 left-4 text-white px-3 py-1.5 rounded-full text-xs md:text-sm urw-bold z-10 bg-zinc-600">
                          Sold Out
                        </div>
                      </div>

                      {/* Property Details */}
                      <div className="p-6 flex flex-col flex-grow">
                        <h3 className="text-2xl md:text-3xl font-bold text-zinc-700 mb-2 urw-bold">
                          {displayTitle}
                        </h3>
                        <p className="text-base text-zinc-600 mb-4 sentient-light">
                          {suburb}
                        </p>
                        <div className="flex items-center gap-4 mb-4 text-sm text-zinc-700 urw-bold">
                          <span>
                            <span className="font-bold">
                              {property.specs?.beds || "-"}
                            </span>{" "}
                            Bed
                          </span>
                          <span className="text-zinc-300">|</span>
                          <span>
                            <span className="font-bold">
                              {property.specs?.baths || "-"}
                            </span>{" "}
                            Bath
                          </span>
                          <span className="text-zinc-300">|</span>
                          <span>
                            <span className="font-bold">
                              {property.specs?.carparks || "-"}
                            </span>{" "}
                            Parking
                          </span>
                        </div>
                        <div className="mt-auto pt-4">
                          <span className="block w-full bg-[#ffcb05] text-black px-6 py-3 rounded-full font-semibold hover:bg-[#e6b800] transition-colors urw-bold text-sm md:text-base flex items-center justify-center gap-2 group">
                            {bannerSection?.viewPropertyButtonText ?? "View Property"}
                            <GoArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                          </span>
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                );
              })}
            </div>
          ) : (
            <p className="text-zinc-500 sentient-light text-center py-12">
              No sold properties to display yet.
            </p>
          )}
        </div>
      </section>

      {/* Belmont Focus Section */}
      <PropertiesBelmontFocus />

      {/* Property Types Explainer Section */}
      <PropertiesTypesExplainer />

      {/* Off-Plan & Turnkey Section */}
      <PropertiesOffPlanTurnkey />

      {/* Buyer Pathways Section */}
      <PropertiesBuyerPathways />

      {/* FAQs Section */}
      <PropertiesFAQs />

      {/* Final CTA Section */}
      <PropertiesFinalCTA />
    </>
  );
}

