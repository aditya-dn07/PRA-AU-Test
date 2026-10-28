"use client";
import { getRichField } from "@/lib/rich-text";
import RichContent from "@/components/RichContent";

import Image from "next/image";
import type { InvestorsDevelopmentApproachSection } from "@/lib/investors-page";
import { getSanityImageUrl } from "@/lib/sanity-image";

const DEFAULT_ITEMS = [
  "Data-led site selection in growth-focused locations",
  "Conservative feasibility and cost planning",
  "Practical, market-driven design",
  "Strong focus on build quality and compliance",
  "Disciplined project timelines",
];

const DEFAULT_SECTION: InvestorsDevelopmentApproachSection = {
  heading: "Our Development Approach",
  introParagraph:
    "We believe successful property investment is built on strong fundamentals—not speculation.",
  approachIncludesLabel: "Our approach includes:",
  items: DEFAULT_ITEMS,
  closingParagraph:
    "This ensures each project is positioned for performance and durability.",
};

interface DevelopmentApproachSectionProps {
  data: InvestorsDevelopmentApproachSection | null | undefined;
}

export default function DevelopmentApproachSection({
  data,
}: DevelopmentApproachSectionProps) {
  const section = data ?? DEFAULT_SECTION;
  const items = section.items?.length ? section.items : DEFAULT_ITEMS;
  const imageUrl = section.image
    ? getSanityImageUrl(section.image)
    : null;

  return (
    <section className="bg-white">
      <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] min-h-[480px]">
        {/* Left column – text (wider) */}
        <div className="flex flex-col justify-center px-6 sm:px-8 md:px-12 lg:px-16 py-16 lg:py-24">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-zinc-800 urw-bold leading-tight mb-6">
            {section.heading}
          </h2>
          {<RichContent value={getRichField(section, "introParagraph")} fallback={section.introParagraph && (
            <p className="text-zinc-600 sentient-light text-base md:text-lg leading-relaxed mb-8">
              {section.introParagraph}
            </p>
          )} />}
          {section.approachIncludesLabel && (
            <p className="text-zinc-700 urw-bold text-base mb-4">
              {section.approachIncludesLabel}
            </p>
          )}
          <ul className="list-disc list-inside space-y-2 text-zinc-600 sentient-light text-base md:text-lg mb-8">
            {items.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
          {<RichContent value={getRichField(section, "closingParagraph")} fallback={section.closingParagraph && (
            <p className="text-zinc-600 sentient-light text-base md:text-lg leading-relaxed">
              {section.closingParagraph}
            </p>
          )} />}
        </div>

        {/* Right column – image */}
        <div className="relative min-h-[320px] lg:min-h-full bg-zinc-200">
          {imageUrl ? (
            <Image
              src={imageUrl}
              alt={section.heading || "Our Development Approach"}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 45vw"
              priority={false}
            />
          ) : (
            <div className="absolute inset-0 bg-zinc-300 flex items-center justify-center">
              <span className="text-zinc-500 sentient-light text-sm">
                Add an image in Sanity → Development Approach Section
              </span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
