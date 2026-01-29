"use client";

import Image from "next/image";
import { useState, useEffect } from "react";
import {
  getBuildingPhilosophySection,
  BuildingPhilosophySectionData,
} from "@/lib/building-philosophy-section";

interface BuildingFeaturesProps {
  initialData?: {
    sectionTitle?: string;
    heading?: string;
    features?: Array<{
      icon?: string;
      title: string;
      description?: string;
    }>;
  } | null;
}

export default function BuildingFeatures({
  initialData,
}: BuildingFeaturesProps = {}) {
  const sectionTitle = initialData?.sectionTitle ?? "BUILDING FEATURES";
  const heading =
    initialData?.heading ??
    "A thoughtfully designed world of functional spaces and breathtaking details";
  const features = initialData?.features ?? [];

  return (
    <section className="bg-white pt-10 pb-20 md:pb-32">
      {/* Top Border Line */}
      <div className="w-full h-px bg-zinc-200 mb-10" />

      <div className="max-w-[1440px] mx-auto px-6 lg:px-16">
        {/* Header Section: Label (Left) + Big Title (Right) */}
        <div className="flex flex-col lg:flex-row justify-between items-start gap-8 mb-20 md:mb-32">
          {/* Left: Label Block */}
          <div className="pt-2">
            <div className="inline-block">
              <h2 className="text-[11px] uppercase tracking-[0.25em] text-zinc-900 font-bold mb-2">
                {sectionTitle}
              </h2>
              <div className="h-[2px] bg-[#B4C3C7] w-full" />
            </div>
          </div>

          {/* Right: Big Heading - Aligned to the right of the screen */}
          <div className="lg:max-w-3xl xl:max-w-4xl">
            <h3 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-normal text-[#8C766C] leading-[1.1] tracking-tight urw-bold lg:text-left">
              {heading}
            </h3>
          </div>
        </div>

        {/* Features Grid with Vertical Dividers */}
        <div className="grid grid-cols-1 md:grid-cols-3 relative">
          {features.map((feature, index) => (
            <div
              key={index}
              className={`
                flex flex-col py-8 md:py-0
                ${index === 0 ? "md:pr-8 lg:pr-12" : index === 1 ? "md:px-8 lg:px-12" : "md:pl-8 lg:l-12"}
                ${index !== 0 ? "md:border-l border-zinc-200" : ""}
                ${index !== features.length - 1 ? "border-b md:border-b-0 border-zinc-100" : ""}
              `}
            >
              {/* Image - Landscape aspect ratio */}
              {feature.icon && (
                <div className="relative w-full aspect-[1.5/1] mb-10 overflow-hidden">
                  <Image
                    src={feature.icon}
                    alt={feature.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
              )}

              {/* Title */}
              <h4 className="text-2xl md:text-3xl lg:text-4xl font-normal text-[#8C766C] mb-6 urw-bold">
                {feature.title}
              </h4>

              {/* Description */}
              {feature.description && (
                <p className="text-base lg:text-lg text-zinc-500 sentient-light leading-relaxed">
                  {feature.description}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
