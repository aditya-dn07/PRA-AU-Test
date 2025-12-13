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

// Helper function to render portable text with bold support
const renderPortableText = (blocks: BlockContent[]): React.ReactNode => {
  if (!blocks || !Array.isArray(blocks)) {
    return null;
  }

  return blocks.map((block, blockIndex) => {
    if (block._type !== "block" || !block.children) {
      return null;
    }

    return (
      <p
        key={block._key || blockIndex}
        className="text-lg md:text-[22px] leading-relaxed sentient-light"
      >
        {block.children.map((child: any, childIndex: number) => {
          if (child._type !== "span" || !child.text) {
            return null;
          }

          // Check if text has marks (bold, italic, etc.)
          const marks = child.marks || [];
          const isBold = marks.includes("strong");
          const isItalic = marks.includes("em");

          if (isBold || isItalic) {
            return (
              <span
                key={child._key || childIndex}
                className={isBold ? "font-bold" : isItalic ? "italic" : ""}
              >
                {child.text}
              </span>
            );
          }

          return <span key={child._key || childIndex}>{child.text}</span>;
        })}
      </p>
    );
  });
};

export default function Welcome() {
  const [isHovered, setIsHovered] = useState(false);
  const [welcomeSection, setWelcomeSection] =
    useState<WelcomeSectionData | null>(null);

  useEffect(() => {
    const fetchWelcomeSection = async () => {
      try {
        const data = await getWelcomeSection();
        setWelcomeSection(data);
      } catch (error) {
        console.error("Failed to fetch welcome section:", error);
      }
    };
    fetchWelcomeSection();
  }, []);

  return (
    <>
      <section
        className="relative min-h-screen flex flex-col md:flex-row py-16 overflow-hidden"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Left Half - Text Content */}
        <div
          className={`flex-1 flex items-center justify-center bg-white px-8 order-1 md:order-1 transition-all duration-1000 ease-out ${
            isHovered
              ? "md:opacity-100 md:translate-x-0"
              : "md:opacity-0 md:translate-x-[-100px]"
          }`}
        >
          <div className="max-w-xl">
            {/* Small Title */}
            <div className="mb-6">
              <h3 className="text-[12px] tracking-[0.2em] uppercase font-medium text-gray-900 urw-bold">
                {welcomeSection?.smallTitle || "Welcome to PRA Developments"}
                <span className="block h-1 w-20 bg-[#ffcb05] mt-2"></span>
              </h3>
            </div>

            {/* Main Heading */}
            <h2 className="text-4xl md:text-6xl font-bold mb-8 text-zinc-700 urw-bold">
              {welcomeSection?.heading ||
                "Find a Home that Elevates Your Lifestyle"}
            </h2>

            {/* Paragraphs */}
            <div className="space-y-6 text-gray-700">
              {welcomeSection?.paragraphs &&
              welcomeSection.paragraphs.length > 0 ? (
                // Check if paragraphs are block content (new format) or strings (old format)
                typeof welcomeSection.paragraphs[0] === "object" &&
                "_type" in welcomeSection.paragraphs[0] ? (
                  // Render block content with rich text support
                  renderPortableText(
                    welcomeSection.paragraphs as BlockContent[]
                  )
                ) : (
                  // Render plain text (backward compatibility)
                  (welcomeSection.paragraphs as string[]).map(
                    (paragraph, index) => (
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
                      Property Developer in Christchurch
                    </span>
                    , we turn your vision into reality, crafting homes that are
                    more than just structures—they&apos;re the heart of your
                    story. From concept to completion, we create spaces where
                    memories are made and futures take shape.
                  </p>
                  <p className="text-lg md:text-[22px] leading-relaxed sentient-light">
                    With the expertise of our{" "}
                    <span className="sentient-medium-italic">
                      Property Developers Christchurch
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
            <Link href={welcomeSection?.ctaLink || "/properties"}>
              <div className="mt-8 mb-8 md:mb-0">
                <button className="bg-[#ffcb05] text-black px-8 py-4 rounded-full font-semibold hover:bg-[#e6b800] transition-colors urw-bold text-[12px] tracking-[0.2em] uppercase group flex items-center gap-2">
                  <span>{welcomeSection?.ctaText || "Explore More"}</span>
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
        <div
          className={`flex-1 flex items-center justify-center px-8 order-2 md:order-2 transition-all duration-1000 ease-out delay-300 ${
            isHovered
              ? "md:opacity-100 md:translate-x-0"
              : "md:opacity-0 md:translate-x-[100px]"
          }`}
        >
          <div className="max-w-xl w-full space-y-6">
            {/* First Image */}
            {welcomeSection?.images && welcomeSection.images.length > 0 && (
              <div className="relative h-60 md:h-100 rounded-lg overflow-hidden shadow-lg">
                <Image
                  src={
                    getSanityImageUrl(welcomeSection.images[0]) ||
                    "/homepage/welcome/house1.webp"
                  }
                  alt="Beautiful Home 1"
                  fill
                  className="object-cover"
                />
              </div>
            )}
            {(!welcomeSection?.images ||
              welcomeSection.images.length === 0) && (
              <div className="relative h-60 md:h-100 rounded-lg overflow-hidden shadow-lg">
                <Image
                  src="/homepage/welcome/house1.webp"
                  alt="Beautiful Home 1"
                  fill
                  className="object-cover"
                />
              </div>
            )}

            {/* Second Image */}
            {welcomeSection?.images && welcomeSection.images.length > 1 && (
              <div className="relative h-60 md:h-100 rounded-lg overflow-hidden shadow-lg">
                <Image
                  src={
                    getSanityImageUrl(welcomeSection.images[1]) ||
                    "/homepage/welcome/house2.webp"
                  }
                  alt="Beautiful Home 2"
                  fill
                  className="object-cover"
                />
              </div>
            )}
            {(!welcomeSection?.images || welcomeSection.images.length <= 1) && (
              <div className="relative h-60 md:h-100 rounded-lg overflow-hidden shadow-lg">
                <Image
                  src="/homepage/welcome/house2.webp"
                  alt="Beautiful Home 2"
                  fill
                  className="object-cover"
                />
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
