"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";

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
  about?: string | any[];
  images?: string[];
}

interface AboutPropertyProps {
  property: Property;
}

import RichTextRenderer from "@/components/RichTextRenderer";

export default function AboutProperty({ property }: AboutPropertyProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "0px 0px -200px 0px" });
  const [isExpanded, setIsExpanded] = useState(false);

  if (!property.about) {
    return null;
  }

  // Check if about is blocks array or string
  const isBlocks = Array.isArray(property.about);
  const hasMultipleBlocks = isBlocks && property.about.length > 1;
  const aboutText = isBlocks ? undefined : (property.about as string);

  return (
    <section ref={ref} className="relative h-auto bg-white py-0 px-8">
      <div className="max-w-full">
        <motion.div
          className="max-w-7xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
        >
          <div className="bg-white pb-8">
            {isBlocks ? (
              <>
                <div className="space-y-4">
                  {
                    isExpanded
                      ? <RichTextRenderer content={property.about as any[]} paragraphClassName="text-zinc-700 leading-relaxed text-lg md:text-[22px] sentient-light mb-4 last:mb-0" />
                      : <RichTextRenderer content={[(property.about as any[])[0]]} paragraphClassName="text-zinc-700 leading-relaxed text-lg md:text-[22px] sentient-light mb-4 last:mb-0" /> // Only show first block
                  }
                </div>
                {hasMultipleBlocks && (
                  <button
                    onClick={() => setIsExpanded(!isExpanded)}
                    className="mt-4 text-zinc-900 py-2 rounded-lg text-sm urw-bold hover:underline duration-200"
                  >
                    {isExpanded ? "Read Less" : "Read More"}
                  </button>
                )}
              </>
            ) : (
              <>
                <p className="text-zinc-700 leading-relaxed text-lg md:text-[22px] sentient-light">
                  {aboutText}
                </p>
              </>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
