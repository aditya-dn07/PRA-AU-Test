"use client";
import { useDialog } from "@/lib/use-dialog";
import { getRichField } from "@/lib/rich-text";
import RichContent from "@/components/RichContent";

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

interface HeroProps {
  initialHeroData?: HeroSectionData | null;
  initialHeaderData?: HeaderSettingsData | null;
}

export default function Hero({
  initialHeroData,
  initialHeaderData,
}: HeroProps = {}) {
  const [headerSettings, setHeaderSettings] = useState<HeaderSettingsData | null>(
    initialHeaderData ?? null
  );
  const [heroSection, setHeroSection] = useState<HeroSectionData | null>(
    initialHeroData ?? null
  );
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
  const dropdownRefs = useRef<{ [key: number]: HTMLElement | null }>({});
  const buttonRefs = useRef<{ [key: number]: HTMLElement | null }>({});
  const dropdownTimeouts = useRef<{ [key: string]: NodeJS.Timeout | null }>({});

  // Fetch header settings only when not provided from server
  useEffect(() => {
    if (initialHeaderData !== undefined) return;
    getHeaderSettings().then(setHeaderSettings).catch(console.error);
  }, [initialHeaderData]);

  // Fetch hero section only when not provided from server
  useEffect(() => {
    if (initialHeroData !== undefined) return;
    getHeroSection().then(setHeroSection).catch(console.error);
  }, [initialHeroData]);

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
        actionType: "redirect",
        label: "Contact Us",
        url: "/contact-us",
      },
    }),
    []
  );

  // Prefer server-passed data for first paint to avoid flash of fallback content/images
  const displayHero = initialHeroData ?? heroSection;
  const displayHeader = initialHeaderData ?? headerSettings;
  const settings = displayHeader || defaultSettings;
  const navigationLinks = settings.navigationLinks || [];
  const callUsButton = settings.callUsButton || {
    enabled: true,
    actionType: "redirect" as const,
    label: "Contact Us",
    url: "/contact-us",
  };

  // Calculate button position when opening dropdown (viewport coords for position: fixed)
  const calculateButtonPosition = (index: number) => {
    if (buttonRefs.current[index]) {
      const rect = buttonRefs.current[index]!.getBoundingClientRect();
      setButtonPositions((prev) => ({
        ...prev,
        [index]: {
          top: rect.bottom + 8,
          left: rect.left,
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



  // Find the dropdown link and sub-dropdown item
  const getOpenDropdownData = () => {
    if (openDropdownIndex === null) return null;
    const link = navigationLinks[openDropdownIndex];
    if (!link || !link.hasDropdown || !link.dropdownItems) return null;
    return { link, index: openDropdownIndex };
  };

  const menuDialog = useDialog(isSidebarOpen, handleSidebarToggle);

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
        <div ref={menuDialog} role="dialog" aria-modal="true" aria-label="Navigation menu" tabIndex={-1} className="fixed inset-0 z-[9999] overflow-y-auto">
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
            aria-label="Open navigation menu"
                    aria-expanded={isSidebarOpen}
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

      <section className="relative h-[900px] md:h-[1100px] lg:min-h-screen flex flex-col overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src={
              displayHero?.image
                ? getSanityImageUrl(displayHero.image) || "/homepage/hero.webp"
                : "/homepage/hero.webp"
            }
            alt="Hero Background"
            fill
            className="object-cover"
            priority
            fetchPriority="high" sizes="100vw"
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
                    aria-label="Open navigation menu"
                    aria-expanded={isSidebarOpen}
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
                          <button
                            ref={(el) => {
                              buttonRefs.current[index] = el;
                            }}
                            className="group relative overflow-hidden text-white urw-bold tracking-widest uppercase cursor-pointer" type="button" aria-expanded={openDropdownIndex === index} onFocus={() => handleDropdownMouseEnter(index)} onClick={() => handleDropdownMouseEnter(index)}
                          >
                            <span className="block transition-transform duration-300 group-hover:-translate-y-full">
                              {link.label}
                            </span>
                            <span className="block absolute inset-0 transition-transform duration-300 translate-y-full group-hover:translate-y-0">
                              {link.label}
                            </span>
                          </button>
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

                {/* Contact Button (redirect or call) */}
                {callUsButton.enabled &&
                  callUsButton.actionType === "call" &&
                  callUsButton.phoneNumber && (
                    <div className="flex items-center">
                      <button
                        onClick={() =>
                          window.open(
                            `tel:${callUsButton.phoneNumber}`,
                            "_self"
                          )
                        }
                        className="bg-white text-black px-6 py-4 uppercase rounded-full font-semibold text-xs hover:bg-[#ffcb05] transition-colors urw-bold tracking-[0.2em] group flex items-center gap-2"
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
                {callUsButton.enabled &&
                  callUsButton.actionType !== "call" && (
                    <div className="flex items-center">
                      <Link
                        href={callUsButton.url || "/contact-us"}
                        className="bg-white text-black px-6 py-4 uppercase rounded-full font-semibold text-xs hover:bg-[#ffcb05] transition-colors urw-bold tracking-[0.2em] group flex items-center gap-2"
                      >
                        <span>{callUsButton.label || "Contact Us"}</span>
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
                      </Link>
                    </div>
                  )}
              </div>
            </div>
          </div>
        </nav>

        {/* Main Content */}
        <div className="relative z-10 flex-1 flex items-center justify-center text-center text-white px-4 max-w-6xl mx-auto">
          <div className="w-full">
            <motion.div
              className="flex flex-col items-center justify-center mt-6"
              initial={{ y: 100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{
                duration: 1.2,
                ease: "easeOut",
                delay: 0.5,
              }}
            >
              {/* Title: first two lines = text only, then Explore Now button below */}
              {(() => {
                const title = displayHero?.title || "The PRA Standard";
                const normalized = title.replace(/\s+/g, " ").trim();
                const words = normalized.split(" ").filter(Boolean);

                const line1 =
                  words.length > 1 ? words.slice(0, -1).join(" ") : "";
                const line2 =
                  words.length >= 1 ? words[words.length - 1] : "";

                return (
                  <>
                    <h1 className="text-5xl md:text-7xl lg:text-8xl xl:text-9xl font-bold urw-bold w-full text-center leading-tight flex flex-col">
                      {/* Line 1 */}
                      {line1 && (
                        <span className="mb-0">
                          {line1}
                        </span>
                      )}
                      {/* Line 2 */}
                      {line2 && (
                        <span className="mt-2 md:mt-3">
                          {line2}
                        </span>
                      )}
                    </h1>
                    {/* Explore Now button below the two lines */}
                    <div className="flex justify-center mt-6 md:mt-8">
                      <button
                        onClick={() => {
                          if (displayHero?.ctaLink) {
                            if (displayHero.ctaLink.startsWith("#")) {
                              const section = document.getElementById(
                                displayHero.ctaLink.substring(1)
                              );
                              if (section) {
                                section.scrollIntoView({ behavior: "smooth" });
                              }
                            } else {
                              window.location.href = displayHero.ctaLink;
                            }
                          } else {
                            const propertiesSection =
                              document.getElementById("properties-section");
                            if (propertiesSection) {
                              propertiesSection.scrollIntoView({
                                behavior: "smooth",
                              });
                            }
                          }
                        }}
                        className="relative overflow-hidden rounded-full px-8 py-5 md:px-12 md:py-7 hover:scale-105 transition-all duration-300 urw-bold text-base md:text-xl lg:text-2xl text-white border-2 border-white inline-flex items-center justify-center cursor-pointer"
                      >
                        {/* YouTube Video Background */}
                        <div className="absolute inset-0 z-0 overflow-hidden rounded-full">
                          <iframe
                            src={
                              displayHero?.youtubeVideoUrl ||
                              "https://www.youtube.com/embed/avOLvTqsERY?autoplay=1&mute=1&loop=1&playlist=avOLvTqsERY&controls=0&showinfo=0&rel=0&iv_load_policy=3&fs=0&modestbranding=1"
                            }
                            className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[250%] h-[250%]"
                            allow="autoplay; encrypted-media"
                            allowFullScreen
                            style={{ pointerEvents: "none" }}
                          />
                        </div>
                        {/* Dark overlay for text readability */}
                        <div className="absolute inset-0 bg-black/40 z-10 rounded-full"></div>
                        {/* Button text */}
                        <span className="relative z-20 uppercase tracking-wider">
                          {displayHero?.ctaText || "Explore Now"}
                        </span>
                      </button>
                    </div>
                  </>
                );
              })()}

              {/* Subheadline Section */}
              {<RichContent value={getRichField(displayHero, "subheadline")} fallback={displayHero?.subheadline?.trim() && (
                <motion.h2
                  className="text-xl md:text-2xl lg:text-3xl mt-8 md:mt-12 text-white/90 font-light max-w-3xl mx-auto text-center"
                  initial={{ y: 50, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{
                    duration: 1,
                    ease: "easeOut",
                    delay: 0.8,
                  }}
                >
                  {displayHero.subheadline}
                </motion.h2>
              )} />}

              {/* Subtitle Section */}
              {<RichContent value={getRichField(displayHero, "subtitle")} fallback={displayHero?.subtitle && (
                <motion.p
                  className="text-base md:text-lg lg:text-xl mt-6 md:mt-8 text-white/90 max-w-2xl mx-auto"
                  initial={{ y: 50, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{
                    duration: 1,
                    ease: "easeOut",
                    delay: 1,
                  }}
                >
                  {displayHero.subtitle}
                </motion.p>
              )} />}

              {/* Support badges (from Sanity or default) */}
              {(() => {
                const supportBadgesList =
                  Array.isArray(displayHero?.supportBadges)
                    ? displayHero.supportBadges.filter(Boolean)
                    : [];
                const badges =
                  supportBadgesList.length > 0
                    ? supportBadgesList
                    : [
                        "Australian‑Standard Warranty",
                        "Transparent Fixed Pricing",
                        "Proven Track Record",
                      ];
                if (badges.length === 0) return null;
                return (
                  <motion.ul
                    className="mt-8 md:mt-10 flex flex-wrap items-center justify-center gap-3 md:gap-4"
                    initial={{ y: 30, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{
                      duration: 0.8,
                      ease: "easeOut",
                      delay: 1.1,
                    }}
                    aria-label="Support badges"
                  >
                    {badges.map((label, index) => (
                      <li key={index}>
                        <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/15 backdrop-blur-sm text-white text-sm md:text-base border border-white/25">
                          <span
                            className="text-white/90 shrink-0"
                            aria-hidden
                          >
                            ✓
                          </span>
                          <span className="font-medium">{label}</span>
                        </span>
                      </li>
                    ))}
                  </motion.ul>
                );
              })()}
            </motion.div>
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
                        <button className="block px-4 py-3 text-sm text-zinc-800 hover:bg-zinc-50 hover:text-black transition-colors duration-200 urw-bold cursor-pointer" type="button" aria-expanded={openSubDropdownKey === subKey} onFocus={() => handleNestedDropdownEnter(openDropdownData.index, itemIndex)}>
                          {item.label}
                        </button>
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
                                    className="block px-4 py-3 text-sm text-zinc-800 hover:bg-zinc-50 hover:text-black transition-colors duration-200 urw-bold"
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
                      className="block px-4 py-3 text-sm text-zinc-800 hover:bg-zinc-50 hover:text-black transition-colors duration-200 urw-bold"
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
