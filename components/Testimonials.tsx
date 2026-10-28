"use client";
import { getRichField } from "@/lib/rich-text";
import RichContent from "@/components/RichContent";

import { useState, useRef, useEffect } from "react";
import {
  getTestimonialsSection,
  TestimonialsSectionData,
} from "@/lib/testimonials-section";

// Dynamic icon component
function QuoteIcon() {
  const [Icon, setIcon] = useState<React.ComponentType<{
    className?: string;
  }> | null>(null);

  useEffect(() => {
    import("react-icons/fa")
      .then((mod) => {
        setIcon(() => mod.FaQuoteRight);
      })
      .catch((err) => {
        console.error("Failed to load icon:", err);
      });
  }, []);

  if (!Icon) {
    return <div className="w-16 h-16" />; // Placeholder while loading
  }

  return <Icon className="w-16 h-16 text-black" />;
}

interface Testimonial {
  text: string;
  textRich?: import("sanity").PortableTextBlock[];
  author: string;
}

// Default testimonials (fallback)
const defaultTestimonials: Testimonial[] = [
  {
    text: "I've known the directors of PRA Developments for many years now. I have to admit they are one of the most humblest, genuine and honest people I've come across. Clients and customers always comes first for them and this is articulated through their townhouses, with some of the most stylish and functional townhouses on the market. I would highly recommend PRA Developments to buyers. Trusted directors and absolutely amazing products!",
    author: "Ali",
  },
  {
    text: "I've been consistently impressed by the level of service I receive. The attention to detail and the prompt responses make it an absolute pleasure to be a customer.",
    author: "Sarah",
  },
  {
    text: "The team is remarkably efficient and professional. They deliver quality every time and exceed expectations. Their commitment to customer satisfaction is truly commendable.",
    author: "Michael",
  },
  {
    text: "I've been using their services for over a year now and it has been a game-changer. The convenience and reliability they offer are unmatched. Truly a top-notch service that I couldn't be happier with!",
    author: "John",
  },
  {
    text: "I have dealt with PRA Developments having sold a few of their recent projects. One of the biggest pro's about their builds is they usually don't go up for sale until the building consent is issued and the slab is in the ground. This means you get the keys for your new home faster! PRA Developments deliver a competitive product to the market place focused on design, spec, affordability and location.",
    author: "Marc Hannington",
  },
];

interface TestimonialsProps {
  initialData?: TestimonialsSectionData | null;
}

export default function Testimonials({
  initialData,
}: TestimonialsProps = {}) {
  const [testimonialsSection, setTestimonialsSection] =
    useState<TestimonialsSectionData | null>(initialData ?? null);
  const [currentTestimonial, setCurrentTestimonial] = useState(1);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);
  const [mouseStart, setMouseStart] = useState<number | null>(null);
  const [mouseEnd, setMouseEnd] = useState<number | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const autoScrollRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (initialData !== undefined) return;
    getTestimonialsSection()
      .then(setTestimonialsSection)
      .catch(console.error);
  }, [initialData]);

  // Map Sanity testimonials to component format
  const testimonials: Testimonial[] =
    testimonialsSection?.testimonials &&
    testimonialsSection.testimonials.length > 0
      ? testimonialsSection.testimonials.map((t) => ({
          text: t.content || "",
          author: t.name || "",
        }))
      : defaultTestimonials;

  // Auto-scroll carousel
  useEffect(() => {
    if (testimonials.length <= 1 || isPaused) return;

    autoScrollRef.current = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000); // Change testimonial every 5 seconds

    return () => {
      if (autoScrollRef.current) {
        clearInterval(autoScrollRef.current);
      }
    };
  }, [testimonials.length, isPaused]);

  const goToTestimonial = (index: number) => {
    setCurrentTestimonial(index);
    setIsPaused(true);
    // Resume auto-scroll after 10 seconds of inactivity
    setTimeout(() => setIsPaused(false), 10000);
  };

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );
  };

  // Touch handlers for mobile
  const handleTouchStart = (e: React.TouchEvent) => {
    setIsPaused(true);
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) {
      // Resume auto-scroll after 10 seconds of inactivity
      setTimeout(() => setIsPaused(false), 10000);
      return;
    }

    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > 50;
    const isRightSwipe = distance < -50;

    if (isLeftSwipe) {
      nextTestimonial();
    } else if (isRightSwipe) {
      prevTestimonial();
    }

    // Resume auto-scroll after 10 seconds of inactivity
    setTimeout(() => setIsPaused(false), 10000);
  };

  // Mouse handlers for PC
  const handleMouseDown = (e: React.MouseEvent) => {
    setIsPaused(true);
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
      // Resume auto-scroll after 10 seconds of inactivity
      setTimeout(() => setIsPaused(false), 10000);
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
    // Resume auto-scroll after 10 seconds of inactivity
    setTimeout(() => setIsPaused(false), 10000);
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
              <h2 className="text-[12px] tracking-[0.2em] uppercase font-medium text-zinc-900 urw-bold">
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
            <div className="flex justify-center lg:justify-start mb-8 lg:mb-0">
              <div className="relative w-16 h-16 flex items-center justify-center">
                {/* Just the quote icon, no overlapping circle on mobile */}
                <div className="block lg:hidden">
                  <QuoteIcon />
                </div>
                {/* Desktop: icon with circle background */}
                <div className="hidden lg:block relative">
                  <div className="absolute w-14 h-14 rounded-full bg-[#606060] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"></div>
                  <div className="relative z-10">
                    <QuoteIcon />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Testimonial Content */}
          <div
            ref={containerRef}
            className={`relative min-h-[380px] md:min-h-[320px] touch-pan-y select-none ${
              isDragging ? "cursor-grabbing" : "cursor-grab"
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
                {<RichContent value={getRichField(testimonials[currentTestimonial], "text")} fallback={testimonials[currentTestimonial].text} />}
              </p>
            </div>

            {/* Author Name */}
            <div className="mb-6 md:mb-8">
              <p className="text-base md:text-xl text-zinc-700 font-medium urw-demi">
                {testimonials[currentTestimonial].author}
              </p>
            </div>

            {/* Pagination Dots - Centered Below Text */}
            <div className="flex justify-center space-x-2 mt-4">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToTestimonial(index)}
                  className={`w-1.5 h-1.5 rounded-full transition-colors duration-200 ${
                    index === currentTestimonial ? "bg-black" : "bg-gray-400"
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
