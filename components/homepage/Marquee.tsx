"use client";

import Image from "next/image";
import { useState, useEffect } from "react";
import { getMarqueeSection, MarqueeSectionData } from "@/lib/marquee-section";
import { getSanityImageUrl } from "@/lib/sanity-image";

export default function Marquee() {
  const [marqueeSection, setMarqueeSection] =
    useState<MarqueeSectionData | null>(null);

  useEffect(() => {
    const fetchMarqueeSection = async () => {
      try {
        const data = await getMarqueeSection();
        setMarqueeSection(data);
      } catch (error) {
        console.error("Failed to fetch marquee section:", error);
      }
    };
    fetchMarqueeSection();
  }, []);

  // Default tabs (fallback)
  const defaultTabs = [
    {
      id: "Live",
      icon: (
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
      ),
      label: "Live",
    },
    {
      id: "Work",
      icon: (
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
            d="M9 17.25v1.007a3 3 0 0 1-.879 2.122L7.5 21h9l-.621-.621A3 3 0 0 1 15 18.257V17.25m6-12V15a2.25 2.25 0 0 1-2.25 2.25H5.25A2.25 2.25 0 0 1 3 15V5.25m18 0A2.25 2.25 0 0 0 18.75 3H5.25A2.25 2.25 0 0 0 3 5.25m18 0V12a2.25 2.25 0 0 1-2.25 2.25H5.25A2.25 2.25 0 0 1 3 12V5.25"
          />
        </svg>
      ),
      label: "Work",
    },
    {
      id: "Play",
      icon: (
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
            d="M14.25 6.087c0-.355.186-.676.401-.959.221-.29.349-.634.349-1.003 0-1.036-1.007-1.875-2.25-1.875s-2.25.84-2.25 1.875c0 .369.128.713.349 1.003.215.283.401.604.401.959v0a.64.64 0 0 1-.657.643 48.39 48.39 0 0 1-4.163-.3c.186 1.613.293 3.25.315 4.907a.656.656 0 0 1-.658.663v0c-.355 0-.676-.186-.959-.401a1.647 1.647 0 0 0-1.003-.349c-1.036 0-1.875 1.007-1.875 2.25s.84 2.25 1.875 2.25c.369 0 .713-.128 1.003-.349.283-.215.604-.401.959-.401v0c.31 0 .555.26.532.57a48.039 48.039 0 0 1-.642 5.056c1.518.19 3.058.309 4.616.354a.64.64 0 0 0 .657-.643v0c0-.355-.186-.676-.401-.959a1.647 1.647 0 0 1-.349-1.003c0-1.035 1.008-1.875 2.25-1.875 1.243 0 2.25.84 2.25 1.875 0 .369-.128.713-.349 1.003-.215.283-.4.604-.4.959v0c0 .333.277.599.61.58a48.1 48.1 0 0 0 5.427-.63 48.05 48.05 0 0 0 .582-4.717.532.532 0 0 0-.533-.57v0c-.355 0-.676.186-.959.401-.29.221-.634.349-1.003.349-1.035 0-1.875-1.007-1.875-2.25s.84-2.25 1.875-2.25c.37 0 .713.128 1.003.349.283.215.604.401.96.401v0a.656.656 0 0 0 .658-.663 48.422 48.422 0 0 0-.37-5.36c-1.886.342-3.81.574-5.766.689a.578.578 0 0 1-.61-.58v0Z"
          />
        </svg>
      ),
      label: "Play",
    },
  ];

  // Use Sanity iconItems or fallback to defaults
  const tabs =
    marqueeSection?.iconItems && marqueeSection.iconItems.length > 0
      ? marqueeSection.iconItems.map((item, index) => ({
          id: item.label || `item-${index}`,
          icon: item.icon ? (
            <Image
              src={getSanityImageUrl(item.icon) || ""}
              alt={item.label || ""}
              width={40}
              height={40}
              className="size-10"
            />
          ) : (
            defaultTabs[index]?.icon || <div></div>
          ),
          label: item.label || defaultTabs[index]?.label || "",
        }))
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
          priority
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
          <div className="absolute -bottom-32 -left-22 w-[150vw] md:h-44 h-24 bg-white/50 transform rotate-12 overflow-hidden">
            <div className="flex items-center h-full whitespace-nowrap animate-marquee">
              {[...Array(4)].map((_, i) => (
                <span
                  key={i}
                  className="text-black md:text-7xl text-4xl font-bold tracking-wider mx-8 urw-bold"
                >
                  {marqueeText} · {marqueeText} · {marqueeText} ·
                </span>
              ))}
            </div>
          </div>

          {/* Second Marquee Strip */}
          <div className="absolute -bottom-32 -right-22 w-[150vw] md:h-44 h-24 bg-white transform -rotate-12 overflow-hidden">
            <div className="flex items-center h-full whitespace-nowrap animate-marquee-reverse">
              {[...Array(4)].map((_, i) => (
                <span
                  key={i}
                  className="text-black md:text-7xl text-4xl font-bold tracking-wider mx-8 urw-bold"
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
