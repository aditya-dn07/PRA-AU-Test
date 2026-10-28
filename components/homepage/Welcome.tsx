"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";
import {
  getWelcomeSection,
  WelcomeSectionData,
  BlockContent,
} from "@/lib/welcome-section";
import { getSanityImageUrl } from "@/lib/sanity-image";
import { PortableText } from "@portabletext/react";

const portableTextComponents = {
  block: {
    normal: ({ children }: any) => (
      <p className="text-lg md:text-[22px] leading-relaxed sentient-light">
        {children}
      </p>
    ),
  },
  marks: {
    strong: ({ children }: any) => <span className="font-bold">{children}</span>,
    em: ({ children }: any) => <span className="italic">{children}</span>,
    link: ({ children, value }: any) => {
      const rel = !value?.href?.startsWith('/') ? 'noreferrer noopener' : undefined;
      const target = !value?.href?.startsWith('/') ? '_blank' : undefined;
      return (
        <a href={value?.href} rel={rel} target={target} className="underline text-[#ffcb05] hover:text-[#e6b800] transition-colors">
          {children}
        </a>
      );
    },
  },
};

interface WelcomeProps {
  initialData?: WelcomeSectionData | null;
}

export default function Welcome({ initialData }: WelcomeProps = {}) {
  const [welcomeSection, setWelcomeSection] =
    useState<WelcomeSectionData | null>(initialData ?? null);

  useEffect(() => {
    if (initialData !== undefined) return;
    getWelcomeSection().then(setWelcomeSection).catch(console.error);
  }, [initialData]);

  // Prefer server-passed data for first paint to avoid flash of fallback content/images
  const display = initialData ?? welcomeSection;

  return (
    <>
      <section className="relative min-h-screen flex flex-col md:flex-row py-16 overflow-hidden">
        {/* Left Half - Text Content */}
        <div className="flex-1 flex items-center justify-center bg-white px-8 order-1 md:order-1">
          <div className="max-w-xl">
            {/* Small Title */}
            <div className="mb-6">
              <p className="text-[12px] tracking-[0.2em] uppercase font-medium text-zinc-900 urw-bold">
                {display?.smallTitle || "Welcome to PRA Developments"}
                <span className="block h-1 w-20 bg-[#ffcb05] mt-2"></span>
              </p>
            </div>

            {/* Main Heading */}
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-8 text-zinc-700 urw-bold leading-tight">
              {display?.heading ||
                "Find a Home that Elevates Your Lifestyle"}
            </h2>

            {/* Paragraphs */}
            <div className="space-y-6 text-zinc-700">
              {display?.paragraphs &&
              display.paragraphs.length > 0 ? (
                // Check if paragraphs are block content (new format) or strings (old format)
                typeof display.paragraphs[0] === "object" &&
                "_type" in display.paragraphs[0] ? (
                  // Render block content with rich text support
                  <div className="space-y-6">
                    <PortableText 
                      value={display.paragraphs as any} 
                      components={portableTextComponents} 
                    />
                  </div>
                ) : (
                  // Render plain text (backward compatibility)
                  (display.paragraphs as string[]).map(
                    (paragraph: string, index: number) => (
                      <p
                        key={index}
                        className="text-lg md:text-[22px] leading-relaxed sentient-light"
                      >
                        {paragraph}
                      </p>
                    )
                  )
                )
              ) : (
                <>
                  <p className="text-lg md:text-[22px] leading-relaxed sentient-light">
                    At PRA Developments, we&apos;re more than just
                    builders—we&apos;re dream-makers. As a{" "}
                    <span className="sentient-medium-italic">
                      Property Developer in Perth
                    </span>
                    , we turn your vision into reality, crafting homes that are
                    more than just structures—they&apos;re the heart of your
                    story. From concept to completion, we create spaces where
                    memories are made and futures take shape.
                  </p>
                  <p className="text-lg md:text-[22px] leading-relaxed sentient-light">
                    With the expertise of our{" "}
                    <span className="sentient-medium-italic">
                      Property Developers Perth
                    </span>
                    , you&apos;re not just buying a house; you&apos;re investing
                    in a lifestyle. Experience the perfect blend of city
                    convenience and natural beauty, local markets, friendly
                    neighbourhoods, and tranquil parks. Choose PRA Developments
                    for a home that promises happiness, stability, endless
                    possibilities,{" "}
                    <span className="sentient-medium">
                      high-quality finishes, and low-maintenance living.
                    </span>{" "}
                    Welcome to your dream home!
                  </p>
                </>
              )}
            </div>

            {/* Explore More Button */}
            <Link href={display?.ctaLink || "/properties"}>
              <div className="mt-8 mb-8 md:mb-0">
                <button className="bg-[#ffcb05] text-black px-8 py-4 rounded-full font-semibold hover:bg-[#e6b800] transition-colors urw-bold text-[12px] tracking-[0.2em] uppercase group flex items-center gap-2">
                  <span>{display?.ctaText || "Explore More"}</span>
                  <div className="relative overflow-hidden">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth="2"
                      stroke="currentColor"
                      className="w-4 h-4 text-black group-hover:text-white transition-all duration-300 group-hover:-translate-x-full"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"
                      />
                    </svg>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth="2"
                      stroke="currentColor"
                      className="w-4 h-4 text-white absolute inset-0 transition-all duration-300 translate-x-full group-hover:translate-x-0"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"
                      />
                    </svg>
                  </div>
                </button>
              </div>
            </Link>
          </div>
        </div>

        {/* Vertical Divider Line - Hidden on mobile */}
        <div className="hidden md:block absolute left-1/2 top-10 bottom-10 w-px transform bg-gray-300 -translate-x-1/2"></div>

        {/* Right Half - Images */}
        <div className="flex-1 flex items-center justify-center px-8 order-2 md:order-2">
          <div className="max-w-xl w-full space-y-6">
            {/* First Image */}
            {display?.images && display.images.length > 0 && (
              <div className="relative h-60 md:h-100 rounded-lg overflow-hidden shadow-lg">
                <Image
                  src={
                    getSanityImageUrl(display.images[0]) ||
                    "/homepage/welcome/house1.webp"
                  }
                  alt="PRA Developments home"
                  fill
                  className="object-cover" sizes="(max-width: 910px) 100vw, (max-width: 1280px) 50vw, 640px"
                />
              </div>
            )}
            {(!display?.images ||
              display.images.length === 0) && (
              <div className="relative h-60 md:h-100 rounded-lg overflow-hidden shadow-lg">
                <Image
                  src="/homepage/welcome/house1.webp"
                  alt="PRA Developments home"
                  fill
                  className="object-cover" sizes="(max-width: 910px) 100vw, (max-width: 1280px) 50vw, 640px"
                />
              </div>
            )}

            {/* Second Image */}
            {display?.images && display.images.length > 1 && (
              <div className="relative h-60 md:h-100 rounded-lg overflow-hidden shadow-lg">
                <Image
                  src={
                    getSanityImageUrl(display.images[1]) ||
                    "/homepage/welcome/house2.webp"
                  }
                  alt="PRA Developments home"
                  fill
                  className="object-cover" sizes="(max-width: 910px) 100vw, (max-width: 1280px) 50vw, 640px"
                />
              </div>
            )}
            {(!display?.images || display.images.length <= 1) && (
              <div className="relative h-60 md:h-100 rounded-lg overflow-hidden shadow-lg">
                <Image
                  src="/homepage/welcome/house2.webp"
                  alt="PRA Developments home"
                  fill
                  className="object-cover" sizes="(max-width: 910px) 100vw, (max-width: 1280px) 50vw, 640px"
                />
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
