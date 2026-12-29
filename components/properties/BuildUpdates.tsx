"use client";
import { hasValidImageUrl } from "@/lib/sanity-image";
import { getRichField } from "@/lib/rich-text";
import RichContent from "@/components/RichContent";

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
    content?: any[];
  contentRich?: import("sanity").PortableTextBlock[]; // Portable text blocks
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

import RichTextRenderer from "@/components/RichTextRenderer";

export default function BuildUpdates({ property }: BuildUpdatesProps) {
  const [activeCategory, setActiveCategory] = useState<Category>("Building");
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "0px 0px -200px 0px" });

  const content = property.buildUpdatesSection?.content;
  const richContent = getRichField(property.buildUpdatesSection, "content");
  const allImages: BuildUpdateImage[] = (property.buildUpdatesSection?.images ?? []).flatMap((image, index) =>
    image.image && hasValidImageUrl(image.image) ? [{
      id: String(index),
      category: (image.category || "Building") as Category,
      image: image.image,
      alt: image.alt || "Build update image",
    }] : []
  );
  const categories = (["Building", "Interior", "Environment"] as const).filter((category) =>
    allImages.some((image) => image.category === category));
  const category = categories.includes(activeCategory) ? activeCategory : categories[0];
  const filteredImages = allImages.filter((image) => image.category === category);
  if (!categories.length && !content?.length && !richContent?.length) return null;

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
        {<RichContent value={richContent} fallback={content && Array.isArray(content) && content.length > 0 && (
          <motion.div
            className="max-w-4xl mx-auto mb-12 md:mb-16"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
          >
            <div className="space-y-4"><RichTextRenderer content={content} paragraphClassName="text-zinc-700 leading-relaxed text-lg md:text-[22px] sentient-light" /></div>
          </motion.div>
        )} />}

        {/* Category Filters */}
        <motion.div
          className="flex flex-wrap justify-center gap-4 md:gap-6 mb-12 md:mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
        >
          {categories.map((option) => (
            <button
              key={option}
              type="button"
              aria-pressed={category === option}
              onClick={() => setActiveCategory(option)}
              className={`px-6 md:px-8 py-3 md:py-4 rounded-full font-semibold text-base md:text-lg transition-all duration-300 urw-bold ${
                category === option
                  ? "bg-[#ffcb05] text-black shadow-lg"
                  : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200"
              }`}
            >
              {option}
            </button>
          ))}
        </motion.div>

        {/* Image Gallery */}
        <AnimatePresence mode="wait">
          <motion.div
            key={category}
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
                  className="object-cover transition-transform duration-500 group-hover:scale-110" sizes="(max-width: 910px) 100vw, (max-width: 1280px) 33vw, 420px"
                />
                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300"></div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

      </div>
    </section>
  );
}
