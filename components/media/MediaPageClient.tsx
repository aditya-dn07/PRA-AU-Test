"use client";

import Navbar from "@/components/Navbar";
import { MediaPageData } from "@/lib/media-page";
import Image from "next/image";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { getSanityImageUrl } from "@/lib/sanity-image";

interface MediaPageClientProps {
  data: MediaPageData | null;
}

export default function MediaPageClient({ data }: MediaPageClientProps) {
  const cardSectionRef = useRef(null);
  const cardSectionInView = useInView(cardSectionRef, {
    once: true,
    margin: "-100px",
  });

  const banner = data?.bannerSection;
  const featuredArticle = data?.featuredArticleSection;

  const bannerBgUrl =
    banner?.backgroundImage?.asset?.url ?? "/media/banner-bg.webp";
  const bannerTitle = banner?.title ?? "Media";
  const breadcrumbLabel = banner?.breadcrumbLabel ?? "Media";

  const featuredImageUrl = featuredArticle?.image
    ? getSanityImageUrl(featuredArticle.image)
    : "/DSC00416.webp";
  const showFeaturedArticle =
    featuredArticle &&
    featuredArticle.showSection !== false &&
    !!featuredArticle.heading &&
    !!featuredArticle.link;

  return (
    <>
      <Navbar />

      {/* Banner Section */}
      <section
        className="relative h-[30vh] md:h-[50vh] w-full bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('${bannerBgUrl}')`,
        }}
      >
        <div className="absolute inset-0 bg-black/40 bg-opacity-40 flex flex-col items-center justify-center">
          <h1 className="text-4xl md:text-6xl lg:text-7xl urw-bold text-white text-center">
            {bannerTitle}
          </h1>
        </div>

        {/* Bottom Section with Divider and Breadcrumb */}
        <div className="absolute bottom-0 left-0 right-0 pb-8">
          {/* Divider Line */}
          <div className="w-full h-[1px] bg-white/30 mb-6"></div>

          {/* Breadcrumb */}
          <nav className="flex items-center justify-center space-x-2 text-white text-sm">
            <Link href="/" className="block relative group">
              <span className="relative z-10">Home</span>
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-white transition-all duration-300 group-hover:w-full"></span>
            </Link>
            <span className="text-gray-300">/</span>
            <span>{breadcrumbLabel}</span>
          </nav>
        </div>
      </section>

      {/* Media Content Section: Featured Article Card only */}
      <section
        ref={cardSectionRef}
        className="overflow-x-clip py-16 px-4 sm:px-6 lg:px-8 bg-white"
      >
        <div className="max-w-7xl mx-auto">
          {showFeaturedArticle && (
            <div className="max-w-2xl mr-auto">
                <motion.a
                  href={featuredArticle.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block relative overflow-hidden rounded-2xl aspect-[4/3] min-h-[320px] group"
                  initial={{ opacity: 0, x: -20 }}
                  animate={
                    cardSectionInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }
                  }
                  transition={{ duration: 0.6, ease: "easeOut" }}
                >
                  <Image
                    src={featuredImageUrl}
                    alt={featuredArticle.heading ?? "Featured article"}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105" sizes="(max-width: 910px) 100vw, (max-width: 1280px) 33vw, 420px"
                  />
                  <div className="absolute inset-0 bg-black/50" />
                  <div className="absolute inset-0 flex flex-col justify-center items-center text-center p-6 md:p-10">
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight urw-bold mb-8 max-w-lg">
                      {featuredArticle.heading}
                    </h2>
                    <span className="inline-flex items-center justify-center w-fit bg-white text-zinc-900 px-8 py-4 rounded-xl font-semibold text-sm tracking-wide uppercase urw-bold group-hover:bg-[#ffcb05] transition-colors">
                      {featuredArticle.ctaLabel ?? "KNOW MORE"}
                    </span>
                  </div>
                </motion.a>
            </div>
          )}
        </div>
      </section>
    </>
  );
}

