"use client";

import Image from "next/image";
import { useState } from "react";
import PropertyImageSlot from "@/components/PropertyImageSlot";
import { hasValidImageUrl } from "@/lib/sanity-image";
import { useDialog } from "@/lib/use-dialog";

export default function PropertyGallery({ title, mainImage, images = [] }: {
  title: string;
  mainImage: string;
  images?: string[];
}) {
  const photos = [...new Set([mainImage, ...images].filter(hasValidImageUrl))];
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);
  const dialogRef = useDialog(open, () => setOpen(false));
  const move = (offset: number) => setIndex((current) =>
    (current + offset + photos.length) % photos.length);
  const preview = <PropertyImageSlot
    src={photos[0] ?? ""}
    alt={title}
    sizes="(max-width: 1023px) 100vw, 700px"
    placeholderLabel="Property photo unavailable"
  />;

  return (
    <>
      {photos.length > 1 ? (
        <button type="button" className="relative block aspect-[4/3] w-full overflow-hidden rounded-xl"
          onClick={() => { setIndex(0); setOpen(true); }}>
          {preview}
          <span className="absolute bottom-3 right-3 rounded-full bg-black/80 px-4 py-2 text-sm text-white urw-bold">
            View {photos.length} photos
          </span>
        </button>
      ) : <div className="relative aspect-[4/3] overflow-hidden rounded-xl">{preview}</div>}
      {open && photos.length > 1 && (
        <div ref={dialogRef} role="dialog" aria-modal="true" aria-label={`${title} photo gallery`}
          tabIndex={-1} className="fixed inset-0 z-[10001] grid place-items-center bg-black/95 p-3 text-white sm:p-6"
          onKeyDown={(event) => {
            if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
              event.preventDefault();
              move(event.key === "ArrowLeft" ? -1 : 1);
            }
          }}>
          <div className="w-full max-w-6xl">
            <div className="mb-2 flex justify-end">
              <button type="button" className="min-h-11 rounded-full border border-white px-4"
                onClick={() => setOpen(false)}>Close gallery</button>
            </div>
            <div className="relative h-[60dvh] w-full">
              <Image src={photos[index]} alt={`${title}, photo ${index + 1}`} fill sizes="100vw" className="object-contain" />
            </div>
            <div className="mt-2 flex items-center justify-center gap-3 sm:gap-6">
              <button type="button" className="min-h-11 rounded-full border border-white px-4" onClick={() => move(-1)}>Previous</button>
              <p aria-live="polite" className="text-sm">{index + 1} of {photos.length}</p>
              <button type="button" className="min-h-11 rounded-full border border-white px-4" onClick={() => move(1)}>Next</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
