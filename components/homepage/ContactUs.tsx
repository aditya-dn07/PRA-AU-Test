"use client";

import Image from "next/image";
import { useState, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  getContactUsSection,
  ContactUsSectionData,
} from "@/lib/contact-us-section";
import { getSanityImageUrl } from "@/lib/sanity-image";

interface ContactUsImage {
  image?: {
    asset?: {
      _id?: string;
      _ref?: string;
      url?: string;
    };
  };
  direction?: string;
}

interface ContactUsProps {
  smallHeading?: string;
  heading?: string;
  email?: string;
  phone?: string;
  images?: ContactUsImage[];
}

export default function ContactUs(
  {
    smallHeading,
    heading,
    email,
    phone,
    images: propImages,
  }: ContactUsProps = {} as ContactUsProps
) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);
  const [contactUsSection, setContactUsSection] =
    useState<ContactUsSectionData | null>(null);

  const rightSectionRef = useRef(null);
  const isRightSectionInView = useInView(rightSectionRef, {
    once: true,
    margin: "0px 0px -500px 0px",
  });

  useEffect(() => {
    const fetchContactUsSection = async () => {
      try {
        const data = await getContactUsSection();
        setContactUsSection(data);
      } catch (error) {
        console.error("Failed to fetch contact us section:", error);
      }
    };
    fetchContactUsSection();
  }, []);

  // Default images with directions (fallback)
  const defaultImages = [
    { src: "/homepage/contactus/1.webp", direction: "EAST" },
    { src: "/homepage/contactus/2.webp", direction: "WEST" },
    { src: "/homepage/contactus/3.webp", direction: "NORTH" },
    { src: "/homepage/contactus/4.webp", direction: "SOUTH" },
  ];

  // Use images from props (SEO page) first, then from fetched data, then defaults
  const images =
    propImages && propImages.length > 0
      ? propImages
          .map((img) => ({
            src: img.image ? getSanityImageUrl(img.image) : "",
            direction: img.direction || "EAST",
          }))
          .filter((img) => img.src) // Filter out images without valid src
      : contactUsSection?.images && contactUsSection.images.length > 0
        ? contactUsSection.images.map((img, index) => ({
            src: getSanityImageUrl(img) || defaultImages[index]?.src || "",
            direction: ["EAST", "WEST", "NORTH", "SOUTH"][index] || "EAST",
          }))
        : defaultImages;

  const totalSlides = images.length;

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % totalSlides);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  // Swipe detection functions
  const minSwipeDistance = 50;

  const onTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const onTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return;

    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;

    if (isLeftSwipe && currentSlide < totalSlides - 1) {
      nextSlide();
    }
    if (isRightSwipe && currentSlide > 0) {
      prevSlide();
    }
  };
  return (
    <section className="relative h-auto bg-zinc-800 py-16 md:py-24 px-6 sm:px-8 overflow-hidden">
      <div className="max-w-full">
        <div className="flex flex-col lg:flex-row gap-10 lg:gap-20 lg:items-stretch">
          {/* Left Side - 60% */}
          <div className="lg:w-[60%] flex order-2 lg:order-1 min-h-[320px] md:min-h-[420px]">
            <div className="relative overflow-hidden rounded-lg w-full h-full min-h-[320px] md:min-h-[420px]">
              {/* Image Carousel */}
              <div
                className="flex transition-transform duration-500 ease-in-out h-full"
                style={{ transform: `translateX(-${currentSlide * 100}%)` }}
                onTouchStart={onTouchStart}
                onTouchMove={onTouchMove}
                onTouchEnd={onTouchEnd}
              >
                {images.map((image, index) => (
                  <div key={index} className="w-full flex-shrink-0 h-full min-h-[320px] md:min-h-[420px]">
                    <div className="relative h-full min-h-[320px] md:min-h-[420px]">
                      <Image
                        src={image.src}
                        alt={`Contact Us Image ${index + 1}`}
                        fill
                        className="object-cover"
                      />
                    </div>
                  </div>
                ))}
              </div>

              {/* Large Circular Navigation Buttons */}
              <div className="absolute inset-0 flex items-center justify-between px-8 pointer-events-none">
                <div className="pointer-events-auto">
                  <button
                    onClick={prevSlide}
                    className="w-16 h-16 bg-white/30 rounded-full flex items-center justify-center shadow-lg hover:bg-zinc-50 transition-colors"
                  >
                    <svg
                      className="w-6 h-6 text-black"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M15 19l-7-7 7-7"
                      />
                    </svg>
                  </button>
                </div>
                <div className="pointer-events-auto">
                  <button
                    onClick={nextSlide}
                    className="w-16 h-16 bg-white/30 rounded-full flex items-center justify-center shadow-lg hover:bg-zinc-50 transition-colors"
                  >
                    <svg
                      className="w-6 h-6 text-black"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </button>
                </div>
              </div>

              {/* Direction Label */}
              <div className="absolute bottom-4 left-4">
                <span className="text-white text-sm font-medium">
                  {images[currentSlide].direction}
                  <span className="block h-0.5 w-8 bg-[#ffcb05] mt-1"></span>
                </span>
              </div>
            </div>
          </div>

          {/* Right Side - 40% */}
          <div className="lg:w-[40%] order-1 lg:order-2 flex">
            <div
              ref={rightSectionRef}
              className="max-w-xl w-full flex flex-col justify-center"
            >
              {/* Small Title */}
              <motion.div
                className="mb-6"
                initial={{ opacity: 0, y: 50 }}
                animate={
                  isRightSectionInView
                    ? { opacity: 1, y: 0 }
                    : { opacity: 0, y: 50 }
                }
                transition={{ duration: 0.6, delay: 0 }}
              >
                <h3 className="text-[12px] tracking-[0.2em] uppercase font-medium text-white urw-bold">
                  {smallHeading || contactUsSection?.title || "Contact Us"}
                  <span className="block h-1 w-20 bg-[#ffcb05] mt-2"></span>
                </h3>
              </motion.div>

              {/* Main Call-to-Action Text */}
              <motion.h2
                className="contact-us-heading font-bold mb-8 text-white urw-bold leading-tight"
                initial={{ opacity: 0, y: 50 }}
                animate={
                  isRightSectionInView
                    ? { opacity: 1, y: 0 }
                    : { opacity: 0, y: 50 }
                }
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                {heading ||
                  contactUsSection?.subtitle ||
                  "Contact us today to schedule a viewing and take the first step towards your dream house."}
              </motion.h2>

              {/* Contact Details - aligned row on larger screens */}
              <div className="flex flex-col sm:flex-row sm:flex-wrap gap-6 urw-bold">
                {/* Email */}
                {(email || contactUsSection?.contactInfo?.email) && (
                  <motion.a
                    href={`mailto:${email || contactUsSection?.contactInfo?.email}`}
                    className="group flex items-center space-x-4"
                    initial={{ opacity: 0, x: 50 }}
                    animate={
                      isRightSectionInView
                        ? { opacity: 1, x: 0 }
                        : { opacity: 0, x: 50 }
                    }
                    transition={{ duration: 0.6, delay: 0.4 }}
                  >
                    <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center transition-colors group-hover:bg-[#ffcb05]">
                      <svg
                        className="w-6 h-6 text-black transition-colors group-hover:text-white"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                        />
                      </svg>
                    </div>
                    <span className="text-white text-lg">
                      {email || contactUsSection?.contactInfo?.email}
                    </span>
                  </motion.a>
                )}

                {/* Phone */}
                {(phone || contactUsSection?.contactInfo?.phone) && (
                  <motion.a
                    href={`tel:${(phone || contactUsSection?.contactInfo?.phone || "").replace(/\s/g, "")}`}
                    className="group flex items-center space-x-4"
                    initial={{ opacity: 0, x: 50 }}
                    animate={
                      isRightSectionInView
                        ? { opacity: 1, x: 0 }
                        : { opacity: 0, x: 50 }
                    }
                    transition={{ duration: 0.6, delay: 0.6 }}
                  >
                    <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center transition-colors group-hover:bg-[#ffcb05]">
                      <svg
                        className="w-6 h-6 text-black transition-colors group-hover:text-white"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                        />
                      </svg>
                    </div>
                    <span className="text-white text-lg">
                      {phone || contactUsSection?.contactInfo?.phone}
                    </span>
                  </motion.a>
                )}
                {/* Fallback if no contact info from Sanity */}
                {!email &&
                  !phone &&
                  !contactUsSection?.contactInfo?.email &&
                  !contactUsSection?.contactInfo?.phone && (
                    <>
                      <motion.a
                        href="mailto:paiman@pradevelopments.com.au"
                        className="group flex items-center space-x-4"
                        initial={{ opacity: 0, x: 50 }}
                        animate={
                          isRightSectionInView
                            ? { opacity: 1, x: 0 }
                            : { opacity: 0, x: 50 }
                        }
                        transition={{ duration: 0.6, delay: 0.4 }}
                      >
                        <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center transition-colors group-hover:bg-[#ffcb05]">
                          <svg
                            className="w-6 h-6 text-black transition-colors group-hover:text-white"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                            />
                          </svg>
                        </div>
                        <span className="text-white text-lg">
                          paiman@pradevelopments.com.au
                        </span>
                      </motion.a>
                      <motion.a
                        href="tel:+64272696357"
                        className="group flex items-center space-x-4"
                        initial={{ opacity: 0, x: 50 }}
                        animate={
                          isRightSectionInView
                            ? { opacity: 1, x: 0 }
                            : { opacity: 0, x: 50 }
                        }
                        transition={{ duration: 0.6, delay: 0.6 }}
                      >
                        <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center transition-colors group-hover:bg-[#ffcb05]">
                          <svg
                            className="w-6 h-6 text-black transition-colors group-hover:text-white"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                            />
                          </svg>
                        </div>
                        <span className="text-white text-lg">
                          +64 27 269 6357
                        </span>
                      </motion.a>
                    </>
                  )}
              </div>
            </div>
          </div>
        </div>
      </div>
      <style>{`
        .contact-us-heading {
          font-size: clamp(1.625rem, 3.75vw, 3.25rem);
        }
      `}</style>
    </section>
  );
}
