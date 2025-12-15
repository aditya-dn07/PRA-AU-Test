"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type WhyBuyCard = {
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
};

type WhyBuyProps = {
  heading: string; // e.g., "Townhouses in Christchurch"
  introText?: string | any[] | null;
  subHeading?: string;
  cards?: Array<WhyBuyCard>;
};

// Helper to render simple Portable Text blocks (supports bold/italic)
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
        key={block._key || blockIndex}
        className="mt-6 text-zinc-700 sentient-light text-base md:text-[20px] leading-relaxed max-w-4xl mx-auto text-center"
      >
        {block.children.map((child: any, childIndex: number) => {
          if (child._type !== "span" || !child.text) {
            return null;
          }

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

export default function WhyBuy({
  heading,
  introText,
  subHeading,
  cards,
}: WhyBuyProps) {
  const resolvedCards: Array<WhyBuyCard> = cards ?? [
    {
      title: "Prime Location",
      description:
        "Situated between the Southern Alps and the Pacific, our addresses place you close to transport, parks, retail and top schools—bringing the best of the city within easy reach.",
      imageSrc: "/footer/livingincc/townhouse.webp",
      imageAlt: "Christchurch prime location",
    },
    {
      title: "Premium Build Quality",
      description:
        "Warm, quiet and efficient homes with contemporary architecture and high‑quality finishes. Enjoy modern specifications designed for durability and low maintenance.",
      imageSrc: "/resources/howwebuild.webp",
      imageAlt: "Premium build quality",
    },
    {
      title: "Lifestyle & Convenience",
      description:
        "Thoughtful layouts, private outdoor spaces and lock‑and‑leave ease—tailored for busy professionals, growing families and rightsizers seeking everyday comfort.",
      imageSrc: "/sellyourland/section1.webp",
      imageAlt: "Lifestyle and convenience",
    },
  ];

  const sectionRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState<number>(0);

  useEffect(() => {
    const handle = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const startY = window.scrollY + rect.top;
      const totalScrollable = el.offsetHeight - window.innerHeight;
      if (totalScrollable <= 0) {
        setActiveIndex(0);
        return;
      }
      const current = Math.min(
        Math.max(window.scrollY - startY, 0),
        totalScrollable
      );
      const step = totalScrollable / Math.max(1, resolvedCards.length - 1);
      const idx = Math.round(current / step);
      setActiveIndex(Math.min(resolvedCards.length - 1, Math.max(0, idx)));
    };
    handle();
    window.addEventListener("scroll", handle, { passive: true });
    window.addEventListener("resize", handle);
    return () => {
      window.removeEventListener("scroll", handle);
      window.removeEventListener("resize", handle);
    };
  }, [resolvedCards.length]);

  return (
    <section className="py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-2 md:px-4">
        <div className="mb-12 md:mb-16">
          <p className="text-[12px] tracking-[0.2em] uppercase text-gray-900 urw-bold mb-2 text-center">
            Where modern living meets premium build
          </p>
          <div className="w-32 h-[3px] bg-yellow-400 mx-auto mb-4" />
          <h2 className="text-2xl md:text-3xl lg:text-4xl text-zinc-800 urw-bold tracking-tight leading-[1.2] text-center mx-auto max-w-5xl px-4 break-words">
            {heading}
          </h2>
          {subHeading ? (
            <p className="mt-6 text-zinc-700 sentient-light text-lg md:text-[22px] leading-relaxed max-w-5xl mx-auto text-center">
              {subHeading}
            </p>
          ) : null}
          {introText
            ? Array.isArray(introText) && introText.length > 0
              ? renderPortableText(introText as any[])
              : (
                  <p className="mt-6 text-zinc-700 sentient-light text-base md:text-[20px] leading-relaxed max-w-4xl mx-auto text-center">
                    {introText}
                  </p>
                )
            : null}
        </div>

        {/* Scroll-hijacked stack: one tall container, pinned viewport, cards overlay in place */}
        <div
          ref={sectionRef}
          className="relative"
          style={{ height: `${resolvedCards.length * 120}vh` }}
        >
          <div className="sticky top-16 md:top-24">
            <div className="relative h-[500px] md:h-[720px]">
              {resolvedCards.map((card, index) => {
                const panelBg = index % 2 === 0 ? "#303030" : "#555454";
                return (
                  <div
                    key={card.title}
                    className="absolute inset-0"
                    style={{
                      zIndex: index === activeIndex ? 1000 : 100 + index,
                    }}
                  >
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 items-stretch">
                      {/* Left: Image (≈66%) */}
                      <div className="order-2 lg:order-1 lg:col-span-8">
                        <div className="overflow-hidden">
                          <Image
                            src={card.imageSrc}
                            alt={
                              card.imageAlt ||
                              card.title ||
                              "Why buy card image"
                            }
                            width={1200}
                            height={800}
                            className="w-full h-[440px] md:h-[680px] object-cover"
                            priority={index === 0}
                          />
                        </div>
                      </div>

                      {/* Right: Text panel (≈33%) */}
                      <div className="order-1 lg:order-2 lg:col-span-4">
                        <div
                          className="text-white p-6 md:p-10 h-full min-h-[440px] md:min-h-[680px] relative overflow-hidden flex flex-col justify-between"
                          style={{ backgroundColor: panelBg }}
                        >
                          <div>
                            <h3 className="text-3xl md:text-4xl font-bold urw-bold mb-4">
                              {card.title}
                            </h3>
                            <p className="text-base md:text-[20px] leading-relaxed text-zinc-200 sentient-light">
                              {card.description}
                            </p>
                          </div>
                          <div className="absolute bottom-6 right-6 select-none pointer-events-none">
                            <span
                              className="urw-bold text-[96px] md:text-[140px] leading-none text-transparent"
                              style={{ WebkitTextStroke: "2px #ffffff" }}
                            >
                              {String(index + 1).padStart(2, "0")}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
