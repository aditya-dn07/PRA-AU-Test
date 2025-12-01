"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { MediaPageData } from "@/lib/media-page";
import Image from "next/image";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import mediaData from "@/data/media.json";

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
  const cards = data?.cardsSection;

  const bannerBgUrl =
    banner?.backgroundImage?.asset?.url ?? "/media/banner-bg.webp";
  const bannerTitle = banner?.title ?? "Media";
  const breadcrumbLabel = banner?.breadcrumbLabel ?? "Media";

  // Use Sanity media items or fallback to JSON data
  const mediaItems =
    cards?.mediaItems && cards.mediaItems.length > 0
      ? cards.mediaItems.map((item, index) => ({
          id: index + 1,
          title: item.title ?? "",
          image: item.image?.asset?.url ?? "",
          link: item.link ?? "",
          description: item.description ?? "",
        }))
      : mediaData.mediaItems;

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

      {/* Media Cards Section */}
      <section
        ref={cardSectionRef}
        className="py-16 px-4 sm:px-6 lg:px-8 bg-white"
      >
        <div className="max-w-7xl md:max-w-2xl mx-auto">
          <div className="grid grid-cols-1 gap-8">
            {mediaItems.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ y: 50, opacity: 0 }}
                animate={
                  cardSectionInView ? { y: 0, opacity: 1 } : { y: 50, opacity: 0 }
                }
                transition={{ duration: 0.8, ease: "easeOut", delay: index * 0.2 }}
                className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
              >
                {/* Image Section - 90% */}
                <div className="relative h-[400px] md:h-[500px] overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-contain hover:scale-105 transition-transform duration-300"
                  />
                </div>

                {/* Button Section - 10% */}
                <div className="p-6 bg-gray-50 flex justify-center">
                  {/* <h3 className="text-xl font-bold text-zinc-700 urw-bold mb-3">
                    {item.title}
                  </h3>
                  <p className="text-sm text-zinc-600 mb-4">
                    {item.description}
                  </p> */}
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block bg-yellow-400 text-black px-6 py-3 rounded-full font-semibold hover:bg-[#e6b800] transition-colors urw-bold text-sm tracking-wide uppercase"
                  >
                    Know More
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}

