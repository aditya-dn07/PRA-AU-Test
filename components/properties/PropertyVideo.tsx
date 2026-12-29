"use client";

import { useState } from "react";
import PropertyImageSlot from "@/components/PropertyImageSlot";
import type { Property } from "@/lib/properties";

export default function PropertyVideo({ video, title, mainImage }: {
  video: NonNullable<Property["video"]>;
  title: string;
  mainImage: string;
}) {
  const [playing, setPlaying] = useState(false);
  const poster = video.poster || mainImage;

  return (
    <section className="mx-auto max-w-5xl px-4 py-10 sm:px-8">
      <h2 className="mb-5 text-3xl urw-bold">Property Video</h2>
      {playing ? (
        <video autoPlay controls playsInline crossOrigin="anonymous" poster={poster || undefined} aria-label={title}
          src={video.url} className="aspect-video w-full rounded-xl bg-black">
          {video.captions && <track kind="captions" srcLang="en-AU" label="English" src={video.captions} default />}
        </video>
      ) : (
        <button type="button" className="relative flex aspect-video w-full items-center justify-center overflow-hidden rounded-xl bg-zinc-900"
          onClick={() => setPlaying(true)}>
          {poster && <PropertyImageSlot src={poster} alt="" sizes="(max-width: 1024px) 100vw, 1024px" />}
          <span className="relative rounded-full bg-black/80 px-6 py-3 text-white urw-bold">Play property video</span>
        </button>
      )}
    </section>
  );
}
