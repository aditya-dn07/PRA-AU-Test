"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { motion } from "framer-motion";
import Sidebar from "../Sidebar";

export default function Hero() {
  const [isAboutDropdownOpen, setIsAboutDropdownOpen] = useState(false);
  const [isResourcesDropdownOpen, setIsResourcesDropdownOpen] = useState(false);
  const [isNestedDropdownOpen, setIsNestedDropdownOpen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const [buttonPosition, setButtonPosition] = useState({ top: 0, left: 0 });
  const [resourcesButtonPosition, setResourcesButtonPosition] = useState({
    top: 0,
    left: 0,
  });
  const dropdownRef = useRef<HTMLDivElement>(null);
  const resourcesDropdownRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const resourcesButtonRef = useRef<HTMLButtonElement>(null);
  const nestedDropdownTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Calculate button position when opening dropdown
  const handleDropdownToggle = () => {
    if (!isAboutDropdownOpen && buttonRef.current) {
      const rect = buttonRef.current.getBoundingClientRect();
      setButtonPosition({
        top: rect.bottom + window.scrollY + 8, // 8px gap below button
        left: rect.left + window.scrollX,
      });
    }
    setIsAboutDropdownOpen(!isAboutDropdownOpen);
  };

  // Calculate Resources button position when opening dropdown
  const handleResourcesDropdownToggle = () => {
    if (!isResourcesDropdownOpen && resourcesButtonRef.current) {
      const rect = resourcesButtonRef.current.getBoundingClientRect();
      setResourcesButtonPosition({
        top: rect.bottom + window.scrollY + 8, // 8px gap below button
        left: rect.left + window.scrollX,
      });
    }
    setIsResourcesDropdownOpen(!isResourcesDropdownOpen);
  };

  // Handle nested dropdown with delay
  const handleNestedDropdownEnter = () => {
    if (nestedDropdownTimeoutRef.current) {
      clearTimeout(nestedDropdownTimeoutRef.current);
      nestedDropdownTimeoutRef.current = null;
    }
    setIsNestedDropdownOpen(true);
  };

  const handleNestedDropdownLeave = () => {
    nestedDropdownTimeoutRef.current = setTimeout(() => {
      setIsNestedDropdownOpen(false);
    }, 200); // 200ms delay
  };

  // Handle sidebar toggle with animation
  const handleSidebarToggle = () => {
    if (!isSidebarOpen) {
      setIsSidebarOpen(true);
      // Small delay to ensure DOM is ready before starting animation
      setTimeout(() => {
        setIsAnimating(true);
      }, 10);
    } else {
      setIsAnimating(false);
      // Wait for animation to complete before hiding
      setTimeout(() => {
        setIsSidebarOpen(false);
      }, 800); // Match animation duration
    }
  };

  // Close sidebar when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsAboutDropdownOpen(false);
      }
      if (
        resourcesDropdownRef.current &&
        !resourcesDropdownRef.current.contains(event.target as Node)
      ) {
        setIsResourcesDropdownOpen(false);
        setIsNestedDropdownOpen(false);
        if (nestedDropdownTimeoutRef.current) {
          clearTimeout(nestedDropdownTimeoutRef.current);
          nestedDropdownTimeoutRef.current = null;
        }
      }
    };

    if (isAboutDropdownOpen || isResourcesDropdownOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      if (nestedDropdownTimeoutRef.current) {
        clearTimeout(nestedDropdownTimeoutRef.current);
      }
    };
  }, [isAboutDropdownOpen, isResourcesDropdownOpen]);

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
            src="/homepage/hero.webp"
            alt="Hero Background"
            fill
            className="object-cover"
            priority
          />
          {/* Overlay for better text readability */}
          <div className="absolute inset-0 bg-black/40"></div>
        </div>

        {/* Logo */}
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
                  <Link
                    href="/"
                    className="group relative overflow-hidden text-white urw-bold tracking-widest"
                  >
                    <span className="block transition-transform duration-300 group-hover:-translate-y-full">
                      Home
                    </span>
                    <span className="block absolute inset-0 transition-transform duration-300 translate-y-full group-hover:translate-y-0">
                      Home
                    </span>
                  </Link>
                  <div className="relative group" ref={dropdownRef}>
                    <button
                      onClick={handleDropdownToggle}
                      ref={buttonRef}
                      className="group relative overflow-hidden text-white urw-bold tracking-widest uppercase"
                    >
                      <span className="block transition-transform duration-300 group-hover:-translate-y-full">
                        About Us
                      </span>
                      <span className="block absolute inset-0 transition-transform duration-300 translate-y-full group-hover:translate-y-0">
                        About Us
                      </span>
                    </button>
                  </div>
                  <Link
                    href="/properties"
                    className="group relative overflow-hidden text-white urw-bold tracking-widest"
                  >
                    <span className="block transition-transform duration-300 group-hover:-translate-y-full">
                      Properties
                    </span>
                    <span className="block absolute inset-0 transition-transform duration-300 translate-y-full group-hover:translate-y-0">
                      Properties
                    </span>
                  </Link>
                  <Link
                    href="/portfolio"
                    className="group relative overflow-hidden text-white urw-bold tracking-widest"
                  >
                    <span className="block transition-transform duration-300 group-hover:-translate-y-full">
                      Portfolio
                    </span>
                    <span className="block absolute inset-0 transition-transform duration-300 translate-y-full group-hover:translate-y-0">
                      Portfolio
                    </span>
                  </Link>
                  <Link
                    href="/work-with-us"
                    className="group relative overflow-hidden text-white urw-bold tracking-widest"
                  >
                    <span className="block transition-transform duration-300 group-hover:-translate-y-full">
                      Work With Us
                    </span>
                    <span className="block absolute inset-0 transition-transform duration-300 translate-y-full group-hover:translate-y-0">
                      Work With Us
                    </span>
                  </Link>
                  <div className="relative group">
                    <button
                      onClick={handleResourcesDropdownToggle}
                      ref={resourcesButtonRef}
                      className="group relative overflow-hidden text-white urw-bold tracking-widest uppercase"
                    >
                      <span className="block transition-transform duration-300 group-hover:-translate-y-full">
                        Resources
                      </span>
                      <span className="block absolute inset-0 transition-transform duration-300 translate-y-full group-hover:translate-y-0">
                        Resources
                      </span>
                    </button>
                  </div>
                </div>

                {/* Call Us Button */}
                <div className="flex items-center">
                  <button
                    onClick={() => window.open("tel:+64272696357", "_self")}
                    className="bg-white text-black px-6 py-4 uppercase rounded-full font-semibold text-xs hover:bg-yellow-400 transition-colors urw-bold tracking-[0.2em] group flex items-center gap-2"
                  >
                    <span>Call Us</span>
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
              The PRA Standard
              <button
                onClick={() => {
                  const propertiesSection =
                    document.getElementById("properties-section");
                  if (propertiesSection) {
                    propertiesSection.scrollIntoView({ behavior: "smooth" });
                  }
                }}
                className="relative overflow-hidden rounded-full px-14 py-8 hover:scale-105 transition-all duration-300 urw-bold text-2xl md:text-4xl text-white border-2 border-white inline-flex items-center justify-center"
              >
                {/* YouTube Video Background */}
                <div className="absolute inset-0 z-0 overflow-hidden">
                  <iframe
                    src="https://www.youtube.com/embed/avOLvTqsERY?autoplay=1&mute=1&loop=1&playlist=avOLvTqsERY&controls=0&showinfo=0&rel=0&iv_load_policy=3&fs=0&modestbranding=1"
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
                  Explore Now
                </span>
              </button>
            </motion.h1>
          </div>
        </div>
      </section>
      {isAboutDropdownOpen &&
        createPortal(
          <div
            ref={dropdownRef}
            className="fixed w-48 bg-white/95 backdrop-blur-sm rounded-lg shadow-lg border border-white/20 z-[9999]"
            style={{
              top: `${buttonPosition.top}px`,
              left: `${buttonPosition.left}px`,
            }}
          >
            <div className="py-2">
              <Link
                href="/about"
                className="block px-4 py-3 text-sm text-zinc-800 hover:bg-gray-50 hover:text-black transition-colors duration-200 urw-bold"
                onClick={() => setIsAboutDropdownOpen(false)}
              >
                Our Story
              </Link>
              <Link
                href="/meet-the-team"
                className="block px-4 py-3 text-sm text-zinc-800 hover:bg-gray-50 hover:text-black transition-colors duration-200 urw-bold"
                onClick={() => setIsAboutDropdownOpen(false)}
              >
                Meet the Team
              </Link>
              <Link
                href="/media"
                className="block px-4 py-3 text-sm text-zinc-800 hover:bg-gray-50 hover:text-black transition-colors duration-200 urw-bold"
                onClick={() => setIsAboutDropdownOpen(false)}
              >
                Media
              </Link>
            </div>
          </div>,
          document.body
        )}
      {isResourcesDropdownOpen &&
        createPortal(
          <div
            ref={resourcesDropdownRef}
            className="fixed w-48 bg-white/95 backdrop-blur-sm rounded-lg shadow-lg border border-white/20 z-[9999]"
            style={{
              top: `${resourcesButtonPosition.top}px`,
              left: `${resourcesButtonPosition.left}px`,
            }}
          >
            <div className="py-2">
              <Link
                href="/how-we-build"
                className="block px-4 py-3 text-sm text-zinc-800 hover:bg-gray-50 hover:text-black transition-colors duration-200 urw-bold"
                onClick={() => setIsResourcesDropdownOpen(false)}
              >
                How We Build
              </Link>
              <Link
                href="/sell-your-land"
                className="block px-4 py-3 text-sm text-zinc-800 hover:bg-gray-50 hover:text-black transition-colors duration-200 urw-bold"
                onClick={() => setIsResourcesDropdownOpen(false)}
              >
                Sell Your Land
              </Link>
              <Link
                href="/blogs"
                className="block px-4 py-3 text-sm text-zinc-800 hover:bg-gray-50 hover:text-black transition-colors duration-200 urw-bold"
                onClick={() => setIsResourcesDropdownOpen(false)}
              >
                Blogs
              </Link>
              <div
                className="relative group"
                onMouseEnter={handleNestedDropdownEnter}
                onMouseLeave={handleNestedDropdownLeave}
              >
                <div className="block px-4 py-3 text-sm text-zinc-800 hover:bg-gray-50 hover:text-black transition-colors duration-200 urw-bold cursor-pointer">
                  3D Walkthrough
                </div>
                {isNestedDropdownOpen && (
                  <div
                    className="absolute left-full top-0 ml-1 w-40 bg-white/95 backdrop-blur-sm rounded-lg shadow-lg border border-white/20 z-[10000]"
                    onMouseEnter={handleNestedDropdownEnter}
                    onMouseLeave={handleNestedDropdownLeave}
                  >
                    <div className="py-2">
                      <Link
                        href="https://my.matterport.com/show/?m=yVPBMRAT1pq"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block px-4 py-3 text-sm text-zinc-800 hover:bg-gray-50 hover:text-black transition-colors duration-200 urw-bold"
                        onClick={() => {
                          setIsResourcesDropdownOpen(false);
                          setIsNestedDropdownOpen(false);
                        }}
                      >
                        2 Bed Unit
                      </Link>
                      <Link
                        href="https://my.matterport.com/show/?m=anh1aChEsKx"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block px-4 py-3 text-sm text-zinc-800 hover:bg-gray-50 hover:text-black transition-colors duration-200 urw-bold"
                        onClick={() => {
                          setIsResourcesDropdownOpen(false);
                          setIsNestedDropdownOpen(false);
                        }}
                      >
                        3 Bed Unit
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>,
          document.body
        )}
    </>
  );
}
