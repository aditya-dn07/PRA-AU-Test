"use client";
import { getRichField } from "@/lib/rich-text";
import RichContent from "@/components/RichContent";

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
    subtitle?: string;
  subtitleRich?: import("sanity").PortableTextBlock[];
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
  const subtitle = initialData?.subtitle;
  const features = initialData?.features ?? [];

  return (
    <section className="bg-white pt-8 pb-12 md:pb-20">
      {/* Top Border Line */}
      <div className="w-full h-px bg-zinc-200 mb-8" />

      <div className="max-w-[1440px] mx-auto px-6 lg:px-16">
        {/* Header Section: Label (Left) + Big Title (Right) */}
        <div className="flex flex-col lg:flex-row justify-between items-start gap-6 mb-12 md:mb-16">
          {/* Left: Label Block */}
          <div className="pt-2">
            <div className="inline-block">
              <h2 className="text-xs md:text-[10px] uppercase tracking-[0.3em] text-zinc-900 font-bold mb-2">
                {sectionTitle}
              </h2>
              <div className="h-[2px] bg-[#ffcb05] w-full" />
            </div>
          </div>

          {/* Right: Big Heading + optional Subtitle */}
          <div className="lg:max-w-3xl xl:max-w-4xl">
            <h3 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-normal text-black leading-[1.1] tracking-tight urw-bold lg:text-left">
              {heading}
            </h3>
            {<RichContent value={getRichField(initialData, "subtitle")} fallback={subtitle && (
              <p className="mt-6 text-lg md:text-xl text-zinc-600 sentient-light leading-relaxed lg:text-left">
                {subtitle}
              </p>
            )} />}
          </div>
        </div>

        {/* Features Grid with Vertical Dividers */}
        <div className="grid grid-cols-1 md:grid-cols-3 relative gap-0">
          {features.map((feature, index) => (
            <div
              key={index}
              className={`
                flex flex-col items-center text-center md:items-start md:text-left py-8 md:py-10
                md:px-6 lg:px-8
                ${index !== 0 ? "md:border-l border-zinc-200" : ""}
                ${index !== features.length - 1 ? "border-b md:border-b-0 border-zinc-100" : ""}
              `}
            >
              {/* Image - Equal aspect ratio for all */}
              {feature.icon && (
                <div className="relative w-full aspect-[4/3] min-h-[220px] md:min-h-[260px] mb-8 overflow-hidden rounded-lg">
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
              <h4 className="text-2xl md:text-3xl lg:text-4xl font-normal text-black mb-6 urw-bold">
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
