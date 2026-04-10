"use client";

import Image from "next/image";
import { hasValidImageUrl } from "@/lib/sanity-image";

type PropertyImageSlotProps = {
  src: string;
  alt: string;
  fill?: boolean;
  sizes?: string;
  className?: string;
  imageClassName?: string;
  /** Shown when `src` is missing (e.g. no Sanity asset yet). */
  placeholderLabel?: string;
};

export default function PropertyImageSlot({
  src,
  alt,
  fill = true,
  sizes,
  className,
  imageClassName = "object-cover",
  placeholderLabel = "Coming soon",
}: PropertyImageSlotProps) {
  if (!hasValidImageUrl(src)) {
    return (
      <div
        className={`absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-zinc-100 via-zinc-200 to-zinc-300 ${className ?? ""}`}
        role="img"
        aria-label={`${alt} — ${placeholderLabel}`}
      >
        <span className="mb-3 h-1 w-12 rounded-full bg-[#ffcb05]" />
        <p className="px-4 text-center text-sm font-medium uppercase tracking-[0.2em] text-zinc-600 urw-bold md:text-base">
          {placeholderLabel}
        </p>
        <p className="mt-2 px-4 text-center text-xs text-zinc-500 sentient-light md:text-sm">
          Visuals to follow
        </p>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill={fill}
      sizes={sizes}
      className={imageClassName}
    />
  );
}
