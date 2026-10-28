"use client";
import { getRichField } from "@/lib/rich-text";
import RichContent from "@/components/RichContent";

import type { InvestorsRiskManagementSection } from "@/lib/investors-page";

const DEFAULT_ITEMS = [
  "Clear project milestones and timelines",
  "Regular build updates and communication",
  "Thorough due diligence before construction",
  "Experienced consultants and contractors",
  "Transparent processes from contract to settlement",
];

const DEFAULT_SECTION: InvestorsRiskManagementSection = {
  heading: "Risk Management & Transparency",
  introParagraph:
    "Managing risk is a critical part of successful property development.",
  focusLabel: "At PRA Developments, we focus on:",
  items: DEFAULT_ITEMS,
  closingParagraph:
    "Our goal is to remove uncertainty and give investors confidence throughout the build.",
};

interface RiskManagementSectionProps {
  data: InvestorsRiskManagementSection | null | undefined;
}

export default function RiskManagementSection({
  data,
}: RiskManagementSectionProps) {
  const section = data ?? DEFAULT_SECTION;
  const items = section.items?.length ? section.items : DEFAULT_ITEMS;

  return (
    <section className="py-16 md:py-24 px-4 sm:px-6 md:px-8 bg-[#f9fbfd]">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-zinc-800 urw-bold mb-6">
          {section.heading}
        </h2>
        {<RichContent value={getRichField(section, "introParagraph")} fallback={section.introParagraph && (
          <p className="text-zinc-600 sentient-light text-base md:text-lg leading-relaxed mb-8">
            {section.introParagraph}
          </p>
        )} />}
        {section.focusLabel && (
          <p className="text-zinc-700 urw-bold text-base mb-4">
            {section.focusLabel}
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
    </section>
  );
}
