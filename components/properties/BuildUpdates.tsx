"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import { motion, useInView, AnimatePresence } from "framer-motion";

type Category = "Building" | "Interior" | "Environment";

interface BuildUpdateImage {
  id: string;
  category: Category;
  image: string;
  alt: string;
}

interface Property {
  buildUpdatesSection?: {
    content?: any[]; // Portable text blocks
    images?: Array<{
      image?: string;
      category?: string;
      alt?: string;
    }>;
  };
}

interface BuildUpdatesProps {
  property: Property;
}

// Helper function to render portable text blocks
const renderPortableText = (blocks: any[]): React.ReactNode => {
  if (!blocks || !Array.isArray(blocks)) {
    return null;
  }

  return blocks.map((block, blockIndex) => {
    if (block._type !== "block" || !block.children) {
      return null;
    }

    return (
      <p
        key={block._key || blockIndex}
        className="text-zinc-700 leading-relaxed text-lg md:text-[22px] sentient-light"
      >
        {block.children.map((child: any, childIndex: number) => {
          if (child._type !== "span" || !child.text) {
            return null;
          }

          // Check if text has marks (bold, italic, etc.)
          const marks = child.marks || [];
          const isBold = marks.includes("strong");
          const isItalic = marks.includes("em");

          if (isBold || isItalic) {
            return (
              <span
                key={child._key || childIndex}
                className={isBold ? "font-bold" : isItalic ? "italic" : ""}
              >
                {child.text}
              </span>
            );
          }

          return <span key={child._key || childIndex}>{child.text}</span>;
        })}
      </p>
    );
  });
};

export default function BuildUpdates({ property }: BuildUpdatesProps) {
  const [activeCategory, setActiveCategory] = useState<Category>("Building");
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "0px 0px -200px 0px" });

  // Get images from Sanity or use fallback
  const sanityImages = property.buildUpdatesSection?.images || [];
  const allImages: BuildUpdateImage[] =
    sanityImages.length > 0
      ? sanityImages
          .filter((img) => img.image && img.category)
          .map((img, index) => ({
            id: `sanity-${index}`,
            category: (img.category as Category) || "Building",
            image: img.image || "",
            alt: img.alt || "Build update image",
          }))
      : [
          // Fallback images
          {
            id: "1",
            category: "Building" as Category,
            image: "/properties/banner-bg.jpg",
            alt: "Building exterior view",
          },
          {
            id: "2",
            category: "Building" as Category,
            image: "/homepage/featuredproperties/house1.webp",
            alt: "Building construction progress",
          },
          {
            id: "3",
            category: "Building" as Category,
            image: "/homepage/featuredproperties/bedroom.webp",
            alt: "Building facade",
          },
          {
            id: "4",
            category: "Interior" as Category,
            image: "/homepage/featuredproperties/kitchen.webp",
            alt: "Interior dining area",
          },
          {
            id: "5",
            category: "Interior" as Category,
            image: "/homepage/featuredproperties/livingroom.webp",
            alt: "Interior living space",
          },
          {
            id: "6",
            category: "Interior" as Category,
            image: "/homepage/featuredproperties/bathroom.webp",
            alt: "Interior bathroom",
          },
          {
            id: "7",
            category: "Environment" as Category,
            image: "/homepage/neighborhood/1.webp",
            alt: "Environment landscaping",
          },
        ];

  const filteredImages = allImages.filter(
    (img) => img.category === activeCategory
  );

  const content = property.buildUpdatesSection?.content;

  const categories: Category[] = ["Building", "Interior", "Environment"];

  return (
    <section
      ref={ref}
      className="relative py-16 md:py-20 px-4 sm:px-6 lg:px-8 bg-white"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Title */}
        <motion.h2
          className="text-4xl md:text-5xl lg:text-6xl font-bold text-zinc-700 mb-12 md:mb-16 text-center urw-bold"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          Build Updates
        </motion.h2>

        {/* Text Content */}
        {content && Array.isArray(content) && content.length > 0 && (
          <motion.div
            className="max-w-4xl mx-auto mb-12 md:mb-16"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
          >
            <div className="space-y-4">{renderPortableText(content)}</div>
          </motion.div>
        )}

        {/* Category Filters */}
        <motion.div
          className="flex flex-wrap justify-center gap-4 md:gap-6 mb-12 md:mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
        >
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 md:px-8 py-3 md:py-4 rounded-full font-semibold text-base md:text-lg transition-all duration-300 urw-bold ${
                activeCategory === category
                  ? "bg-[#ffcb05] text-black shadow-lg"
                  : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200"
              }`}
            >
              {category}
            </button>
          ))}
        </motion.div>

        {/* Image Gallery */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6"
          >
            {filteredImages.map((image, index) => (
              <motion.div
                key={image.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                  ease: "easeOut",
                }}
                className="relative aspect-square md:aspect-[4/3] overflow-hidden rounded-lg group cursor-pointer"
              >
                <Image
                  src={image.image}
                  alt={image.alt}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300"></div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Empty State */}
        {filteredImages.length === 0 && (
          <motion.div
            className="text-center py-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <p className="text-zinc-500 text-lg sentient-light">
              No images available for this category.
            </p>
          </motion.div>
        )}
      </div>
    </section>
  );
}
