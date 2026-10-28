"use client";
import { getRichField } from "@/lib/rich-text";
import RichContent from "@/components/RichContent";

import Image from "next/image";
import Link from "next/link";
import type { InvestorsBuildValueSection } from "@/lib/investors-page";
import { getSanityImageUrl } from "@/lib/sanity-image";

const DEFAULT_SECTION: InvestorsBuildValueSection = {
  heading: "Let's Build Value Together",
  introParagraph:
    "If you're looking to invest with a development partner who prioritises transparency, quality, and long-term performance, PRA Developments is ready to work with you.",
  cta1Text: "Contact Us",
  cta1Link: "/contact-us",
  cta2Text: "Contact Us",
  cta2Link: "/contact-us",
};

/** Fallback bg image when no Sanity image is set */
const BG_IMAGE = "/homepage/hero.webp";

interface BuildValueSectionProps {
  data: InvestorsBuildValueSection | null | undefined;
}

export default function BuildValueSection({ data }: BuildValueSectionProps) {
  const section = data ?? DEFAULT_SECTION;
  const heading = section.heading ?? DEFAULT_SECTION.heading;
  const intro = section.introParagraph ?? DEFAULT_SECTION.introParagraph;
  const cta1Text = section.cta1Text ?? DEFAULT_SECTION.cta1Text;
  const cta1Link = section.cta1Link ?? DEFAULT_SECTION.cta1Link;
  const cta2Text = section.cta2Text ?? DEFAULT_SECTION.cta2Text;
  const cta2Link = section.cta2Link ?? DEFAULT_SECTION.cta2Link;
  const imageUrl = section.image ? getSanityImageUrl(section.image) : null;
  const hasImage = Boolean(imageUrl);
  const bgImageUrl = imageUrl ?? BG_IMAGE;

  const contentBlock = (
    <div className="max-w-4xl mx-auto text-center">
      <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white urw-bold mb-6 drop-shadow-sm">
        {heading}
      </h2>
      {<RichContent value={getRichField(section, "introParagraph")} fallback={intro && (
        <p className="text-white/95 sentient-light text-base md:text-lg leading-relaxed mb-10 max-w-2xl mx-auto drop-shadow-sm">
          {intro}
        </p>
      )} />}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
        {cta1Text && (
          <Link
            href={cta1Link || "/contact-us"}
            className="inline-flex items-center gap-2 bg-[#ffcb05] text-black hover:bg-[#e6b800] font-semibold py-3.5 px-6 rounded-full transition-colors urw-bold text-[12px] tracking-[0.2em] uppercase"
          >
            <span>👉</span>
            {cta1Text}
          </Link>
        )}
        {cta2Text && (
          <Link
            href={cta2Link || "/contact-us"}
            className="inline-flex items-center gap-2 bg-white/95 text-zinc-800 hover:bg-white font-semibold py-3.5 px-6 rounded-full transition-colors urw-bold text-sm tracking-wide uppercase border border-white/30"
          >
            <span>👉</span>
            {cta2Text}
          </Link>
        )}
      </div>
    </div>
  );

  return (
    <section className="relative py-16 md:py-24 px-4 sm:px-6 md:px-8 overflow-hidden min-h-[420px] flex items-center">
      {/* Background image */}
      <div className="absolute inset-0">
        {hasImage ? (
          <Image
            src={imageUrl!}
            alt=""
            fill
            className="object-cover"
            sizes="100vw"
            priority={false}
          />
        ) : (
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${BG_IMAGE})` }}
          />
        )}
        <div className="absolute inset-0 bg-zinc-900/70" aria-hidden />
      </div>
      {/* Content */}
      <div className="relative z-10 w-full">{contentBlock}</div>
    </section>
  );
}
