import React, { useState, useMemo, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { getHeaderSettings, SidebarSettings } from '@/lib/header-settings';
import { getSanityImageUrl } from '@/lib/sanity-image';

const Sidebar = () => {
  const [sidebarSettings, setSidebarSettings] = useState<SidebarSettings | null>(null);
  const [hoveredLinkIndex, setHoveredLinkIndex] = useState<number | null>(null);
  const [lastHoveredLinkIndex, setLastHoveredLinkIndex] = useState<number | null>(null);

  // Fetch header settings on mount to get sidebar data
  useEffect(() => {
    const fetchSidebarSettings = async () => {
      try {
        const headerSettings = await getHeaderSettings();
        if (headerSettings?.sidebar) {
          setSidebarSettings(headerSettings.sidebar);
        }
      } catch (error) {
        console.error("Failed to fetch sidebar settings:", error);
      }
    };
    fetchSidebarSettings();
  }, []);

  // Fallback values (current hardcoded data)
  const defaultSettings: SidebarSettings = useMemo(
    () => ({
      logo: undefined,
      logoAlt: "PRA Developments Logo",
      navigationLinks: [
        {
          label: "HOME",
          url: "/",
          isExternal: false,
        },
        {
          label: "ABOUT",
          url: "/about",
          isExternal: false,
        },
        {
          label: "PROPERTIES",
          url: "/properties",
          isExternal: false,
        },
        {
          label: "PORTFOLIO",
          url: "/portfolio",
          isExternal: false,
        },
        {
          label: "RESOURCES",
          url: "/resources",
          isExternal: false,
        },
        {
          label: "AUSTRALIA",
          url: "https://pradevelopments.com.au/",
          isExternal: true,
        },
      ],
      contactLink: {
        label: "Contact Us",
        url: "/contact-us",
        isExternal: false,
      },
    }),
    []
  );

  const settings = sidebarSettings || defaultSettings;
  const logoUrl = settings.logo?.asset
    ? getSanityImageUrl(settings.logo)
    : "/main-logo-white.png";
  const logoAlt = settings.logoAlt || "PRA Developments Logo";
  const navigationLinks = settings.navigationLinks || [];
  const contactLink = settings.contactLink || {
    label: "Contact Us",
    url: "/contact-us",
    isExternal: false,
  };

  // Helper function to get hover image URL
  const getHoverImageUrl = (link: typeof navigationLinks[0]): string | null => {
    if (link.hoverImage?.asset) {
      return getSanityImageUrl(link.hoverImage);
    }
    // Fallback to old pattern if no hover image is set
    const linkKey = link.label.toLowerCase().replace(/\s+/g, '-');
    return `/sidebar/${linkKey}.webp`;
  };

  return (
    <div className="flex h-screen bg-[#8C7368]">
      {/* Logo Section - Centered across entire width */}
      <div className="absolute top-8 left-1/2 transform -translate-x-1/2 z-10">
        <Image
          src={logoUrl}
          alt={logoAlt}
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
            {navigationLinks.map((link, index) => (
              <Link
                key={`link-${index}`}
                href={link.url}
                target={link.isExternal ? "_blank" : undefined}
                rel={link.isExternal ? "noopener noreferrer" : undefined}
                className="block text-white text-4xl md:text-6xl font-light hover:text-gray-200 transition-colors urw-bold"
                onMouseEnter={() => {
                  setHoveredLinkIndex(index);
                  setLastHoveredLinkIndex(index);
                }}
                onMouseLeave={() => setHoveredLinkIndex(null)}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        {/* Contact Us Link */}
        <div className="mt-auto">
          <Link
            href={contactLink.url || "/contact-us"}
            target={contactLink.isExternal ? "_blank" : undefined}
            rel={contactLink.isExternal ? "noopener noreferrer" : undefined}
            className="text-white text-lg md:text-2xl font-light hover:text-gray-200 transition-colors urw-bold"
          >
            {contactLink.label}
          </Link>
        </div>
      </div>

      {/* Right Side - Dynamic Image Display */}
      <div className="w-1/2 hidden md:flex items-end justify-center p-8">
        <div className="relative">
          {(hoveredLinkIndex !== null || lastHoveredLinkIndex !== null) ? (() => {
            const activeIndex = hoveredLinkIndex !== null ? hoveredLinkIndex : lastHoveredLinkIndex;
            const activeLink = activeIndex !== null ? navigationLinks[activeIndex] : null;
            const imageUrl = activeLink ? getHoverImageUrl(activeLink) : null;
            
            if (imageUrl) {
              return (
                <div className="w-[400px] h-[600px] rounded-t-full overflow-hidden relative transition-all duration-500 ease-out transform translate-y-0">
                  <Image
                    src={imageUrl}
                    alt={`${activeLink?.label || ''} image`}
                    fill
                    className="object-cover"
                    onError={(e) => {
                      // Fallback if image doesn't exist
                      const target = e.target as HTMLImageElement;
                      target.style.display = 'none';
                    }}
                  />
                </div>
              );
            }
            return null;
          })() : (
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
