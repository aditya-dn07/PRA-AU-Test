"use client";

import { useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import type { HeroSectionData } from "@/lib/hero-section";
import { getSanityImageUrl } from "@/lib/sanity-image";

const motionQuery = "(prefers-reduced-motion: reduce)";
const defaultVideo = "https://www.youtube.com/embed/avOLvTqsERY";

function subscribeToMotion(callback: () => void) {
  const media = window.matchMedia(motionQuery);
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
}

function getVideoUrl(value?: string) {
  try {
    const url = new URL(value || defaultVideo);
    if (!["www.youtube.com", "www.youtube-nocookie.com"].includes(url.hostname) ||
        !url.pathname.startsWith("/embed/") || url.protocol !== "https:") return null;
    url.searchParams.set("autoplay", "1");
    url.searchParams.set("mute", "1");
    url.searchParams.set("loop", "1");
    url.searchParams.set("playlist", url.pathname.split("/").at(-1) ?? "");
    url.searchParams.set("controls", "0");
    url.searchParams.set("playsinline", "1");
    return url.toString();
  } catch {
    return null;
  }
}

export default function Hero({ initialHeroData }: { initialHeroData?: HeroSectionData | null }) {
  const reduceMotion = useSyncExternalStore(subscribeToMotion,
    () => window.matchMedia(motionQuery).matches, () => true);
  const video = getVideoUrl(initialHeroData?.youtubeVideoUrl);
  const headline = initialHeroData?.title?.trim() || "The PRA Standard";
  const configuredLink = initialHeroData?.ctaLink;
  const propertyLink = configuredLink === "/properties" || configuredLink?.startsWith("/properties?") ||
    configuredLink === "#properties-section" ? configuredLink : "#properties-section";

  return (
    <div className="relative isolate flex min-h-svh flex-col bg-zinc-900 text-white">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <Image src={getSanityImageUrl(initialHeroData?.image) || "/homepage/hero.webp"}
          alt="" fill priority sizes="100vw" className="object-cover object-center" />
        <div className="absolute inset-0 bg-black/50" />
      </div>
      <div className="relative z-20">
        <Navbar overHero />
      </div>
      <section className="relative grid flex-1 justify-items-center items-end px-4 pb-[clamp(4rem,23svh,12rem)] pt-8 text-center lg:pb-8">
        <div className="w-full max-w-[54rem]">
          <h1 className="text-balance urw-bold text-5xl leading-none sm:text-7xl lg:text-8xl xl:text-9xl">
            {headline}
          </h1>
          <div className="relative isolate mt-4 inline-flex overflow-hidden rounded-full border-2 border-white bg-black/20">
            {video && !reduceMotion && (
              <div className="pointer-events-none absolute inset-0" aria-hidden="true">
                <iframe title="Property video background" src={video} tabIndex={-1}
                  allow="autoplay; encrypted-media"
                  className="absolute left-1/2 top-1/2 h-[250%] w-[250%] -translate-x-1/2 -translate-y-1/2" />
                <div className="absolute inset-0 bg-black/40" />
              </div>
            )}
            <Link href={propertyLink} className="relative inline-flex min-h-24 min-w-64 items-center justify-center rounded-full px-8 text-2xl text-white urw-bold transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white">
              {initialHeroData?.ctaText || "Explore Now"}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
