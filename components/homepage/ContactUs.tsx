"use client";

import { australianTelHref, publishedAustralianPhone } from "@/lib/link-url";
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
  const [contactUsSection, setContactUsSection] =
    useState<ContactUsSectionData | null>(null);

  const rightSectionRef = useRef(null);
  const mobileScrollRef = useRef<HTMLDivElement>(null);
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

  const scrollMobileNext = () => {
    const el = mobileScrollRef.current;
    if (!el) return;
    const width = el.offsetWidth;
    el.scrollTo({ left: el.scrollLeft + width, behavior: "smooth" });
  };

  const scrollMobilePrev = () => {
    const el = mobileScrollRef.current;
    if (!el) return;
    const width = el.offsetWidth;
    el.scrollTo({ left: el.scrollLeft - width, behavior: "smooth" });
  };

  return (
    <section className="relative h-auto bg-zinc-800 py-12 md:py-24 px-6 sm:px-8 overflow-hidden">
      <div className="max-w-full">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 lg:items-stretch">
          {/* Contact block - first on mobile, right on desktop */}
          <div className="lg:w-[40%] order-first lg:order-2 flex">
            <div
              ref={rightSectionRef}
              className="max-w-xl w-full flex flex-col justify-center text-center lg:text-left items-center lg:items-start"
            >
              {/* Small Title */}
              <motion.div
                className="mb-6 flex flex-col items-center lg:items-start"
                initial={{ opacity: 0, y: 50 }}
                animate={
                  isRightSectionInView
                    ? { opacity: 1, y: 0 }
                    : { opacity: 0, y: 50 }
                }
                transition={{ duration: 0.6, delay: 0 }}
              >
                <p className="text-sm md:text-[12px] tracking-[0.2em] uppercase font-medium text-white urw-bold">
                  {smallHeading || contactUsSection?.title || "Contact Us"}
                  <span className="block h-1 w-20 bg-[#ffcb05] mt-2 mx-auto lg:mx-0"></span>
                </p>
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

              {/* Contact Details - aligned row */}
              <div className="flex flex-row flex-wrap justify-center lg:justify-start gap-6 lg:gap-8 urw-bold items-center">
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
                    <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center transition-colors group-hover:bg-[#ffcb05] flex-shrink-0">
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
                {australianTelHref(publishedAustralianPhone(phone || contactUsSection?.contactInfo?.phone)) && (
                  <motion.a
                    href={australianTelHref(publishedAustralianPhone(phone || contactUsSection?.contactInfo?.phone))}
                    className="group flex items-center space-x-4"
                    initial={{ opacity: 0, x: 50 }}
                    animate={
                      isRightSectionInView
                        ? { opacity: 1, x: 0 }
                        : { opacity: 0, x: 50 }
                    }
                    transition={{ duration: 0.6, delay: 0.6 }}
                  >
                    <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center transition-colors group-hover:bg-[#ffcb05] flex-shrink-0">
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
                      {publishedAustralianPhone(phone || contactUsSection?.contactInfo?.phone)}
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
                        <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center transition-colors group-hover:bg-[#ffcb05] flex-shrink-0">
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
                        href="/contact-us"
                        className="group flex items-center space-x-4"
                        initial={{ opacity: 0, x: 50 }}
                        animate={
                          isRightSectionInView
                            ? { opacity: 1, x: 0 }
                            : { opacity: 0, x: 50 }
                        }
                        transition={{ duration: 0.6, delay: 0.6 }}
                      >
                        <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center transition-colors group-hover:bg-[#ffcb05] flex-shrink-0">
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
                          Contact the Perth team
                        </span>
                      </motion.a>
                    </>
                  )}
              </div>
            </div>
          </div>

          {/* Image block - second on mobile, left on desktop */}
          <div className="lg:w-[60%] order-last lg:order-1 flex min-h-[280px] md:min-h-[420px]">
            <div className="relative rounded-lg w-full h-full min-h-[280px] md:min-h-[420px]">
              {/* Mobile: Full-width single image or native scroll + arrow buttons */}
              <div className="lg:hidden relative">
                <div
                  ref={mobileScrollRef}
                  className="flex overflow-x-auto overflow-y-hidden snap-x snap-mandatory min-h-[280px] -mx-6 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] touch-pan-x"
                  style={{ WebkitOverflowScrolling: "touch" }}
                >
                {images.map((image, index) => (
                  <div
                    key={index}
                    className="flex-shrink-0 snap-start w-full min-w-full"
                  >
                    <div className="relative w-full aspect-[4/3] min-h-[280px]">
                      <Image
                        src={image.src}
                        alt={`Contact Us Image ${index + 1}`}
                        fill
                        className="object-cover"
                        sizes="100vw"
                      />
                      <div className="absolute bottom-4 left-4">
                        <span className="text-white text-sm font-semibold drop-shadow-md">
                          {image.direction}
                          <span className="block h-0.5 w-8 bg-[#ffcb05] mt-1.5"></span>
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
                </div>
                {/* Mobile: side arrow buttons for image scroll */}
                <div className="absolute inset-y-0 left-0 flex items-center pl-2 pointer-events-none">
                  <button
                    type="button"
                    onClick={scrollMobilePrev}
                    aria-label="Previous image"
                    className="pointer-events-auto w-12 h-12 bg-white/30 rounded-full flex items-center justify-center shadow-lg hover:bg-white/50 active:bg-white/60 transition-colors"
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
                <div className="absolute inset-y-0 right-0 flex items-center pr-2 pointer-events-none">
                  <button
                    type="button"
                    onClick={scrollMobileNext}
                    aria-label="Next image"
                    className="pointer-events-auto w-12 h-12 bg-white/30 rounded-full flex items-center justify-center shadow-lg hover:bg-white/50 active:bg-white/60 transition-colors"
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

              {/* Desktop: Carousel with buttons */}
              <div className="hidden lg:block relative overflow-hidden h-full min-h-[420px]">
                <div
                  className="flex transition-transform duration-500 ease-in-out h-full"
                  style={{ transform: `translateX(-${currentSlide * 100}%)` }}
                >
                  {images.map((image, index) => (
                    <div
                      key={index}
                      className="w-full flex-shrink-0 h-full min-h-[420px]"
                    >
                      <div className="relative h-full min-h-[420px]">
                        <Image
                          src={image.src}
                          alt={`Contact Us Image ${index + 1}`}
                          fill
                          className="object-cover" sizes="(max-width: 910px) 100vw, (max-width: 1280px) 50vw, 640px"
                        />
                      </div>
                    </div>
                  ))}
                </div>

                {/* Navigation Buttons - Desktop only */}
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

                {/* Direction Label - Desktop */}
                <div className="absolute bottom-4 left-4">
                  <span className="text-white text-sm font-medium">
                    {images[currentSlide].direction}
                    <span className="block h-0.5 w-8 bg-[#ffcb05] mt-1"></span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <style>{`
        .contact-us-heading {
          font-size: clamp(2rem, 4vw, 3.25rem);
        }
      `}</style>
    </section>
  );
}
