import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

const Sidebar = () => {
  const [hoveredLink, setHoveredLink] = useState<string | null>(null);
  const [lastHoveredLink, setLastHoveredLink] = useState<string | null>(null);
  return (
    <div className="flex h-screen bg-[#8C7368]">
      {/* Logo Section - Centered across entire width */}
      <div className="absolute top-8 left-1/2 transform -translate-x-1/2 z-10">
        <Image
          src="/main-logo-white.png"
          alt="PRA Developments Logo"
          width={120}
          height={60}
          className="h-8 md:h-16 w-auto"
        />
      </div>

      {/* Left Sidebar */}
      <div className="w-full md:w-1/2 flex flex-col justify-between p-8 mt-0 md:mt-16">

        {/* Navigation Links */}
        <div className="flex-1 flex flex-col justify-center">
          <nav className="space-y-6">
            <Link 
              href="/" 
              className="block text-white text-4xl md:text-6xl font-light hover:text-gray-200 transition-colors urw-bold"
              onMouseEnter={() => {
                setHoveredLink('home');
                setLastHoveredLink('home');
              }}
              onMouseLeave={() => setHoveredLink(null)}
            >
              HOME
            </Link>
            <Link 
              href="/about" 
              className="block text-white text-4xl md:text-6xl font-light hover:text-gray-200 transition-colors urw-bold"
              onMouseEnter={() => {
                setHoveredLink('about');
                setLastHoveredLink('about');
              }}
              onMouseLeave={() => setHoveredLink(null)}
            >
              ABOUT
            </Link>
            <Link 
              href="/properties" 
              className="block text-white text-4xl md:text-6xl font-light hover:text-gray-200 transition-colors urw-bold"
              onMouseEnter={() => {
                setHoveredLink('properties');
                setLastHoveredLink('properties');
              }}
              onMouseLeave={() => setHoveredLink(null)}
            >
              PROPERTIES
            </Link>
            <Link 
              href="/portfolio" 
              className="block text-white text-4xl md:text-6xl font-light hover:text-gray-200 transition-colors urw-bold"
              onMouseEnter={() => {
                setHoveredLink('portfolio');
                setLastHoveredLink('portfolio');
              }}
              onMouseLeave={() => setHoveredLink(null)}
            >
              PORTFOLIO
            </Link>
            <Link 
              href="/resources" 
              className="block text-white text-4xl md:text-6xl font-light hover:text-gray-200 transition-colors urw-bold"
              onMouseEnter={() => {
                setHoveredLink('resources');
                setLastHoveredLink('resources');
              }}
              onMouseLeave={() => setHoveredLink(null)}
            >
              RESOURCES
            </Link>
            <Link 
              href="https://pradevelopments.com.au/"
              target="_blank"
              rel="noopener noreferrer"
              className="block text-white text-4xl md:text-6xl font-light hover:text-gray-200 transition-colors urw-bold"
              onMouseEnter={() => {
                setHoveredLink('australia');
                setLastHoveredLink('australia');
              }}
              onMouseLeave={() => setHoveredLink(null)}
            >
              AUSTRALIA
            </Link>
          </nav>
        </div>

        {/* Contact Us Link */}
        <div className="mt-auto">
          <Link href="/contact" className="text-white text-lg md:text-2xl font-light hover:text-gray-200 transition-colors urw-bold">
            Contact Us
          </Link>
        </div>
      </div>

      {/* Right Side - Dynamic Image Display */}
      <div className="w-1/2 hidden md:flex items-end justify-center p-8">
        <div className="relative">
          {(hoveredLink || lastHoveredLink) ? (
            <div className="w-[400px] h-[600px] rounded-t-full overflow-hidden relative transition-all duration-500 ease-out transform translate-y-0">
              <Image
                src={`/sidebar/${hoveredLink || lastHoveredLink}.webp`}
                alt={`${hoveredLink || lastHoveredLink} image`}
                fill
                className="object-cover"
              />
            </div>
          ) : (
            <div className="w-32 h-48 rounded-t-full bg-gray-200 flex items-center justify-center transition-all duration-500 ease-out transform translate-y-full">
              <div className="text-gray-500 text-xs text-center px-2">
                Hover over a link
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
