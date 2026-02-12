"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  getLatestBlogsSection,
  LatestBlogsSectionData,
  BlogSummary,
} from "@/lib/blogs";

interface LatestBlogsProps {
  initialData?: LatestBlogsSectionData | null;
}

const LatestBlogs: React.FC<LatestBlogsProps> = ({
  initialData,
} = {}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [blogCards, setBlogCards] = useState<BlogSummary[]>(
    initialData?.blogs ?? []
  );
  const [latestBlogsSection, setLatestBlogsSection] =
    useState<LatestBlogsSectionData | null>(initialData ?? null);
  const router = useRouter();

  useEffect(() => {
    if (initialData !== undefined) return;
    getLatestBlogsSection()
      .then((data) => {
        setLatestBlogsSection(data);
        setBlogCards(data.blogs);
      })
      .catch(console.error);
  }, [initialData]);

  const nextCard = () => {
    setCurrentIndex((prev) => (prev + 1) % blogCards.length);
  };

  const prevCard = () => {
    setCurrentIndex((prev) => (prev - 1 + blogCards.length) % blogCards.length);
  };

  const handleCardClick = (slug: string) => {
    router.push(`/blogs/${slug}`);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    const touchStartX = e.touches[0].clientX;
    const handleTouchEnd = (e: TouchEvent) => {
      const touchEndX = e.changedTouches[0].clientX;
      const diff = touchStartX - touchEndX;

      if (Math.abs(diff) > 50) {
        if (diff > 0) {
          nextCard();
        } else {
          prevCard();
        }
      }
    };

    document.addEventListener("touchend", handleTouchEnd, { once: true });
  };

  // Show loading state if no blogs are loaded yet
  if (blogCards.length === 0) {
    return (
      <section className="py-16 md:py-24 px-8 md:px-16 bg-white mb-8 md:mb-32">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-8 text-zinc-700 urw-bold leading-tight">
              Our Latest Blogs
            </h2>
          </div>
          <div className="flex justify-center items-center h-64">
            <div className="text-zinc-500">Loading blogs...</div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 md:py-24 px-8 md:px-16 bg-white mb-8 md:mb-32">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-8 text-zinc-700 urw-bold leading-tight">
            {latestBlogsSection?.title || "Our Latest Blogs"}
          </h2>
          {latestBlogsSection?.subtitle && (
            <p className="text-lg text-zinc-600 max-w-2xl mx-auto">
              {latestBlogsSection.subtitle}
            </p>
          )}
        </div>

        {/* Desktop View - 3 cards in a row */}
        <div className="hidden md:grid md:grid-cols-3 md:gap-8">
          {blogCards.map((card) => (
            <div
              key={card.slug}
              className="relative h-80 md:h-[500px] overflow-hidden group cursor-pointer"
              onClick={() => handleCardClick(card.slug)}
            >
              <Image
                src={card.image}
                alt={card.title}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/20 bg-opacity-40" />
              <div className="absolute bottom-6 left-6 right-6">
                <h3 className="text-white text-2xl font-semibold leading-tight urw-bold">
                  {card.title}
                </h3>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile View - Single card with swipe */}
        <div className="md:hidden">
          <div className="relative overflow-hidden">
            <div
              className="flex transition-transform duration-300 ease-in-out"
              style={{
                transform: `translateX(-${currentIndex * 100}%)`,
              }}
              onTouchStart={handleTouchStart}
            >
              {blogCards.map((card) => (
                <div key={card.slug} className="w-full flex-shrink-0 px-4">
                  <div
                    className="relative h-96 overflow-hidden cursor-pointer"
                    onClick={() => handleCardClick(card.slug)}
                  >
                    <Image
                      src={card.image}
                      alt={card.title}
                      fill
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-black/20 bg-opacity-40" />
                    <div className="absolute bottom-6 left-6 right-6">
                      <h3 className="text-white text-lg font-semibold leading-tight urw-bold">
                        {card.title}
                      </h3>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Mobile Navigation Dots */}
          <div className="flex justify-center mt-6 space-x-2">
            {blogCards.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full transition-colors duration-200 ${
                  index === currentIndex ? "bg-gray-800" : "bg-gray-300"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default LatestBlogs;
