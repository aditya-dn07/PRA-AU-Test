"use client";

import Image from "next/image";
import { useState, useRef, useEffect } from "react";
import {
  getTestimonialsSection,
  TestimonialsSectionData,
} from "@/lib/testimonials-section";

interface Testimonial {
  text: string;
  author: string;
}

// Default testimonials (fallback)
const defaultTestimonials: Testimonial[] = [
  {
    text: "I've known the directors of PRA Developments for many years now. I have to admit they are one of the most humblest, genuine and honest people I've come across. Clients and customers always comes first for them and this is articulated through their townhouses, with some of the most stylish and functional townhouses on the market. I would highly recommend PRA Developments to buyers. Trusted directors and absolutely amazing products!",
    author: "Ali"
  },
  {
    text: "I've been consistently impressed by the level of service I receive. The attention to detail and the prompt responses make it an absolute pleasure to be a customer.",
    author: "Sarah"
  },
  {
    text: "The team is remarkably efficient and professional. They deliver quality every time and exceed expectations. Their commitment to customer satisfaction is truly commendable.",
    author: "Michael"
  },
  {
    text: "I've been using their services for over a year now and it has been a game-changer. The convenience and reliability they offer are unmatched. Truly a top-notch service that I couldn't be happier with!",
    author: "John"
  },
  {
    text: "I have dealt with PRA Developments having sold a few of their recent projects. One of the biggest pro's about their builds is they usually don't go up for sale until the building consent is issued and the slab is in the ground. This means you get the keys for your new home faster! PRA Developments deliver a competitive product to the market place focused on design, spec, affordability and location.",
    author: "Marc Hannington"
  }
];

export default function Testimonials() {
  const [testimonialsSection, setTestimonialsSection] =
    useState<TestimonialsSectionData | null>(null);
  const [currentTestimonial, setCurrentTestimonial] = useState(1); // Start at index 1 (second testimonial)
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);
  const [mouseStart, setMouseStart] = useState<number | null>(null);
  const [mouseEnd, setMouseEnd] = useState<number | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fetchTestimonialsSection = async () => {
      try {
        const data = await getTestimonialsSection();
        setTestimonialsSection(data);
      } catch (error) {
        console.error("Failed to fetch testimonials section:", error);
      }
    };
    fetchTestimonialsSection();
  }, []);

  // Map Sanity testimonials to component format
  const testimonials: Testimonial[] =
    testimonialsSection?.testimonials && testimonialsSection.testimonials.length > 0
      ? testimonialsSection.testimonials.map((t) => ({
          text: t.content || "",
          author: t.name || "",
        }))
      : defaultTestimonials;

  const goToTestimonial = (index: number) => {
    setCurrentTestimonial(index);
  };

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  // Touch handlers for mobile
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > 50;
    const isRightSwipe = distance < -50;

    if (isLeftSwipe) {
      nextTestimonial();
    } else if (isRightSwipe) {
      prevTestimonial();
    }
  };

  // Mouse handlers for PC
  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setMouseEnd(null);
    setMouseStart(e.clientX);
    e.preventDefault();
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    setMouseEnd(e.clientX);
  };

  const handleMouseUp = () => {
    if (!isDragging || !mouseStart || !mouseEnd) {
      setIsDragging(false);
      return;
    }
    
    const distance = mouseStart - mouseEnd;
    const isLeftDrag = distance > 50;
    const isRightDrag = distance < -50;

    if (isLeftDrag) {
      nextTestimonial();
    } else if (isRightDrag) {
      prevTestimonial();
    }
    
    setIsDragging(false);
  };

  const handleMouseLeave = () => {
    setIsDragging(false);
  };

  return (
    <section className="bg-gray-100 py-16 px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-12 items-center">
          {/* Left Column - Heading and Quote Icon */}
          <div className="space-y-8">
            {/* Heading */}
            <div className="text-center lg:text-left">
              <h2 className="text-[12px] tracking-[0.2em] uppercase font-medium text-gray-900 urw-bold">
                {testimonialsSection?.title ? (
                  <span className="block">{testimonialsSection.title}</span>
                ) : (
                  <>
                    <span className="block">WORDS FROM OUR</span>
                    <span className="block">HAPPY CLIENTS</span>
                  </>
                )}
              </h2>
            </div>

            {/* Quote Icon */}
            <div className="flex justify-center lg:justify-start">
              <div className="relative w-24 h-24">
                <Image
                  src="/testimonials.png"
                  alt="Quote icon"
                  fill
                  className="object-contain"
                />
              </div>
            </div>
          </div>

          {/* Right Column - Testimonial Content */}
          <div 
            ref={containerRef}
            className={`relative min-h-[380px] md:min-h-[320px] touch-pan-y select-none ${
              isDragging ? 'cursor-grabbing' : 'cursor-grab'
            }`}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseLeave}
          >
            {/* Testimonial Text */}
            <div className="mb-4 md:mb-6">
              <p className="text-lg md:text-2xl text-black leading-tight urw-bold">
                {testimonials[currentTestimonial].text}
              </p>
            </div>

            {/* Author Name */}
            <div className="mb-6 md:mb-8">
              <p className="text-base md:text-xl text-zinc-700 font-medium urw-demi">
                {testimonials[currentTestimonial].author}
              </p>
            </div>

            {/* Pagination Dots - Fixed Position */}
            <div className="absolute bottom-0 right-0 flex space-x-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToTestimonial(index)}
                  className={`w-2.5 h-2.5 md:w-3 md:h-3 rounded-full transition-colors duration-200 ${
                    index === currentTestimonial
                      ? "bg-black"
                      : "bg-gray-400"
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
