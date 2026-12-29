"use client";
import RichContent from "@/components/RichContent";

import { useState, useEffect, type ReactNode } from "react";
import Link from "next/link";
import {
  getPropertiesSection,
  PropertiesSectionData,
} from "@/lib/properties-section";
import { getPropertiesForSale, HomeProperty } from "@/lib/properties";
import PropertyCarousel from "@/components/properties/PropertyCarousel";

interface PropertiesProps {
  smallHeading?: string;
  mainHeading?: string;
  bodyText?: string;
  bodyTextRich?: import("sanity").PortableTextBlock[];
  initialSectionData?: PropertiesSectionData | null;
  initialProperties?: HomeProperty[];
  emptyMessage?: string;
  children?: ReactNode;
}

export default function Properties({
  smallHeading,
  mainHeading,
  bodyText, bodyTextRich,
  initialSectionData,
  initialProperties,
  emptyMessage = "Contact us to find out about upcoming Australian properties.",
  children,
}: PropertiesProps = {} as PropertiesProps) {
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

  if (propertiesSection?.showProperties === false && !mainHeading) return null;

  return (
    <section
      id="properties-section"
      className="relative scroll-mt-24 bg-white px-4 py-12 min-[360px]:px-8"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="mb-12">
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

        {properties.length > 0 ? <PropertyCarousel properties={properties} /> : (
          <p className="text-center">{emptyMessage}</p>
        )}
        {children}
        {!mainHeading && (
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <Link href="/properties" className="underline underline-offset-4 urw-bold">View All Properties</Link>
            <Link href="/properties#buying-guide" className="underline underline-offset-4 urw-bold">Buying Guide</Link>
          </div>
        )}
      </div>
    </section>
  );
}
