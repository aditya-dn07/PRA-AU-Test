"use client";
import { getRichField } from "@/lib/rich-text";
import RichContent from "@/components/RichContent";

import Image from "next/image";
import Link from "next/link";

export interface TypesOfTownhousesItem {
  title?: string;
  description?: string;
}

interface TypesOfTownhousesSectionProps {
  smallHeading: string;
  heading: string;
  bodyText?: string;
  bodyTextRich?: import("sanity").PortableTextBlock[];
  imageSrc?: string;
  imageAlt?: string;
  items?: TypesOfTownhousesItem[];
  ctaLabel?: string;
  ctaUrl?: string;
}

export default function TypesOfTownhousesSection({
  smallHeading,
  heading,
  bodyText, bodyTextRich,
  imageSrc,
  imageAlt = "Townhouse development",
  items = [],
  ctaLabel = "Contact Us",
  ctaUrl = "/contact-us",
}: TypesOfTownhousesSectionProps) {
  return (
    <section className="bg-white py-12 md:py-16 px-6 lg:px-16 border-b border-zinc-200">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-stretch">
          {/* Left: Image */}
          <div className="relative order-2 lg:order-1 min-h-[280px] lg:min-h-[420px]">
            {imageSrc ? (
              <Image
                src={imageSrc}
                alt={imageAlt}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority={false}
              />
            ) : (
              <div className="absolute inset-0 bg-zinc-200" aria-hidden />
            )}
          </div>

          {/* Right: Content */}
          <div className="order-1 lg:order-2 flex flex-col justify-center">
            <div className="inline-block w-fit mb-6">
              <h2 className="text-xs md:text-[10px] uppercase tracking-[0.3em] text-zinc-900 font-bold">
                {smallHeading}
              </h2>
              <div className="h-[2px] bg-[#ffcb05] mt-1 w-full" />
            </div>

            <h3 className="text-5xl md:text-5xl lg:text-6xl font-medium text-black leading-[1.1] mb-6 tracking-tight urw-bold">
              {heading}
            </h3>

            {bodyText ? (
              <p className="text-lg text-zinc-500 leading-relaxed mb-8 max-w-xl sentient-light">
                {<RichContent value={bodyTextRich} fallback={bodyText} />}
              </p>
            ) : null}

            <div className="space-y-6 mb-10">
              {items.map((item, index) => (
                <div key={index}>
                  {item.title ? (
                    <h4 className="text-xl md:text-2xl font-medium text-black mb-2 urw-bold">
                      {item.title}
                    </h4>
                  ) : null}
                  {item.description ? (
                    <p className="text-base text-zinc-500 leading-relaxed sentient-light">
                      {item.description}
                    </p>
                  ) : null}
                </div>
              ))}
            </div>

            <Link
              href={ctaUrl ?? "/contact-us"}
              className="text-xs md:text-[11px] uppercase tracking-[0.2em] text-zinc-900 font-bold underline underline-offset-[6px] hover:text-zinc-600 transition-colors inline-flex items-center gap-3 w-fit"
            >
              {ctaLabel}
              <span className="text-lg" aria-hidden>
                →
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
