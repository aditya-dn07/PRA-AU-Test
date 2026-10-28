"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

interface InquireProps {
  propertiesLabel?: string;
  propertiesLink?: string;
  portfolioLabel?: string;
  portfolioLink?: string;
  inquireEmail?: string;
}

const Inquire = ({
  propertiesLabel = "Properties",
  propertiesLink = "/properties",
  portfolioLabel = "Portfolio",
  portfolioLink = "/portfolio",
  inquireEmail = "paiman@pradevelopments.com.au",
}: InquireProps) => {
  const [hoveredSection, setHoveredSection] = useState<string | null>(null);

  return (
    <div className="relative w-full h-64 md:h-40 lg:h-64 overflow-hidden">
      {/* Properties Section */}
      <Link href={propertiesLink}>
        <div
          className="absolute left-0 top-0 w-full md:w-1/2 h-1/2 md:h-full flex items-center justify-center cursor-pointer transition-all duration-300"
          style={{
            backgroundColor:
              hoveredSection === "properties" ? "transparent" : "#B8A9A7",
          }}
          onMouseEnter={() => setHoveredSection("properties")}
          onMouseLeave={() => setHoveredSection(null)}
        >
          {hoveredSection === "properties" && (
            <div className="absolute inset-0">
              <Image
                src="/properties/properties.webp"
                alt="Properties"
                fill
                className="object-cover transition-opacity duration-300" sizes="(max-width: 910px) 100vw, (max-width: 1280px) 50vw, 640px"
              />
              <div className="absolute inset-0 bg-black/20 bg-opacity-40 transition-opacity duration-300"></div>
            </div>
          )}
          <h2 className="text-white text-4xl font-bold z-10 relative urw-bold">
            {propertiesLabel}
          </h2>
        </div>
      </Link>

      {/* Portfolio Section */}
      <Link href={portfolioLink}>
        <div
          className="absolute left-0 bottom-0 md:left-auto md:right-0 md:top-0 md:bottom-auto w-full md:w-1/2 h-1/2 md:h-full flex items-center justify-center cursor-pointer transition-all duration-300"
          style={{
            backgroundColor:
              hoveredSection === "portfolio" ? "transparent" : "#A9A7B8",
          }}
          onMouseEnter={() => setHoveredSection("portfolio")}
          onMouseLeave={() => setHoveredSection(null)}
        >
          {hoveredSection === "portfolio" && (
            <div className="absolute inset-0">
              <Image
                src="/properties/portfolio.webp"
                alt="Portfolio"
                fill
                className="object-cover transition-opacity duration-300" sizes="(max-width: 910px) 100vw, (max-width: 1280px) 50vw, 640px"
              />
              <div className="absolute inset-0 bg-black/20 bg-opacity-40 transition-opacity duration-300"></div>
            </div>
          )}
          <h2 className="text-white text-4xl font-bold z-10 relative urw-bold">
            {portfolioLabel}
          </h2>
        </div>
      </Link>

      {/* Central Inquire Button */}
      <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 z-20">
        <a
          href={`mailto:${inquireEmail}`}
          className="bg-white rounded-full p-3 md:p-6 lg:p-8 shadow-lg cursor-pointer hover:bg-zinc-100 transition-colors duration-300 inline-block"
          aria-label={`Send email to ${inquireEmail}`}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth="1.5"
            stroke="currentColor"
            className="size-5 md:size-8 lg:size-10 text-black"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75"
            />
          </svg>
        </a>
      </div>
    </div>
  );
};

export default Inquire;
