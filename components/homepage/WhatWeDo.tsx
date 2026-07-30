"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";
import {
  getWhatWeDoSection,
  WhatWeDoSectionData,
} from "@/lib/what-we-do-section";
import { getSanityImageUrl } from "@/lib/sanity-image";
import RichTextRenderer from "@/components/RichTextRenderer";

const DESCRIPTION_CHAR_LIMIT = 180;

interface WhatWeDoProps {
  initialData?: WhatWeDoSectionData | null;
}

export default function WhatWeDo({ initialData }: WhatWeDoProps = {}) {
  const [whatWeDoSection, setWhatWeDoSection] =
    useState<WhatWeDoSectionData | null>(initialData ?? null);
  const [expandedIndices, setExpandedIndices] = useState<Set<number>>(
    new Set()
  );

  useEffect(() => {
    if (initialData !== undefined) return;
    getWhatWeDoSection().then(setWhatWeDoSection).catch(console.error);
  }, [initialData]);

  const toggleExpand = (index: number) => {
    setExpandedIndices((prev) => {
      const next = new Set(prev);
      if (next.has(index)) {
        next.delete(index);
      } else {
        next.add(index);
      }
      return next;
    });
  };

  // Default services data (with fallback URLs when Sanity has none)
  const defaultServices = [
    {
      title: "House developments",
      description:
        "We develop ready-made houses across Perth that are suitable for first-home buyers and investors. These homes are fully planned, built and sold as complete properties.",
      url: "/perth-homes-developers",
    },
    {
      title: "Townhouse developments",
      description:
        "Our townhouse developments are designed for practical living and long term value. Buyers can purchase completed or near-completion townhouses without managing the build themselves.",
      url: "/perth-townhouse-developers",
    },
    {
      title: "Turn key properties",
      description:
        "Our turn key properties are sold ready to move into. Landscaping, fixtures and finishes are already completed, so there are no hidden costs after purchase.",
      url: "/perth-turnkey-homes-developers",
    },
    {
      title: "Investment properties",
      description:
        "We develop investment-ready properties designed for rental demand, low maintenance and long-term performance.",
      url: "/perth-investment-property-developers",
    },
  ];

  const defaultUrls = [
    "/perth-homes-developers",
    "/perth-townhouse-developers",
    "/perth-turnkey-homes-developers",
    "/perth-investment-property-developers",
  ];
  const rawServices = whatWeDoSection?.services || defaultServices;
  const services = rawServices.map((s, i) => ({
    ...s,
    url: s.url || defaultUrls[i],
  }));
  const sectionTitle = whatWeDoSection?.sectionTitle || "What We Do";
  const heading =
    whatWeDoSection?.heading || "Our property development services";
  const image = whatWeDoSection?.image;

  return (
    <section className="relative min-h-screen bg-white py-16 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Vertical divider line between left (55%) and right (45%) - hidden on mobile */}
      <div
        className="hidden lg:block absolute left-[55%] top-16 bottom-16 w-px bg-zinc-300 -translate-x-1/2 z-0"
        aria-hidden
      />

      <div className="max-w-full mx-auto relative z-10">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-0">
          {/* Left Side - Title, heading, image (wider: ~55%) */}
          <div className="lg:w-[55%] flex items-center justify-center lg:pr-12">
            <div className="max-w-xl w-full">
              {/* Section Title + yellow underline */}
              <div className="mb-6">
                <h3 className="text-[12px] tracking-[0.2em] uppercase font-medium text-zinc-900 urw-bold">
                  {sectionTitle}
                  <span className="block h-1 w-20 bg-[#ffcb05] mt-2" />
                </h3>
              </div>

              {/* Main Heading */}
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-8 text-zinc-700 urw-bold leading-tight">
                {heading}
              </h2>

              {/* Image below title/heading */}
              <div className="relative h-80 md:h-[500px] lg:h-[600px] rounded-lg overflow-hidden shadow-lg">
                <Image
                  src={
                    image
                      ? getSanityImageUrl(image) ||
                        "/homepage/welcome/house1.webp"
                      : "/homepage/welcome/house1.webp"
                  }
                  alt={heading}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 55vw"
                />
              </div>
            </div>
          </div>

          {/* Right Side - Services list (content, ~45%) */}
          <div className="lg:w-[45%] flex flex-col justify-center lg:pl-12">
            <div className="space-y-10 lg:space-y-12">
              {services.map((service, index) => {
                const desc = service.description;
                const hasUrl = !!service.url;
                
                // For strings, we can check length. For portable text arrays, we just assume it might be long
                // and rely on line-clamp if it's truncated.
                const isString = typeof desc === 'string';
                const isLong = isString ? (desc as string).length > DESCRIPTION_CHAR_LIMIT : true; 
                const isExpanded = expandedIndices.has(index);
                const shouldTruncate = hasUrl ? true : (!isExpanded && isLong);

                return (
                  <div
                    key={index}
                    id={`what-we-do-service-${index}`}
                    className="space-y-3 scroll-mt-24"
                  >
                    <h3 className="text-2xl md:text-3xl font-bold text-[#ffcb05] urw-bold">
                      {service.title}
                    </h3>
                    <div className={shouldTruncate ? "line-clamp-3 overflow-hidden" : ""}>
                      <RichTextRenderer 
                        content={desc} 
                        paragraphClassName="text-lg md:text-[20px] leading-relaxed text-zinc-700 sentient-light"
                      />
                    </div>
                    {hasUrl && (
                      <Link
                        href={service.url!}
                        className="inline-flex items-center text-[#ffcb05] hover:text-[#e6b800] font-medium text-base sentient-light underline decoration-[#ffcb05]/50 hover:decoration-[#e6b800] transition-colors"
                      >
                        Read more
                      </Link>
                    )}
                    {!hasUrl && isLong && (
                      <button
                        type="button"
                        onClick={() => toggleExpand(index)}
                        className="text-[#ffcb05] hover:text-[#e6b800] font-medium text-base sentient-light underline decoration-[#ffcb05]/50 hover:decoration-[#e6b800] transition-colors"
                      >
                        {isExpanded ? "Read less" : "Read more"}
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
