"use client";

import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import {
  getFeaturedPropertiesSection,
  FeaturedPropertiesSectionData,
} from "@/lib/featured-properties-section";
import { getSanityImageUrl } from "@/lib/sanity-image";
import RichTextRenderer from "@/components/RichTextRenderer";

interface FeaturedPropertiesProps {
  /** Server-provided or default data (e.g. for developer pages). When set, used instead of client fetch. */
  initialData?: FeaturedPropertiesSectionData | null;
}

export default function FeaturedProperties({
  initialData,
}: FeaturedPropertiesProps = {}) {
  const rightSectionRef = useRef(null);
  const isRightSectionInView = useInView(rightSectionRef, {
    once: true,
    margin: "-100px",
  });
  const [featuredPropertiesSection, setFeaturedPropertiesSection] =
    useState<FeaturedPropertiesSectionData | null>(initialData ?? null);

  useEffect(() => {
    if (initialData !== undefined) return;
    const fetchFeaturedPropertiesSection = async () => {
      try {
        const data = await getFeaturedPropertiesSection();
        setFeaturedPropertiesSection(data);
      } catch (error) {
        console.error("Failed to fetch featured properties section:", error);
      }
    };
    fetchFeaturedPropertiesSection();
  }, [initialData]);

  // Fallback sections if Sanity data is not available
  const defaultSections = [
    {
      id: 1,
      title: "Living Rooms",
      image: "/homepage/featuredproperties/livingroom.webp",
      description: "High End Property Development in Perth redefines modern living with elegant townhouses boasting spacious layouts, soaring ceilings, and sun-drenched interiors. Premium finishes, custom shelving, and designer furnishings elevate sophistication, crafting stylish, luxurious homes that feel open, inviting, and effortlessly refined."
    },
    {
      id: 2,
      title: "Bedrooms",
      image: "/homepage/featuredproperties/bedroom.webp",
      description: "Experience peace with High End Property Developers, crafting bedrooms with spacious layouts, premium finishes, and abundant natural light. Blending classic elegance with modern comfort, our designs offer low-maintenance luxury— perfect for those seeking high-end property development that redefines sophisticated living."
    },
    {
      id: 3,
      title: "Kitchens",
      image: "/homepage/featuredproperties/kitchen.webp",
      description: "Experience high-end living with a leading Property Developer in Perth! We design residential properties with premium kitchens that perfectly blend modern elegance and everyday practicality—ideal for hosting vibrant gatherings or creating cosy family meals."
    },
    {
      id: 4,
      title: "Bathrooms",
      image: "/homepage/featuredproperties/bathroom.webp",
      description: "Indulge in luxury with our meticulously designed bathrooms featuring premium fixtures, elegant finishes, and spa-like amenities. Our Property Developers in Perth create serene retreats that combine functionality with sophisticated design, offering the perfect sanctuary for relaxation and rejuvenation."
    }
  ];

  const resolvedSection = featuredPropertiesSection ?? undefined;
  const sections =
    resolvedSection?.sections && resolvedSection.sections.length > 0
      ? resolvedSection.sections.map((section, index) => ({
          id: index + 1,
          title: section.title || defaultSections[index]?.title || "",
          image: section.image
            ? getSanityImageUrl(section.image) ||
              defaultSections[index]?.image ||
              ""
            : defaultSections[index]?.image || "",
          description:
            section.description ||
            defaultSections[index]?.description ||
            "",
        }))
      : defaultSections;

  return (
    <section className="relative min-h-screen bg-white py-16 px-8">
      <div className="max-w-full">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-16">
          {/* Left Side - 65% */}
          <div className="lg:w-[65%] flex flex-col gap-12 order-2 lg:order-1">
            {sections.map((section) => (
              <div key={section.id} className="flex flex-col md:flex-row gap-8 relative">
                {/* Desktop: Image first, then text */}
                {/* Mobile: Text first, then image */}
                
                {/* Image - 60% on desktop, full width on mobile */}
                <div className="w-full md:w-[60%] relative h-64 md:h-96 overflow-hidden group order-2 md:order-1">
                  <Image
                    src={section.image}
                    alt={section.title}
                    fill
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-110" sizes="(max-width: 910px) 100vw, (max-width: 1280px) 33vw, 420px"
                  />
                </div>
                
                {/* Vertical Divider Line - Hidden on mobile */}
                <div className="hidden md:block absolute left-[60%] top-0 bottom-0 w-px bg-gray-300"></div>
                
                {/* Text - 40% on desktop, full width on mobile */}
                <div className="w-full md:w-[40%] flex flex-col justify-center order-1 md:order-2">
                  <h3 className="text-3xl md:text-4xl font-bold text-black mb-4 urw-bold">
                    {section.title}
                  </h3>
                  <RichTextRenderer 
                    content={section.description} 
                    paragraphClassName="text-zinc-700 leading-relaxed sentient-light text-base md:text-lg mb-4 last:mb-0" 
                  />
                </div>
                
                {/* Horizontal Divider Line - Only on mobile */}
                <div className="block md:hidden w-full h-px bg-gray-300 mt-8"></div>
              </div>
            ))}
          </div>

          {/* Right Side - 35% */}
          <div className="lg:w-[35%] order-1 lg:order-2">
            <div ref={rightSectionRef} className="max-w-lg sticky top-8">
              {/* Small Title */}
              <motion.div 
                className="mb-6"
                initial={{ opacity: 0, y: 50 }}
                animate={isRightSectionInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                transition={{ duration: 0.6, delay: 0 }}
              >
                <p className="text-[12px] tracking-[0.2em] uppercase font-medium text-zinc-900 urw-bold">
                  {resolvedSection?.smallTitle || "Featured Properties"}
                  <span className="block h-1 w-20 bg-[#ffcb05] mt-2"></span>
                </p>
              </motion.div>

              {/* Main Heading */}
              <motion.h2 
                className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-zinc-700 urw-bold leading-tight"
                initial={{ opacity: 0, y: 50 }}
                animate={isRightSectionInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                {resolvedSection?.heading || "Step Inside Your Future Home"}
              </motion.h2>

              <motion.div 
                className="mb-8"
                initial={{ opacity: 0, y: 50 }}
                animate={isRightSectionInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                <RichTextRenderer 
                  content={resolvedSection?.description || "Discover modern luxury in Perth – beautifully designed units, featuring sleek aesthetics and versatile layouts in Perth's vibrant CBD and surrounds."}
                  paragraphClassName="text-lg text-zinc-700 leading-relaxed sentient-light mb-4 last:mb-0"
                />
              </motion.div>

              {/* Property Image */}
              {resolvedSection?.heroImage && (
                <motion.div
                  className="relative h-80 md:h-80 rounded-lg overflow-hidden shadow-lg"
                  initial={{ opacity: 0, y: 50 }}
                  animate={
                    isRightSectionInView
                      ? { opacity: 1, y: 0 }
                      : { opacity: 0, y: 50 }
                  }
                  transition={{ duration: 0.6, delay: 0.6 }}
                >
                  <Image
                    src={
                      getSanityImageUrl(resolvedSection.heroImage) ||
                      "/homepage/featuredproperties/house1.webp"
                    }
                    alt="Featured property"
                    fill
                    className="object-cover" sizes="(max-width: 910px) 100vw, (max-width: 1280px) 33vw, 420px"
                  />
                </motion.div>
              )}
              {!resolvedSection?.heroImage && (
                <motion.div 
                  className="relative h-80 md:h-80 rounded-lg overflow-hidden shadow-lg"
                  initial={{ opacity: 0, y: 50 }}
                  animate={isRightSectionInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                  transition={{ duration: 0.6, delay: 0.6 }}
                >
                  <Image
                    src="/homepage/featuredproperties/house1.webp"
                    alt="Featured Property on Cashel Street"
                    fill
                    className="object-cover" sizes="(max-width: 910px) 100vw, (max-width: 1280px) 33vw, 420px"
                  />
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
