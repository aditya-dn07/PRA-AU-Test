"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";
import {
  getWhatWeDoSection,
  WhatWeDoSectionData,
} from "@/lib/what-we-do-section";
import { getSanityImageUrl } from "@/lib/sanity-image";

export default function WhatWeDo() {
  const [whatWeDoSection, setWhatWeDoSection] =
    useState<WhatWeDoSectionData | null>(null);

  useEffect(() => {
    const fetchWhatWeDoSection = async () => {
      try {
        const data = await getWhatWeDoSection();
        setWhatWeDoSection(data);
      } catch (error) {
        console.error("Failed to fetch What We Do section:", error);
      }
    };
    fetchWhatWeDoSection();
  }, []);

  // Default services data
  const defaultServices = [
    {
      title: "House developments",
      description:
        "We develop ready-made houses across Perth that are suitable for first-home buyers and investors. These homes are fully planned, built and sold as complete properties.",
    },
    {
      title: "Townhouse developments",
      description:
        "Our townhouse developments are designed for practical living and long term value. Buyers can purchase completed or near-completion townhouses without managing the build themselves.",
    },
    {
      title: "Turn key properties",
      description:
        "Our turn key properties are sold ready to move into. Landscaping, fixtures and finishes are already completed, so there are no hidden costs after purchase.",
    },
    {
      title: "Investment properties",
      description:
        "We develop investment-ready properties designed for rental demand, low maintenance and long-term performance.",
    },
  ];

  const services = whatWeDoSection?.services || defaultServices;
  const sectionTitle = whatWeDoSection?.sectionTitle || "What We Do";
  const heading = whatWeDoSection?.heading || "Our property development services";
  const image = whatWeDoSection?.image;
  
  // Default internal links
  const defaultLinks = [
    {
      label: "Townhouse Developers Perth",
      url: "/properties#townhouse-developments",
    },
    {
      label: "Turn Key Homes Perth",
      url: "/properties#turn-key-homes",
    },
    {
      label: "Investment Property Developers Perth",
      url: "/properties#investment-properties",
    },
  ];
  
  const internalLinks = whatWeDoSection?.internalLinks || defaultLinks;

  return (
    <section className="relative min-h-screen flex flex-col md:flex-row bg-white py-16 overflow-hidden">
      {/* Left Half - Image */}
      <div className="flex-1 flex items-center justify-center px-8 order-2 md:order-1">
        <div className="max-w-xl w-full">
          <div className="relative h-96 md:h-[600px] rounded-lg overflow-hidden shadow-lg">
            <Image
              src={
                image
                  ? getSanityImageUrl(image) || "/homepage/welcome/house1.webp"
                  : "/homepage/welcome/house1.webp"
              }
              alt={heading}
              fill
              className="object-cover"
            />
          </div>
        </div>
      </div>

      {/* Vertical Divider Line - Hidden on mobile */}
      <div className="hidden md:block absolute left-1/2 top-10 bottom-10 w-px transform bg-gray-300 -translate-x-1/2"></div>

      {/* Right Half - Text Content */}
      <div className="flex-1 flex items-center justify-center bg-white px-8 order-1 md:order-2">
        <div className="max-w-xl">
          {/* Section Title */}
          <div className="mb-6">
            <h3 className="text-[12px] tracking-[0.2em] uppercase font-medium text-gray-900 urw-bold">
              {sectionTitle}
              <span className="block h-1 w-20 bg-[#ffcb05] mt-2"></span>
            </h3>
          </div>

          {/* Main Heading */}
          <h2 className="text-4xl md:text-6xl font-bold mb-8 text-zinc-700 urw-bold">
            {heading}
          </h2>

          {/* Services List */}
          <div className="space-y-8 mb-12">
            {services.map((service, index) => (
              <div key={index} className="space-y-3">
                <h3 className="text-2xl md:text-3xl font-bold text-zinc-800 urw-bold">
                  {service.title}
                </h3>
                <p className="text-lg md:text-[20px] leading-relaxed text-gray-700 sentient-light">
                  {service.description}
                </p>
              </div>
            ))}
          </div>

          {/* Internal Links */}
          {internalLinks && internalLinks.length > 0 && (
            <div className="space-y-4 pt-6 border-t border-gray-200">
              <h4 className="text-sm tracking-[0.1em] uppercase font-medium text-gray-600 urw-bold mb-4">
                Related Services
              </h4>
              <div className="flex flex-col space-y-3">
                {internalLinks.map((link, index) => (
                  <Link
                    key={index}
                    href={link.url}
                    className="text-gray-700 hover:text-[#ffcb05] transition-colors duration-200 sentient-light text-base md:text-lg underline decoration-gray-300 hover:decoration-[#ffcb05]"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
