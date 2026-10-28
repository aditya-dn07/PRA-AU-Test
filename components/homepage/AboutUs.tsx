"use client";
import { getRichField } from "@/lib/rich-text";
import RichContent from "@/components/RichContent";

import Image from "next/image";
import { useState, useEffect } from "react";
import {
  getAboutUsSection,
  AboutUsSectionData,
} from "@/lib/about-us-section";
import { getSanityImageUrl } from "@/lib/sanity-image";
import RichTextRenderer from "@/components/RichTextRenderer";

interface AboutUsProps {
  initialData?: AboutUsSectionData | null;
}

export default function AboutUs({ initialData }: AboutUsProps = {}) {
  const [aboutUsSection, setAboutUsSection] =
    useState<AboutUsSectionData | null>(initialData ?? null);

  useEffect(() => {
    if (initialData !== undefined) return;
    getAboutUsSection().then(setAboutUsSection).catch(console.error);
  }, [initialData]);

  // Get images from Sanity (first image = middle, second image = side)
  const middleImage = aboutUsSection?.images && aboutUsSection.images.length > 0
    ? getSanityImageUrl(aboutUsSection.images[0]) || "/homepage/aboutus/middle.webp"
    : "/homepage/aboutus/middle.webp";

  const sideImage = aboutUsSection?.images && aboutUsSection.images.length > 1
    ? getSanityImageUrl(aboutUsSection.images[1]) || "/homepage/aboutus/side.webp"
    : "/homepage/aboutus/side.webp";

  return (
    <section id="about-us" className="relative min-h-screen bg-white py-16 px-8 scroll-mt-24">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr_1fr] md:gap-16 gap-8 items-start">
          {/* First Column - About Us Title */}
          <div className="flex items-center justify-start lg:justify-center">
            <div>
              <p className="text-[12px] tracking-[0.2em] uppercase font-medium text-zinc-900 urw-bold text-center lg:text-left">
                {aboutUsSection?.title || "About Us"}
                <span className="block h-1 w-20 bg-[#ffcb05] mt-2 mx-auto lg:mx-0"></span>
              </p>
            </div>
          </div>

          {/* Second Column - Heading and Middle Image */}
          <div className="space-y-8">
            {/* Main Heading */}
            <div>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-zinc-700 urw-bold leading-tight">
                {<RichContent value={getRichField(aboutUsSection, "subtitle")} fallback={aboutUsSection?.subtitle || "People behind the creation"} />}
              </h2>
            </div>

            {/* Middle Image */}
            <div className="relative h-96 md:h-[500px] overflow-hidden">
              <Image
                src={middleImage}
                alt={aboutUsSection?.subtitle || "People behind the creation"}
                fill
                className="object-cover" sizes="(max-width: 910px) 100vw, (max-width: 1280px) 33vw, 420px"
              />
            </div>
          </div>

          {/* Third Column - Side Image and Text */}
          <div className="space-y-8">
            {/* Side Image */}
            <div className="relative h-60 overflow-hidden">
              <Image
                src={sideImage}
                alt="Ali and his sons Paiman and Arman"
                fill
                className="object-cover" sizes="(max-width: 910px) 100vw, (max-width: 1280px) 33vw, 420px"
              />
            </div>

            {/* Descriptive Text */}
            <div>
              {(aboutUsSection?.description && (typeof aboutUsSection.description === 'string' ? aboutUsSection.description.length > 0 : (aboutUsSection.description as any).length > 0)) ? (
                <RichTextRenderer 
                  content={aboutUsSection.description} 
                  paragraphClassName="text-lg md:text-[22px] leading-relaxed text-zinc-700 sentient-light mb-4 last:mb-0" 
                />
              ) : (
                <p className="text-lg md:text-[22px] leading-relaxed text-zinc-700 sentient-light">
                  Welcome to PRA Developments, a dynamic, family-owned real estate development firm operating across New Zealand and Australia. Founded by Ali and his two sons, Paiman and Arman, our trio combines a wealth of entrepreneurial experience with a shared passion for delivering the best real estate experiences possible.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
