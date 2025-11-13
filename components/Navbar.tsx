"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";
import Sidebar from "./Sidebar";

export default function Navbar() {
  const [isAboutDropdownOpen, setIsAboutDropdownOpen] = useState(false);
  const [isResourcesDropdownOpen, setIsResourcesDropdownOpen] = useState(false);
  const [is3DWalkthroughOpen, setIs3DWalkthroughOpen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const [aboutDropdownTimeout, setAboutDropdownTimeout] = useState<NodeJS.Timeout | null>(null);
  const [resourcesDropdownTimeout, setResourcesDropdownTimeout] = useState<NodeJS.Timeout | null>(null);
  const [walkthroughTimeout, setWalkthroughTimeout] = useState<NodeJS.Timeout | null>(null);

  const handleAboutMouseEnter = () => {
    if (aboutDropdownTimeout) {
      clearTimeout(aboutDropdownTimeout);
      setAboutDropdownTimeout(null);
    }
    setIsAboutDropdownOpen(true);
  };

  const handleAboutMouseLeave = () => {
    const timeout = setTimeout(() => {
      setIsAboutDropdownOpen(false);
    }, 150); // Small delay to allow moving to dropdown
    setAboutDropdownTimeout(timeout);
  };

  const handleResourcesMouseEnter = () => {
    if (resourcesDropdownTimeout) {
      clearTimeout(resourcesDropdownTimeout);
      setResourcesDropdownTimeout(null);
    }
    setIsResourcesDropdownOpen(true);
  };

  const handleResourcesMouseLeave = () => {
    const timeout = setTimeout(() => {
      setIsResourcesDropdownOpen(false);
      setIs3DWalkthroughOpen(false); // Close nested dropdown too
    }, 150);
    setResourcesDropdownTimeout(timeout);
  };

  const handleWalkthroughMouseEnter = () => {
    if (walkthroughTimeout) {
      clearTimeout(walkthroughTimeout);
      setWalkthroughTimeout(null);
    }
    setIs3DWalkthroughOpen(true);
  };

  const handleWalkthroughMouseLeave = () => {
    const timeout = setTimeout(() => {
      setIs3DWalkthroughOpen(false);
    }, 150);
    setWalkthroughTimeout(timeout);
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

  // Cleanup timeouts on unmount
  useEffect(() => {
    return () => {
      if (aboutDropdownTimeout) {
        clearTimeout(aboutDropdownTimeout);
      }
      if (resourcesDropdownTimeout) {
        clearTimeout(resourcesDropdownTimeout);
      }
      if (walkthroughTimeout) {
        clearTimeout(walkthroughTimeout);
      }
    };
  }, [aboutDropdownTimeout, resourcesDropdownTimeout, walkthroughTimeout]);

  // Prevent body scroll when sidebar is open
  useEffect(() => {
    if (isSidebarOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isSidebarOpen]);

  return (
    <>
      {/* Sidebar Overlay */}
      {isSidebarOpen && (
        <div 
          className={`fixed inset-0 bg-black/50 z-[9998] transition-opacity duration-500 ${
            isAnimating ? 'opacity-100' : 'opacity-0'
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
                ? 'w-screen h-screen rounded-none' 
                : 'w-0 h-0 rounded-full'
            }`}
            style={{
              transform: isAnimating 
                ? 'translateX(-50%) translateY(0%)' 
                : 'translateX(-50%) translateY(-50%)',
              transformOrigin: 'center top'
            }}
          />
          
          {/* Sidebar Content */}
          <div 
            className={`absolute inset-0 transition-opacity duration-500 ${
              isAnimating ? 'opacity-100' : 'opacity-0'
            }`}
            style={{
              transitionDelay: isAnimating ? '400ms' : '0ms'
            }}
          >
            <div className={`transition-transform duration-500 ${
              isAnimating ? 'translate-y-0' : '-translate-y-full'
            }`}>
              <Sidebar />
            </div>
          </div>
          
          {/* Close button */}
          <button
            onClick={handleSidebarToggle}
            className={`absolute top-4 right-4 text-white hover:text-gray-300 transition-all duration-300 z-[10000] ${
              isAnimating ? 'opacity-100 scale-100' : 'opacity-0 scale-75'
            }`}
            style={{
              transitionDelay: isAnimating ? '600ms' : '0ms'
            }}
          >
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      )}

    <nav className="bg-white border-b border-gray-200">
      <div className="w-full px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center">
            <Link href="/" className="flex items-center space-x-3">
              <Image
                src="/main-logo-black.png"
                alt="PRA Developments Logo"
                width={400}
                height={400}
                className="h-5 md:h-14 w-auto"
              />
            </Link>
          </div>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/" className="group relative overflow-hidden text-black font-bold tracking-widest text-xs uppercase">
              <span className="block transition-transform duration-300 group-hover:-translate-y-full">
                HOME
              </span>
              <span className="block absolute inset-0 transition-transform duration-300 translate-y-full group-hover:translate-y-0">
                HOME
              </span>
            </Link>
            {/* About Us Dropdown */}
            <div 
              className="relative"
              onMouseEnter={handleAboutMouseEnter}
              onMouseLeave={handleAboutMouseLeave}
            >
              <div className="group relative overflow-hidden text-black font-bold tracking-widest text-xs uppercase cursor-pointer">
                <span className="block transition-transform duration-300 group-hover:-translate-y-full">
                  ABOUT US
                </span>
                <span className="block absolute inset-0 transition-transform duration-300 translate-y-full group-hover:translate-y-0">
                  ABOUT US
                </span>
              </div>
              
              {/* Dropdown Menu */}
              {isAboutDropdownOpen && (
                <div 
                  className="absolute top-full left-0 mt-2 w-48 bg-white border border-gray-200 rounded-lg shadow-lg z-50 urw-bold"
                  onMouseEnter={handleAboutMouseEnter}
                  onMouseLeave={handleAboutMouseLeave}
                >
                  <div className="py-2">
                    <Link 
                      href="/about" 
                      className="block px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 hover:text-black transition-colors duration-200"
                    >
                      Our Story
                    </Link>
                    <Link 
                      href="/meet-the-team" 
                      className="block px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 hover:text-black transition-colors duration-200"
                    >
                      Meet the Team
                    </Link>
                    <Link 
                      href="/media" 
                      className="block px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 hover:text-black transition-colors duration-200"
                    >
                      Media
                    </Link>
                  </div>
                </div>
              )}
            </div>
            <Link href="/properties" className="group relative overflow-hidden text-black font-bold tracking-widest text-xs uppercase">
              <span className="block transition-transform duration-300 group-hover:-translate-y-full">
                PROPERTIES
              </span>
              <span className="block absolute inset-0 transition-transform duration-300 translate-y-full group-hover:translate-y-0">
                PROPERTIES
              </span>
            </Link>
            <Link href="/portfolio" className="group relative overflow-hidden text-black font-bold tracking-widest text-xs uppercase">
              <span className="block transition-transform duration-300 group-hover:-translate-y-full">
                PORTFOLIO
              </span>
              <span className="block absolute inset-0 transition-transform duration-300 translate-y-full group-hover:translate-y-0">
                PORTFOLIO
              </span>
            </Link>
            <Link href="/work-with-us" className="group relative overflow-hidden text-black font-bold tracking-widest text-xs uppercase">
              <span className="block transition-transform duration-300 group-hover:-translate-y-full">
                WORK WITH US
              </span>
              <span className="block absolute inset-0 transition-transform duration-300 translate-y-full group-hover:translate-y-0">
                WORK WITH US
              </span>
            </Link>
            {/* Resources Dropdown */}
            <div 
              className="relative"
              onMouseEnter={handleResourcesMouseEnter}
              onMouseLeave={handleResourcesMouseLeave}
            >
              <Link 
                href="/resources" 
                className="group relative overflow-hidden text-black font-bold tracking-widest text-xs uppercase cursor-pointer block"
              >
                <span className="block transition-transform duration-300 group-hover:-translate-y-full">
                  RESOURCES
                </span>
                <span className="block absolute inset-0 transition-transform duration-300 translate-y-full group-hover:translate-y-0">
                  RESOURCES
                </span>
              </Link>
              
              {/* Resources Dropdown Menu */}
              {isResourcesDropdownOpen && (
                <div 
                  className="absolute top-full left-0 mt-2 w-48 bg-white border border-gray-200 rounded-lg shadow-lg z-50 urw-bold"
                  onMouseEnter={handleResourcesMouseEnter}
                  onMouseLeave={handleResourcesMouseLeave}
                >
                  <div className="py-2">
                    <Link 
                      href="/how-we-build" 
                      className="block px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 hover:text-black transition-colors duration-200"
                    >
                      How We Build
                    </Link>
                    <Link 
                      href="/sell-your-land" 
                      className="block px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 hover:text-black transition-colors duration-200"
                    >
                      Sell Your Land
                    </Link>
                    <Link 
                      href="/blogs" 
                      className="block px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 hover:text-black transition-colors duration-200"
                    >
                      Blogs
                    </Link>
                    {/* 3D Walkthrough with nested dropdown */}
                    <div 
                      className="relative"
                      onMouseEnter={handleWalkthroughMouseEnter}
                      onMouseLeave={handleWalkthroughMouseLeave}
                    >
                      <div className="block px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 hover:text-black transition-colors duration-200 cursor-pointer">
                        3D Walkthrough
                        <svg className="inline-block ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </div>
                      
                      {/* Nested Dropdown for 3D Walkthrough */}
                      {is3DWalkthroughOpen && (
                        <div 
                          className="absolute top-0 left-full ml-1 w-40 bg-white border border-gray-200 rounded-lg shadow-lg z-50"
                          onMouseEnter={handleWalkthroughMouseEnter}
                          onMouseLeave={handleWalkthroughMouseLeave}
                        >
                          <div className="py-2">
                            <Link 
                              href="https://my.matterport.com/show/?m=yVPBMRAT1pq" 
                              target="_blank"
                              rel="noopener noreferrer"
                              className="block px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 hover:text-black transition-colors duration-200"
                            >
                              2 Bed Unit
                            </Link>
                            <Link 
                              href="https://my.matterport.com/show/?m=anh1aChEsKx" 
                              target="_blank"
                              rel="noopener noreferrer"
                              className="block px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 hover:text-black transition-colors duration-200"
                            >
                              3 Bed Unit
                            </Link>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right Side - Call Us Button and Hamburger */}
          <div className="flex items-center space-x-4">
            {/* Call Us Button */}
            <button
              onClick={() => window.open('tel:+64272696357', '_self')}
              className="hidden bg-yellow-400 text-black px-6 py-3 rounded-full text-xs uppercase transition-colors duration-200 md:flex items-center space-x-2 group tracking-[0.2em]">
              <span>CALL US</span>
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" className="w-4 h-4 text-black group-hover:text-white transition-all duration-300 group-hover:translate-x-2 group-hover:opacity-0 group-hover:animate-[slideIn_0.3s_ease-in-out_0.3s_forwards]">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
              </svg>
            </button>

            {/* Hamburger Menu */}
            <button 
              onClick={handleSidebarToggle}
              className="text-black hover:text-gray-600 transition-colors"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </nav>
    </>
  );
}
