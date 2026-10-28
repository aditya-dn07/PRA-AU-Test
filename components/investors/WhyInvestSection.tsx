"use client";
import { getRichField } from "@/lib/rich-text";
import RichContent from "@/components/RichContent";

import Image from "next/image";
import type {
  InvestorsWhyInvestSection,
  InvestorsWhyInvestBenefit,
} from "@/lib/investors-page";
import { getSanityImageUrl } from "@/lib/sanity-image";
import RichTextRenderer from "@/components/RichTextRenderer";

const DEFAULT_BENEFITS: InvestorsWhyInvestBenefit[] = [
  {
    title: "Lower Maintenance Costs",
    description:
      "New builds reduce unexpected repair expenses and ongoing maintenance, particularly in the early years.",
  },
  {
    title: "Modern Design & Compliance",
    description:
      "Our homes are designed to meet current building codes, energy efficiency standards, and modern lifestyle expectations.",
  },
  {
    title: "Strong Rental Appeal",
    description:
      "Contemporary layouts, quality finishes, and well-connected locations attract long-term tenants.",
  },
  {
    title: "Long-Term Capital Growth Potential",
    description:
      "Strategic site selection in high-demand areas supports stable growth over time.",
  },
];

const DEFAULT_SECTION: InvestorsWhyInvestSection = {
  tagline: "WHERE MODERN LIVING MEETS PREMIUM BUILD",
  heading: "Why Invest in New Developments?",
  introParagraph:
    "New residential developments offer distinct advantages for both first-time and experienced property investors.",
  benefits: DEFAULT_BENEFITS,
  closingParagraph:
    "This approach helps investors build resilient property portfolios without unnecessary complexity.",
};

interface WhyInvestSectionProps {
  data: InvestorsWhyInvestSection | null | undefined;
}

export default function WhyInvestSection({ data }: WhyInvestSectionProps) {
  const section = data ?? DEFAULT_SECTION;
  const benefits =
    section.benefits?.length ? section.benefits : DEFAULT_BENEFITS;
  const showPanel =
    section.showImagePanel &&
    (section.panelHeading || section.panelText || section.panelImage);

  return (
    <section className="bg-white py-16 md:py-24 px-4 sm:px-6 md:px-8">
      <div className="max-w-5xl mx-auto">
        {/* Tagline – centered, uppercase, yellow underline */}
        {section.tagline && (
          <div className="text-center mb-4">
            <span className="text-xs md:text-sm uppercase tracking-[0.2em] urw-bold text-zinc-700">
              {section.tagline}
            </span>
            <div className="h-[3px] w-24 md:w-32 bg-[#ffcb05] mt-1.5 mx-auto" />
          </div>
        )}

        {/* Main heading */}
        <h2 className="text-2xl md:text-4xl lg:text-5xl font-bold text-zinc-800 urw-bold text-center mb-6 max-w-3xl mx-auto">
          {section.heading}
        </h2>

        {/* Intro paragraph */}
        {<RichContent value={getRichField(section, "introParagraph")} fallback={section.introParagraph && (
          <p className="text-zinc-600 sentient-light text-base md:text-lg text-center max-w-3xl mx-auto mb-12">
            {section.introParagraph}
          </p>
        )} />}

        {/* Benefits grid – 2x2 on md+, stacked on mobile */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {benefits.map((benefit, i) => (
            <div
              key={i}
              className="bg-zinc-50 rounded-lg p-6 md:p-8 border border-zinc-100"
            >
              <h3 className="text-lg md:text-xl font-semibold text-zinc-800 urw-bold mb-3">
                {benefit.title}
              </h3>
              <RichTextRenderer
                content={benefit.description}
                paragraphClassName="text-zinc-600 sentient-light text-base leading-relaxed"
              />
            </div>
          ))}
        </div>

        {/* Closing paragraph */}
        {<RichContent value={getRichField(section, "closingParagraph")} fallback={section.closingParagraph && (
          <p className="text-zinc-600 sentient-light text-base md:text-lg text-center max-w-3xl mx-auto mb-12">
            {section.closingParagraph}
          </p>
        )} />}

        {/* Optional: image (left) + dark panel (right) */}
        {showPanel && (
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1fr] gap-0 overflow-hidden rounded-lg shadow-lg mt-12">
            {section.panelImage && (
              <div className="relative aspect-[4/3] lg:aspect-auto lg:min-h-[320px] bg-zinc-200">
                <Image
                  src={getSanityImageUrl(section.panelImage) ?? ""}
                  alt={section.panelHeading ?? ""}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            )}
            <div className="bg-[#2a2a2a] text-white p-8 md:p-10 flex flex-col justify-center">
              {section.panelHeading && (
                <h3 className="text-xl md:text-2xl font-bold urw-bold mb-4">
                  {section.panelHeading}
                </h3>
              )}
              {<RichContent value={getRichField(section, "panelText")} fallback={section.panelText && (
                <p className="sentient-light text-white/90 leading-relaxed whitespace-pre-line">
                  {section.panelText}
                </p>
              )} />}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
