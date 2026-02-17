import React from "react";
import Image from "next/image";
import Link from "next/link";
import { GoArrowRight } from "react-icons/go";

interface LivingInCCProps {
  smallHeading?: string;
  mainHeading?: string;
  bodyText?: string | any[] | null;
  /** Optional bullet list (e.g. Coastal charm, Excellent schools). Rendered after bodyText when provided. */
  listItems?: string[];
  /** Optional closing paragraph after listItems. */
  closingText?: string;
  /** CTA button text (editable in Sanity, e.g. Contact Us) */
  ctaLabel?: string;
  /** CTA button URL (editable in Sanity, e.g. /contact-us) */
  ctaUrl?: string;
  displayType?: "image" | "map";
  imageSrc?: string;
  /** Second image, stacked below the first. When not provided, imageSrc is used for both. */
  imageSrc2?: string;
  imageAlt?: string;
  mapIframeUrl?: string;
}

// Helper to extract URL from iframe HTML or return the URL if already a URL
const extractIframeUrl = (input: string | undefined): string | undefined => {
  if (!input) return undefined;

  // If it's already a URL (starts with http:// or https://), return it
  if (
    input.trim().startsWith("http://") ||
    input.trim().startsWith("https://")
  ) {
    return input.trim();
  }

  // Try to extract URL from iframe HTML
  const srcMatch = input.match(/src=["']([^"']+)["']/i);
  if (srcMatch && srcMatch[1]) {
    return srcMatch[1];
  }

  // If no match found, return the original input (fallback)
  return input.trim();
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
        className="text-lg md:text-[22px] text-zinc-600 leading-relaxed sentient-light"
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

const LivingInCC: React.FC<LivingInCCProps> = ({
  smallHeading = "LIVING IN PERTH",
  mainHeading = "Discover the Beat of Community Living",
  bodyText = "Exceptional Perth New Developments for Sale. Experience the natural beauty of rolling hills, sandy beaches, and lush green parks. Connect with a vibrant community that offers a welcoming atmosphere and a perfect blend of tradition and contemporary style, creating a true sense of belonging.",
  listItems,
  closingText,
  ctaLabel = "Contact Us",
  ctaUrl = "/contact-us",
  displayType = "image",
  imageSrc,
  imageSrc2,
  imageAlt = "Perth landscape",
  mapIframeUrl,
}) => {
  return (
    <div className="w-full bg-white py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left side - Text content */}
          <div className="space-y-6">
            {/* Small heading with yellow underline */}
            <div className="space-y-2">
              <h3 className="text-[12px] tracking-[0.2em] uppercase font-medium text-zinc-900 urw-bold">
                {smallHeading}
              </h3>
              <div className="w-16 h-1 bg-[#ffcb05]"></div>
            </div>

            {/* Main heading */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-zinc-700 urw-bold leading-tight">
              {mainHeading}
            </h1>

            {/* Body text */}
            <div>
              {Array.isArray(bodyText) && bodyText.length > 0 ? (
                renderPortableText(bodyText as any[])
              ) : (
                bodyText && (
                  <p className="text-lg md:text-[22px] text-zinc-600 leading-relaxed sentient-light">
                    {bodyText}
                  </p>
                )
              )}
            </div>
            {/* Optional bullet list */}
            {listItems && listItems.length > 0 && (
              <ul className="list-none space-y-2 text-lg md:text-[22px] text-zinc-600 sentient-light">
                {listItems.map((item, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-yellow-500 mt-1.5 shrink-0">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            )}
            {/* Optional closing paragraph */}
            {closingText && (
              <p className="text-lg md:text-[22px] text-zinc-600 leading-relaxed sentient-light pt-2">
                {closingText}
              </p>
            )}

            {/* CTA button - left side below content (editable in Sanity) */}
            <div className="flex justify-start mt-8">
              <Link
                href={ctaUrl ?? "/contact-us"}
                className="bg-[#ffcb05] text-black px-8 py-4 rounded-full font-semibold hover:bg-[#e6b800] transition-colors urw-bold text-[12px] tracking-[0.2em] uppercase flex items-center gap-2"
              >
                {ctaLabel ?? "Contact Us"}
                <GoArrowRight className="text-2xl mb-0.5" />
              </Link>
            </div>
          </div>

          {/* Right side - 2 images stacked, or Map */}
          <div className="relative">
            {displayType === "map" && mapIframeUrl ? (
              <div className="relative w-full aspect-[4/3] min-h-[280px] md:min-h-[400px] rounded-lg overflow-hidden shadow-lg">
                <iframe
                  src={extractIframeUrl(mapIframeUrl)}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title={imageAlt || "Map"}
                />
              </div>
            ) : imageSrc ? (
              <div className="flex flex-col gap-4">
                <div className="relative w-full aspect-[4/3] min-h-[200px] md:min-h-[280px] rounded-lg overflow-hidden shadow-lg">
                  <Image
                    src={imageSrc}
                    alt={imageAlt}
                    fill
                    className="object-cover"
                    priority
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 600px"
                  />
                </div>
                {imageSrc2 && (
                  <div className="relative w-full aspect-[4/3] min-h-[200px] md:min-h-[280px] rounded-lg overflow-hidden shadow-lg">
                    <Image
                      src={imageSrc2}
                      alt={imageAlt}
                      fill
                      className="object-cover"
                      loading="lazy"
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 600px"
                    />
                  </div>
                )}
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LivingInCC;
