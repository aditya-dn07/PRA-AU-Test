"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect, useRef, useMemo } from "react";
import { createPortal } from "react-dom";
import { motion } from "framer-motion";
import Sidebar from "../Sidebar";
import {
  getHeaderSettings,
  HeaderSettingsData,
  DropdownItem,
  SubDropdownItem,
} from "@/lib/header-settings";
import { getHeroSection, HeroSectionData } from "@/lib/hero-section";
import { getSanityImageUrl } from "@/lib/sanity-image";

export default function Hero() {
  const [headerSettings, setHeaderSettings] =
    useState<HeaderSettingsData | null>(null);
  const [heroSection, setHeroSection] = useState<HeroSectionData | null>(null);
  const [openDropdownIndex, setOpenDropdownIndex] = useState<number | null>(
    null
  );
  const [openSubDropdownKey, setOpenSubDropdownKey] = useState<string | null>(
    null
  );
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const [buttonPositions, setButtonPositions] = useState<{
    [key: number]: { top: number; left: number };
  }>({});
  const dropdownRefs = useRef<{ [key: number]: HTMLDivElement | null }>({});
  const buttonRefs = useRef<{ [key: number]: HTMLDivElement | null }>({});
  const dropdownTimeouts = useRef<{ [key: string]: NodeJS.Timeout | null }>({});

  // Fetch header settings on mount
  useEffect(() => {
    const fetchHeaderSettings = async () => {
      try {
        const settings = await getHeaderSettings();
        setHeaderSettings(settings);
      } catch (error) {
        console.error("Failed to fetch header settings:", error);
      }
    };
    fetchHeaderSettings();
  }, []);

  // Fetch hero section data on mount
  useEffect(() => {
    const fetchHeroSection = async () => {
      try {
        const heroData = await getHeroSection();
        setHeroSection(heroData);
      } catch (error) {
        console.error("Failed to fetch hero section:", error);
      }
    };
    fetchHeroSection();
  }, []);

  // Fallback values (current hardcoded data)
  const defaultSettings: HeaderSettingsData = useMemo(
    () => ({
      logo: undefined,
      logoAlt: "PRA Developments Logo",
      navigationLinks: [
        {
          label: "HOME",
          url: "/",
          hasDropdown: false,
        },
        {
          label: "ABOUT US",
          url: "",
          hasDropdown: true,
          dropdownItems: [
            {
              label: "Our Story",
              url: "/about",
              isExternal: false,
              hasSubDropdown: false,
            },
            {
              label: "Meet the Team",
              url: "/meet-the-team",
              isExternal: false,
              hasSubDropdown: false,
            },
            {
              label: "Media",
              url: "/media",
              isExternal: false,
              hasSubDropdown: false,
            },
          ],
        },
        {
          label: "PROPERTIES",
          url: "/properties",
          hasDropdown: false,
        },
        {
          label: "PORTFOLIO",
          url: "/portfolio",
          hasDropdown: false,
        },
        {
          label: "WORK WITH US",
          url: "/work-with-us",
          hasDropdown: false,
        },
        {
          label: "RESOURCES",
          url: "/resources",
          hasDropdown: true,
          dropdownItems: [
            {
              label: "How We Build",
              url: "/how-we-build",
              isExternal: false,
              hasSubDropdown: false,
            },
            {
              label: "Sell Your Land",
              url: "/sell-your-land",
              isExternal: false,
              hasSubDropdown: false,
            },
            {
              label: "Blogs",
              url: "/blogs",
              isExternal: false,
              hasSubDropdown: false,
            },
            {
              label: "3D Walkthrough",
              url: "/resources",
              isExternal: false,
              hasSubDropdown: true,
              subDropdownItems: [
                {
                  label: "2 Bed Unit",
                  url: "https://my.matterport.com/show/?m=yVPBMRAT1pq",
                  isExternal: true,
                },
                {
                  label: "3 Bed Unit",
                  url: "https://my.matterport.com/show/?m=anh1aChEsKx",
                  isExternal: true,
                },
              ],
            },
          ],
        },
      ],
      callUsButton: {
        enabled: true,
        label: "CALL US",
        phoneNumber: "+64272696357",
      },
    }),
    []
  );

  const settings = headerSettings || defaultSettings;
  const navigationLinks = settings.navigationLinks || [];
  const callUsButton = settings.callUsButton || {
    enabled: true,
    label: "CALL US",
    phoneNumber: "+64272696357",
  };

  // Calculate button position when opening dropdown
  const calculateButtonPosition = (index: number) => {
    if (buttonRefs.current[index]) {
      const rect = buttonRefs.current[index]!.getBoundingClientRect();
      setButtonPositions((prev) => ({
        ...prev,
        [index]: {
          top: rect.bottom + window.scrollY + 8,
          left: rect.left + window.scrollX,
        },
      }));
    }
  };

  // Handle dropdown on hover
  const handleDropdownMouseEnter = (index: number) => {
    const key = `dropdown-${index}`;
    if (dropdownTimeouts.current[key]) {
      clearTimeout(dropdownTimeouts.current[key]!);
      dropdownTimeouts.current[key] = null;
    }
    calculateButtonPosition(index);
    setOpenDropdownIndex(index);
  };

  const handleDropdownMouseLeave = (index: number) => {
    const key = `dropdown-${index}`;
    dropdownTimeouts.current[key] = setTimeout(() => {
      setOpenDropdownIndex(null);
      setOpenSubDropdownKey(null);
      dropdownTimeouts.current[key] = null;
    }, 150);
  };

  // Handle nested dropdown with delay
  const handleNestedDropdownEnter = (
    parentIndex: number,
    itemIndex: number
  ) => {
    const key = `${parentIndex}-${itemIndex}`;
    const timeoutKey = `subdropdown-${key}`;
    if (dropdownTimeouts.current[timeoutKey]) {
      clearTimeout(dropdownTimeouts.current[timeoutKey]!);
      dropdownTimeouts.current[timeoutKey] = null;
    }
    setOpenSubDropdownKey(key);
  };

  const handleNestedDropdownLeave = (
    parentIndex: number,
    itemIndex: number
  ) => {
    const key = `${parentIndex}-${itemIndex}`;
    const timeoutKey = `subdropdown-${key}`;
    dropdownTimeouts.current[timeoutKey] = setTimeout(() => {
      setOpenSubDropdownKey(null);
      dropdownTimeouts.current[timeoutKey] = null;
    }, 150);
  };

  // Handle sidebar toggle with animation
  const handleSidebarToggle = () => {
    if (!isSidebarOpen) {
      setIsSidebarOpen(true);
      setTimeout(() => {
        setIsAnimating(true);
      }, 10);
    } else {
      setIsAnimating(false);
      setTimeout(() => {
        setIsSidebarOpen(false);
      }, 800);
    }
  };

  // Cleanup timeouts on unmount
  useEffect(() => {
    const timeouts = dropdownTimeouts.current;
    return () => {
      Object.values(timeouts).forEach((timeout) => {
        if (timeout) clearTimeout(timeout);
      });
    };
  }, []);

  // Prevent body scroll when sidebar is open
  useEffect(() => {
    if (isSidebarOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isSidebarOpen]);

  // Find the dropdown link and sub-dropdown item
  const getOpenDropdownData = () => {
    if (openDropdownIndex === null) return null;
    const link = navigationLinks[openDropdownIndex];
    if (!link || !link.hasDropdown || !link.dropdownItems) return null;
    return { link, index: openDropdownIndex };
  };

  const openDropdownData = getOpenDropdownData();

  return (
    <>
      {/* Sidebar Overlay */}
      {isSidebarOpen && (
        <div
          className={`fixed inset-0 bg-black/50 z-[9998] transition-opacity duration-500 ${
            isAnimating ? "opacity-100" : "opacity-0"
          }`}
          onClick={handleSidebarToggle}
        />
      )}

      {/* Sidebar */}
      {isSidebarOpen && (
        <div className="fixed inset-0 z-[9999] overflow-hidden">
          {/* Animated Background Circle */}
          <div
            className={`absolute top-0 left-1/2 bg-[#8C7368] transition-all duration-800 ease-out ${
              isAnimating
                ? "w-screen h-screen rounded-none"
                : "w-0 h-0 rounded-full"
            }`}
            style={{
              transform: isAnimating
                ? "translateX(-50%) translateY(0%)"
                : "translateX(-50%) translateY(-50%)",
              transformOrigin: "center top",
            }}
          />

          {/* Sidebar Content */}
          <div
            className={`absolute inset-0 transition-opacity duration-500 ${
              isAnimating ? "opacity-100" : "opacity-0"
            }`}
            style={{
              transitionDelay: isAnimating ? "400ms" : "0ms",
            }}
          >
            <div
              className={`transition-transform duration-500 ${
                isAnimating ? "translate-y-0" : "-translate-y-full"
              }`}
            >
              <Sidebar />
            </div>
          </div>

          {/* Close button */}
          <button
            onClick={handleSidebarToggle}
            className={`absolute top-4 right-4 text-white hover:text-gray-300 transition-all duration-300 z-[10000] ${
              isAnimating ? "opacity-100 scale-100" : "opacity-0 scale-75"
            }`}
            style={{
              transitionDelay: isAnimating ? "600ms" : "0ms",
            }}
          >
            <svg
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>
      )}

      <section className="relative h-[700px] md:min-h-screen flex flex-col overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src={
              heroSection?.image
                ? getSanityImageUrl(heroSection.image) || "/homepage/hero.webp"
                : "/homepage/hero.webp"
            }
            alt="Hero Background"
            fill
            className="object-cover"
            priority
          />
          {/* Overlay for better text readability */}
          <div className="absolute inset-0 bg-black/40"></div>
        </div>

        {/* Logo (static, not from Sanity) */}
        <div className="relative z-10 flex justify-center pt-8">
          <Image
            src="/main-logo.png"
            alt="PRA Developments Logo"
            width={500}
            height={60}
            className="h-10 md:h-16 w-auto"
          />
        </div>

        {/* Navbar */}
        <nav className="relative z-10 mt-8">
          <div className="border-t border-b border-white/30 relative overflow-visible">
            <div className="max-w-full mx-auto px-4 sm:px-6 lg:px-8 overflow-visible">
              <div className="flex items-center justify-between h-16 relative overflow-visible">
                {/* Hamburger Menu */}
                <div className="flex items-center">
                  <button
                    onClick={handleSidebarToggle}
                    className="text-white hover:text-gray-300 transition-colors"
                  >
                    <svg
                      className="h-6 w-6"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M4 6h16M4 12h16M4 18h16"
                      />
                    </svg>
                  </button>
                </div>

                {/* Page Links */}
                <div className="hidden md:flex text-xs items-center uppercase space-x-14">
                  {navigationLinks.map((link, index) => {
                    if (
                      link.hasDropdown &&
                      link.dropdownItems &&
                      link.dropdownItems.length > 0
                    ) {
                      return (
                        <div
                          key={index}
                          className="relative group"
                          onMouseEnter={() => handleDropdownMouseEnter(index)}
                          onMouseLeave={() => handleDropdownMouseLeave(index)}
                        >
                          <div
                            ref={(el) => {
                              buttonRefs.current[index] = el;
                            }}
                            className="group relative overflow-hidden text-white urw-bold tracking-widest uppercase cursor-pointer"
                          >
                            <span className="block transition-transform duration-300 group-hover:-translate-y-full">
                              {link.label}
                            </span>
                            <span className="block absolute inset-0 transition-transform duration-300 translate-y-full group-hover:translate-y-0">
                              {link.label}
                            </span>
                          </div>
                        </div>
                      );
                    }

                    return (
                      <Link
                        key={index}
                        href={link.url}
                        className="group relative overflow-hidden text-white urw-bold tracking-widest"
                      >
                        <span className="block transition-transform duration-300 group-hover:-translate-y-full">
                          {link.label}
                        </span>
                        <span className="block absolute inset-0 transition-transform duration-300 translate-y-full group-hover:translate-y-0">
                          {link.label}
                        </span>
                      </Link>
                    );
                  })}
                </div>

                {/* Call Us Button */}
                {callUsButton.enabled && callUsButton.phoneNumber && (
                  <div className="flex items-center">
                    <button
                      onClick={() =>
                        window.open(`tel:${callUsButton.phoneNumber}`, "_self")
                      }
                      className="bg-white text-black px-6 py-4 uppercase rounded-full font-semibold text-xs hover:bg-yellow-400 transition-colors urw-bold tracking-[0.2em] group flex items-center gap-2"
                    >
                      <span>{callUsButton.label || "Call Us"}</span>
                      <div className="relative overflow-hidden">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                          strokeWidth="2"
                          stroke="currentColor"
                          className="w-4 h-4 text-black group-hover:text-white transition-all duration-300 group-hover:-translate-x-full"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"
                          />
                        </svg>
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                          strokeWidth="2"
                          stroke="currentColor"
                          className="w-4 h-4 text-white absolute inset-0 transition-all duration-300 translate-x-full group-hover:translate-x-0"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"
                          />
                        </svg>
                      </div>
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </nav>

        {/* Main Content */}
        <div className="relative z-10 flex-1 flex items-center justify-center text-center text-white px-4 max-w-4xl mx-auto">
          <div>
            <motion.h1
              className="text-5xl md:text-9xl font-bold mt-6 urw-bold flex items-center justify-center gap-4 flex-wrap"
              initial={{ y: 100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{
                duration: 1.2,
                ease: "easeOut",
                delay: 0.5,
              }}
            >
              {heroSection?.title || "The PRA Standard"}
              <button
                onClick={() => {
                  if (heroSection?.ctaLink) {
                    if (heroSection.ctaLink.startsWith("#")) {
                      const section = document.getElementById(
                        heroSection.ctaLink.substring(1)
                      );
                      if (section) {
                        section.scrollIntoView({ behavior: "smooth" });
                      }
                    } else {
                      window.location.href = heroSection.ctaLink;
                    }
                  } else {
                    const propertiesSection =
                      document.getElementById("properties-section");
                    if (propertiesSection) {
                      propertiesSection.scrollIntoView({ behavior: "smooth" });
                    }
                  }
                }}
                className="relative overflow-hidden rounded-full px-14 py-8 hover:scale-105 transition-all duration-300 urw-bold text-2xl md:text-4xl text-white border-2 border-white inline-flex items-center justify-center cursor-pointer"
              >
                {/* YouTube Video Background */}
                <div className="absolute inset-0 z-0 overflow-hidden">
                  <iframe
                    src={
                      heroSection?.youtubeVideoUrl ||
                      "https://www.youtube.com/embed/avOLvTqsERY?autoplay=1&mute=1&loop=1&playlist=avOLvTqsERY&controls=0&showinfo=0&rel=0&iv_load_policy=3&fs=0&modestbranding=1"
                    }
                    className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[250%] h-[250%]"
                    allow="autoplay; encrypted-media"
                    allowFullScreen
                    style={{ pointerEvents: "none" }}
                  />
                </div>
                {/* Dark overlay for text readability */}
                <div className="absolute inset-0 bg-black/40 z-10"></div>
                {/* Button text */}
                <span className="relative z-20" style={{ fontSize: "1.5rem" }}>
                  {heroSection?.ctaText || "Explore Now"}
                </span>
              </button>
            </motion.h1>
          </div>
        </div>
      </section>

      {/* Dropdown Portal */}
      {openDropdownData &&
        buttonPositions[openDropdownData.index] &&
        createPortal(
          <div
            ref={(el) => {
              dropdownRefs.current[openDropdownData.index] = el;
            }}
            className="fixed w-48 bg-white/95 backdrop-blur-sm rounded-lg shadow-lg border border-white/20 z-[9999]"
            style={{
              top: `${buttonPositions[openDropdownData.index].top}px`,
              left: `${buttonPositions[openDropdownData.index].left}px`,
            }}
            onMouseEnter={() => handleDropdownMouseEnter(openDropdownData.index)}
            onMouseLeave={() => handleDropdownMouseLeave(openDropdownData.index)}
          >
            <div className="py-2">
              {openDropdownData.link.dropdownItems!.map(
                (item: DropdownItem, itemIndex: number) => {
                  if (
                    item.hasSubDropdown &&
                    item.subDropdownItems &&
                    item.subDropdownItems.length > 0
                  ) {
                    const subKey = `${openDropdownData.index}-${itemIndex}`;
                    const isSubDropdownOpen = openSubDropdownKey === subKey;
                    return (
                      <div
                        key={itemIndex}
                        className="relative group"
                        onMouseEnter={() =>
                          handleNestedDropdownEnter(
                            openDropdownData.index,
                            itemIndex
                          )
                        }
                        onMouseLeave={() =>
                          handleNestedDropdownLeave(
                            openDropdownData.index,
                            itemIndex
                          )
                        }
                      >
                        <div className="block px-4 py-3 text-sm text-zinc-800 hover:bg-gray-50 hover:text-black transition-colors duration-200 urw-bold cursor-pointer">
                          {item.label}
                        </div>
                        {isSubDropdownOpen && (
                          <div
                            className="absolute left-full top-0 ml-1 w-40 bg-white/95 backdrop-blur-sm rounded-lg shadow-lg border border-white/20 z-[10000]"
                            onMouseEnter={() =>
                              handleNestedDropdownEnter(
                                openDropdownData.index,
                                itemIndex
                              )
                            }
                            onMouseLeave={() =>
                              handleNestedDropdownLeave(
                                openDropdownData.index,
                                itemIndex
                              )
                            }
                          >
                            <div className="py-2">
                              {item.subDropdownItems!.map(
                                (
                                  subItem: SubDropdownItem,
                                  subIndex: number
                                ) => (
                                  <Link
                                    key={subIndex}
                                    href={subItem.url}
                                    target={
                                      subItem.isExternal ? "_blank" : undefined
                                    }
                                    rel={
                                      subItem.isExternal
                                        ? "noopener noreferrer"
                                        : undefined
                                    }
                                    className="block px-4 py-3 text-sm text-zinc-800 hover:bg-gray-50 hover:text-black transition-colors duration-200 urw-bold"
                                    onClick={() => {
                                      setOpenDropdownIndex(null);
                                      setOpenSubDropdownKey(null);
                                    }}
                                  >
                                    {subItem.label}
                                  </Link>
                                )
                              )}
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  }

                  return (
                    <Link
                      key={itemIndex}
                      href={item.url}
                      target={item.isExternal ? "_blank" : undefined}
                      rel={item.isExternal ? "noopener noreferrer" : undefined}
                      className="block px-4 py-3 text-sm text-zinc-800 hover:bg-gray-50 hover:text-black transition-colors duration-200 urw-bold"
                      onClick={() => {
                        setOpenDropdownIndex(null);
                        setOpenSubDropdownKey(null);
                      }}
                    >
                      {item.label}
                    </Link>
                  );
                }
              )}
            </div>
          </div>,
          document.body
        )}
    </>
  );
}
