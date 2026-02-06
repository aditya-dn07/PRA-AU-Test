"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import {
  getNeighborhoodSection,
  NeighborhoodSectionData,
} from "@/lib/neighborhood-section";
import { getSanityImageUrl } from "@/lib/sanity-image";

function useIsMobile() {
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    setIsMobile(mq.matches);
    const handler = () => setIsMobile(mq.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);
  return isMobile;
}

// Helper function to render portable text with bold support
const renderPortableText = (blocks: any[]): React.ReactNode => {
  if (!blocks || !Array.isArray(blocks)) {
    return null;
  }

  return blocks.map((block, blockIndex) => {
    if (block._type !== "block" || !block.children) {
      return null;
    }

    return (
      <p
        key={blockIndex}
        className="text-sm md:text-base text-zinc-800 leading-relaxed text-center"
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
                key={childIndex}
                className={isBold ? "font-semibold" : isItalic ? "italic" : ""}
              >
                {child.text}
              </span>
            );
          }

          return <span key={childIndex}>{child.text}</span>;
        })}
      </p>
    );
  });
};

interface NeighborhoodProps {
  initialData?: NeighborhoodSectionData | null;
}

export default function Neighborhood({ initialData }: NeighborhoodProps = {}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const isMobile = useIsMobile();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const [neighborhoodSection, setNeighborhoodSection] =
    useState<NeighborhoodSectionData | null>(initialData ?? null);

  useEffect(() => {
    if (initialData !== undefined) return;
    getNeighborhoodSection()
      .then(setNeighborhoodSection)
      .catch(console.error);
  }, [initialData]);

  // Desktop scroll ranges
  const c1 = [0.1, 0.3];
  const c2 = [0.35, 0.55];
  const c3 = [0.55, 0.75];

  // Default neighborhoods (fallback; first matches Elementor mall slide)
  const defaultNeighborhoods = [
    {
      name: "Malls",
      image: "/homepage/neighborhood/1.webp",
      description:
        "Exciting shopping, dining, and entertainment options are just around the corner.",
    },
    {
      name: "Restaurants",
      image: "/homepage/neighborhood/2.webp",
      description:
        "Savour diverse cuisines in a vibrant, welcoming atmosphere.",
    },
    {
      name: "Parks",
      image: "/homepage/neighborhood/3.webp",
      description:
        "Serene green spaces for relaxation, recreation, and enjoyment.",
    },
  ];

  const neighborhoods =
    neighborhoodSection?.neighborhoods &&
    neighborhoodSection.neighborhoods.length > 0
      ? neighborhoodSection.neighborhoods.map((n, index) => ({
          name: n.name || defaultNeighborhoods[index]?.name || "",
          image: n.image
            ? getSanityImageUrl(n.image) ||
              defaultNeighborhoods[index]?.image ||
              ""
            : defaultNeighborhoods[index]?.image || "",
          description:
            n.description || defaultNeighborhoods[index]?.description || "",
        }))
      : defaultNeighborhoods;

  // Desktop only – scroll-driven card transforms
  const card1Y = useTransform(scrollYProgress, c1, ["150%", "-130%"]);
  const card1Opacity = useTransform(scrollYProgress, c1, [0, 1]);
  const card2Y = useTransform(scrollYProgress, c2, ["150%", "-130%"]);
  const card2Opacity = useTransform(scrollYProgress, c2, [0, 1]);
  const card3Y = useTransform(scrollYProgress, c3, ["150%", "-130%"]);
  const card3Opacity = useTransform(scrollYProgress, c3, [0, 1]);

  // Mobile: simple stacked cards, no animations
  if (isMobile) {
    return (
      <section className="relative bg-white py-16 md:py-24 px-6 md:px-8">
        <div className="max-w-5xl mx-auto text-center">
          <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-cover bg-center bg-no-repeat urw-bold leading-tight">
            <span
              className="inline-block"
              style={{
                backgroundImage: "url('/homepage/neighborhood/word-bg.jpg')",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            >
              {neighborhoodSection?.title || "Neighbourhood"}
            </span>
          </h1>
          <h2 className="text-2xl font-semibold text-[#ffcb05] mb-6 urw-bold">
            {neighborhoodSection?.subtitle ||
              "Uncover the Hidden Gems of Perth: Where Every Day Feels Like a New Adventure"}
          </h2>
          {neighborhoodSection?.description ? (
            <div>{renderPortableText(neighborhoodSection.description)}</div>
          ) : (
            <p className="text-sm text-zinc-800 leading-relaxed">
              Experience the charm of Perth with PRA Developments, specialists
              in{" "}
              <span className="font-semibold">
                High-End Property Development
              </span>
              . This vibrant city seamlessly blends contemporary architecture
              with lush green spaces, striking a perfect balance between style
              and nature. With diverse neighbourhoods steeped in history and
              brimming with community spirit, Perth offers an inviting place to
              call home.
            </p>
          )}
        </div>

        <div className="mt-10 flex flex-col gap-4 w-full max-w-[400px] mx-auto">
          {neighborhoods.map((n, index) => (
            <div
              key={index}
              className="relative h-96 w-full bg-white rounded-none shadow-xl flex items-end justify-center bg-cover bg-center bg-no-repeat overflow-hidden"
              style={{ backgroundImage: `url('${n.image}')` }}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent rounded-none" />
              <h3 className="text-lg font-bold text-white drop-shadow-lg urw-bold relative z-10 p-6 text-left w-full">
                {n.name}: {n.description}
              </h3>
            </div>
          ))}
        </div>
      </section>
    );
  }

  // Desktop: animated scroll-driven layout
  return (
    <section ref={ref} className="relative h-[450vh] bg-white">
      <div className="sticky top-0 h-screen flex flex-col items-center justify-start pt-24 px-8">
        <div className="max-w-5xl text-center">
          <h1 className="text-4xl md:text-8xl lg:text-9xl font-bold text-transparent bg-clip-text bg-cover bg-center bg-no-repeat urw-bold leading-tight">
            <span
              className="inline-block"
              style={{
                backgroundImage: "url('/homepage/neighborhood/word-bg.jpg')",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            >
              {neighborhoodSection?.title || "Neighbourhood"}
            </span>
          </h1>
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-semibold text-[#ffcb05] mb-6 md:mb-8 urw-bold">
            {neighborhoodSection?.subtitle ||
              "Uncover the Hidden Gems of Perth: Where Every Day Feels Like a New Adventure"}
          </h2>
          {neighborhoodSection?.description ? (
            <div>{renderPortableText(neighborhoodSection.description)}</div>
          ) : (
            <p className="text-sm md:text-base text-zinc-800 leading-relaxed">
              Experience the charm of Perth with PRA Developments, specialists
              in{" "}
              <span className="font-semibold">
                High-End Property Development
              </span>
              . This vibrant city seamlessly blends contemporary architecture
              with lush green spaces, striking a perfect balance between style
              and nature. With diverse neighbourhoods steeped in history and
              brimming with community spirit, Perth offers an inviting place to
              call home.
            </p>
          )}
        </div>

        <div className="absolute left-1/2 -translate-x-1/2 top-full lg:flex lg:flex-row items-center justify-center gap-[6px] w-full max-w-[1220px]">
          {neighborhoods[0] && (
            <motion.div
              style={{
                y: card1Y,
                opacity: card1Opacity,
                backgroundImage: `url('${neighborhoods[0].image}')`,
              }}
              className="absolute left-1/2 -translate-x-1/2 w-full max-w-full lg:relative lg:left-auto lg:translate-x-0 lg:max-w-[400px] lg:basis-1/3 lg:flex-1 h-96 md:h-130 bg-white rounded-none shadow-xl flex items-end justify-center bg-cover bg-center bg-no-repeat z-10"
            >
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent rounded-none" />
              <h3 className="text-lg md:text-2xl lg:text-3xl font-bold text-white drop-shadow-lg urw-bold relative z-10 p-6 text-left">
                {neighborhoods[0].name}: {neighborhoods[0].description}
              </h3>
            </motion.div>
          )}

          {neighborhoods[1] && (
            <motion.div
              style={{
                y: card2Y,
                opacity: card2Opacity,
                backgroundImage: `url('${neighborhoods[1].image}')`,
              }}
              className="absolute left-1/2 -translate-x-1/2 w-full max-w-full lg:relative lg:left-auto lg:translate-x-0 lg:max-w-[400px] lg:basis-1/3 lg:flex-1 h-96 md:h-130 bg-white rounded-none shadow-xl flex items-end justify-center bg-cover bg-center bg-no-repeat z-10"
            >
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent rounded-none" />
              <h3 className="text-lg md:text-2xl lg:text-3xl font-bold text-white drop-shadow-lg urw-bold relative z-10 p-6 text-left">
                {neighborhoods[1].name}: {neighborhoods[1].description}
              </h3>
            </motion.div>
          )}

          {neighborhoods[2] && (
            <motion.div
              style={{
                y: card3Y,
                opacity: card3Opacity,
                backgroundImage: `url('${neighborhoods[2].image}')`,
              }}
              className="absolute left-1/2 -translate-x-1/2 w-full max-w-full lg:relative lg:left-auto lg:translate-x-0 lg:max-w-[400px] lg:basis-1/3 lg:flex-1 h-96 md:h-130 bg-white rounded-none shadow-xl flex items-end justify-center bg-cover bg-center bg-no-repeat z-10"
            >
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent rounded-none" />
              <h3 className="text-lg md:text-2xl lg:text-3xl font-bold text-white drop-shadow-lg urw-bold relative z-10 p-6 text-left">
                {neighborhoods[2].name}: {neighborhoods[2].description}
              </h3>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
