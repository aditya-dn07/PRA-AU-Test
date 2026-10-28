"use client";

import Image from "next/image";
import { useState, useEffect, ReactNode } from "react";
import { FaLaptop } from "react-icons/fa";
import { getMarqueeSection, MarqueeSectionData } from "@/lib/marquee-section";
import { getSanityImageUrl } from "@/lib/sanity-image";

export interface MarqueeProps {
  initialData?: MarqueeSectionData | null;
}

export default function Marquee({ initialData = null }: MarqueeProps) {
  const [marqueeSection, setMarqueeSection] =
    useState<MarqueeSectionData | null>(initialData);

  useEffect(() => {
    if (initialData != null) {
      setMarqueeSection(initialData);
      return;
    }
    const fetchMarqueeSection = async () => {
      try {
        const data = await getMarqueeSection();
        setMarqueeSection(data);
      } catch (error) {
        console.error("Failed to fetch marquee section:", error);
      }
    };
    fetchMarqueeSection();
  }, [initialData]);

  // Icon components based on type
  const getIconByType = (iconType?: string) => {
    switch (iconType) {
      case "home":
        return (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth="1.5"
            stroke="currentColor"
            className="size-10"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="m2.25 12 8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25"
            />
          </svg>
        );
      case "laptop":
        return <FaLaptop className="size-10" />;
      case "slide":
        return (
          <Image
            src="/images-icon/Play-icon.png"
            alt="Play"
            width={56}
            height={56}
            className="size-14"
          />
        );
      default:
        return null;
    }
  };

  // Default tabs (fallback)
  const defaultTabs = [
    {
      id: "Live",
      icon: getIconByType("home"),
      label: "Live",
    },
    {
      id: "Work",
      icon: getIconByType("laptop"),
      label: "Work",
    },
    {
      id: "Play",
      icon: getIconByType("slide"),
      label: "Play",
    },
  ];

  // Use Sanity iconItems or fallback to defaults
  const tabs =
    marqueeSection?.iconItems && marqueeSection.iconItems.length > 0
      ? marqueeSection.iconItems.map((item, index) => {
          let iconElement: ReactNode;

          if (item.iconType && item.iconType !== "custom") {
            // Use predefined icon based on iconType
            iconElement = getIconByType(item.iconType);
          } else if (item.icon && item.iconType === "custom") {
            // Use custom uploaded image
            iconElement = (
              <Image
                src={getSanityImageUrl(item.icon) || ""}
                alt={item.label || ""}
                width={40}
                height={40}
                className="size-10"
              />
            );
          } else {
            // Fallback to default icon
            iconElement = defaultTabs[index]?.icon || <div></div>;
          }

          return {
            id: item.label || `item-${index}`,
            icon: iconElement,
            label: item.label || defaultTabs[index]?.label || "",
          };
        })
      : defaultTabs;

  const marqueeText = marqueeSection?.marqueeText || "PRA DEVELOPMENTS";

  return (
    <section className="relative min-h-screen flex flex-col justify-center items-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src={
            marqueeSection?.backgroundImage
              ? getSanityImageUrl(marqueeSection.backgroundImage) ||
                "/homepage/marquee/bg.webp"
              : "/homepage/marquee/bg.webp"
          }
          alt="Urban Development Background"
          fill
          className="object-cover"
          priority sizes="100vw"
        />
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/50"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 w-full">
        {/* Live, Work, Play Icons */}
        <div className="flex flex-col md:flex-row justify-center items-center space-y-8 md:space-y-0 md:space-x-22 md:mb-44 mb-24">
          {tabs.map((tab) => (
            <div key={tab.id} className="flex flex-col items-center">
              {/* Circular Icon Container */}
              <div className="w-20 h-20 rounded-full flex items-center justify-center text-3xl mb-4 bg-white shadow-lg">
                <span className="text-black">{tab.icon}</span>
              </div>
              {/* Label */}
              <span className="text-white text-3xl font-medium tracking-wide urw-bold">
                {tab.label}
              </span>
            </div>
          ))}
        </div>

        {/* Diagonal Marquee Strips */}
        <div className="absolute inset-0 pointer-events-none">
          {/* First Marquee Strip */}
          <div className="absolute -bottom-32 -left-22 w-[150vw] md:h-28 h-16 bg-white/50 transform rotate-6 overflow-hidden">
            <div className="flex items-center h-full whitespace-nowrap animate-marquee">
              {[...Array(4)].map((_, i) => (
                <span
                  key={i}
                  className="text-black md:text-6xl text-3xl font-bold tracking-wider mx-8 urw-bold"
                >
                  {marqueeText} · {marqueeText} · {marqueeText} ·
                </span>
              ))}
            </div>
          </div>

          {/* Second Marquee Strip */}
          <div className="absolute -bottom-32 -right-22 w-[150vw] md:h-28 h-16 bg-white transform -rotate-6 overflow-hidden">
            <div className="flex items-center h-full whitespace-nowrap animate-marquee-reverse">
              {[...Array(4)].map((_, i) => (
                <span
                  key={i}
                  className="text-black md:text-6xl text-3xl font-bold tracking-wider mx-8 urw-bold"
                >
                  {marqueeText} · {marqueeText} · {marqueeText} ·
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Custom CSS for animations */}
      <style jsx>{`
        @keyframes marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-100%);
          }
        }

        @keyframes marquee-reverse {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(0);
          }
        }

        .animate-marquee {
          animation: marquee 20s linear infinite;
        }

        .animate-marquee-reverse {
          animation: marquee-reverse 20s linear infinite;
        }
      `}</style>
    </section>
  );
}
