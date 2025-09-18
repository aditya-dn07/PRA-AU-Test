"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";

interface BlogCard {
  id: number;
  title: string;
  image: string;
}

const LatestBlogs: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const blogCards: BlogCard[] = [
    {
      id: 1,
      title: "Exploring the Best Properties to Buy in Christchurch",
      image: "/homepage/neighborhood/1.webp",
    },
    {
      id: 2,
      title: "Advantages of Buying Your Next Property with PRA Developments",
      image: "/homepage/neighborhood/2.webp",
    },
    {
      id: 3,
      title: "Unlocking Urban Bliss: A Guide to Finding Your Ideal Townhouse in Christchurch",
      image: "/homepage/neighborhood/3.webp",
    },
  ];

  useEffect(() => {
    // Mobile detection is handled by CSS classes, no need for state
  }, []);

  const nextCard = () => {
    setCurrentIndex((prev) => (prev + 1) % blogCards.length);
  };

  const prevCard = () => {
    setCurrentIndex((prev) => (prev - 1 + blogCards.length) % blogCards.length);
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

  return (
    <section className="py-16 px-4 md:h-screen bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-6xl font-bold mb-8 text-zinc-700 urw-bold">
            Our Latest Blogs
          </h2>
        </div>

        {/* Desktop View - 3 cards in a row */}
        <div className="hidden md:grid md:grid-cols-3 md:gap-8">
          {blogCards.map((card) => (
            <div
              key={card.id}
              className="relative h-80 md:h-[500px] overflow-hidden group cursor-pointer"
            >
              <Image
                src={card.image}
                alt={card.title}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black bg-opacity-40" />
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
                <div
                  key={card.id}
                  className="w-full flex-shrink-0 px-4"
                >
                  <div className="relative h-96 overflow-hidden">
                    <Image
                      src={card.image}
                      alt={card.title}
                      fill
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-black bg-opacity-40" />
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
                  index === currentIndex
                    ? "bg-gray-800"
                    : "bg-gray-300"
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
