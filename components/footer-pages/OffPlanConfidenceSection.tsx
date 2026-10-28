"use client";
import { getRichField } from "@/lib/rich-text";
import RichContent from "@/components/RichContent";

import Image from "next/image";
import Link from "next/link";

interface OffPlanConfidenceSectionProps {
  smallHeading?: string;
  heading?: string;
  bodyText?: string;
  bodyTextRich?: import("sanity").PortableTextBlock[];
  listTitle?: string;
  listItems?: string[];
  ctaLabel?: string;
  ctaUrl?: string;
  imageSrc?: string;
  imageAlt?: string;
}

const defaultSmallHeading = "OFF‑THE‑PLAN CONFIDENCE";
const defaultHeading =
  "Buying an Off-the-Plan Townhouse in Perth With Confidence";
const defaultBody =
  "We understand that buyers can be cautious about off‑the‑plan purchases. That's why we focus on transparency, documentation and trust.";
const defaultListTitle = "How We Reduce Risk:";
const defaultListItems = [
  "Fixed‑price contracts",
  "Clear construction timelines",
  "Australian‑standard warranties",
  "Proven delivery track record",
  "Full plans and approvals shared upfront",
];

const DEFAULT_IMAGE = "/homepage/featuredproperties/house1.webp";

export default function OffPlanConfidenceSection({
  smallHeading = defaultSmallHeading,
  heading = defaultHeading,
  bodyText = defaultBody, bodyTextRich,
  listTitle = defaultListTitle,
  listItems = defaultListItems,
  ctaLabel = "Contact Us",
  ctaUrl = "/contact-us",
  imageSrc = DEFAULT_IMAGE,
  imageAlt = "Modern townhouse development",
}: OffPlanConfidenceSectionProps) {
  return (
    <section className="bg-white">
      <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[480px]">
        {/* Left: Image */}
        <div className="relative h-64 lg:h-auto lg:min-h-[480px] order-2 lg:order-1">
          <Image
            src={imageSrc}
            alt={imageAlt || "Modern townhouse development"}
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
            priority
          />
        </div>

        {/* Right: Content */}
        <div className="flex flex-col justify-center px-6 lg:px-12 xl:px-16 py-12 lg:py-16 order-1 lg:order-2">
          <div className="max-w-xl">
            <div className="inline-block mb-4">
              <h2 className="text-xs md:text-[10px] uppercase tracking-[0.3em] text-zinc-900 font-bold">
                {smallHeading}
              </h2>
              <div className="h-[2px] bg-[#ffcb05] mt-1.5 w-full" />
            </div>

            <h3 className="text-3xl md:text-4xl font-normal text-black leading-tight tracking-tight mb-6 urw-bold">
              {heading}
            </h3>

            {<RichContent value={bodyTextRich} fallback={bodyText && (
              <p className="text-zinc-600 text-base leading-relaxed mb-8">
                {bodyText}
              </p>
            )} />}

            {listTitle && listItems && listItems.length > 0 && (
              <div className="mb-8">
                <p className="text-zinc-800 font-semibold mb-3">{listTitle}</p>
                <ul className="list-none space-y-2">
                  {listItems.map((item, i) => (
                    <li
                      key={i}
                      className="text-zinc-600 text-base leading-relaxed flex items-start gap-2"
                    >
                      <span className="text-zinc-500 mt-1.5 shrink-0">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {ctaLabel && (
              <Link
                href={ctaUrl ?? "/contact-us"}
                className="inline-flex items-center gap-1 text-sm font-semibold uppercase tracking-wider text-zinc-900 hover:text-zinc-600 underline underline-offset-4 transition-colors"
              >
                {ctaLabel}
                <span aria-hidden>→</span>
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
