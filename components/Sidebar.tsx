import { useHeaderSettings } from "@/components/HeaderSettingsProvider";
import React, { useState, useMemo, useEffect, useCallback } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { getHeaderSettings, SidebarSettings } from '@/lib/header-settings';
import { getSanityImageUrl } from '@/lib/sanity-image';

const SLIDESHOW_INTERVAL_MS = 4000;
const EMPTY_NAV_LINKS: any[] = [];

const Sidebar = () => {
  const initialHeaderSettings = useHeaderSettings();
  const [sidebarSettings, setSidebarSettings] = useState<SidebarSettings | null>(initialHeaderSettings?.sidebar ?? null);
  const [hoveredLinkIndex, setHoveredLinkIndex] = useState<number | null>(null);
  const [lastHoveredLinkIndex, setLastHoveredLinkIndex] = useState<number | null>(null);
  const [slideshowIndex, setSlideshowIndex] = useState(0);

  // Fetch header settings on mount to get sidebar data
  useEffect(() => {
    if (initialHeaderSettings !== undefined) {
      setSidebarSettings(initialHeaderSettings?.sidebar ?? null);
      return;
    }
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
  }, [initialHeaderSettings]);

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
  const navigationLinks = settings.navigationLinks || EMPTY_NAV_LINKS;
  const contactLink = settings.contactLink || {
    label: "Contact Us",
    url: "/contact-us",
    isExternal: false,
  };

  // Helper function to get hover image URL
  const getHoverImageUrl = useCallback((link: (typeof navigationLinks)[0]): string | null => {
    if (link.hoverImage?.asset) {
      return getSanityImageUrl(link.hoverImage);
    }
    // Fallback to old pattern if no hover image is set
    const linkKey = link.label.toLowerCase().replace(/\s+/g, "-");
    return `/sidebar/${linkKey}.webp`;
  }, []);

  // Build list of all menu image URLs for slideshow (when no link is hovered)
  const slideshowImageUrls = useMemo(() => {
    return navigationLinks
      .map((link) => getHoverImageUrl(link))
      .filter((url): url is string => url != null);
  }, [navigationLinks, getHoverImageUrl]);

  // Auto-rotate slideshow when no link is hovered
  useEffect(() => {
    const isSlideshowActive =
      hoveredLinkIndex === null && lastHoveredLinkIndex === null;
    if (!isSlideshowActive || slideshowImageUrls.length === 0) return;
    const interval = setInterval(() => {
      setSlideshowIndex((prev) => (prev + 1) % slideshowImageUrls.length);
    }, SLIDESHOW_INTERVAL_MS);
    return () => clearInterval(interval);
  }, [hoveredLinkIndex, lastHoveredLinkIndex, slideshowImageUrls.length]);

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

      {/* Right Side - Dynamic Image Display (hover image or slideshow) */}
      <div className="w-1/2 hidden md:flex items-end justify-center p-8">
        <div className="relative w-[400px] h-[600px]">
          {(() => {
            const showHover =
              hoveredLinkIndex !== null || lastHoveredLinkIndex !== null;
            const activeIndex =
              hoveredLinkIndex !== null ? hoveredLinkIndex : lastHoveredLinkIndex;
            const activeLink =
              activeIndex !== null ? navigationLinks[activeIndex] : null;
            const hoverImageUrl = activeLink
              ? getHoverImageUrl(activeLink)
              : null;
            const showSlideshow =
              !showHover &&
              slideshowImageUrls.length > 0 &&
              slideshowImageUrls[slideshowIndex];

            if (showHover && hoverImageUrl) {
              return (
                <div
                  key={`hover-${activeIndex}`}
                  className="absolute inset-0 w-full h-full rounded-t-full overflow-hidden transition-opacity duration-500 ease-out"
                >
                  <Image
                    src={hoverImageUrl}
                    alt={`${activeLink?.label ?? ""} image`}
                    fill
                    className="object-cover"
                    sizes="400px"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.style.display = "none";
                    }}
                  />
                </div>
              );
            }
            if (showSlideshow) {
              return (
                <div
                  key={`slideshow-${slideshowIndex}`}
                  className="absolute inset-0 w-full h-full rounded-t-full overflow-hidden transition-opacity duration-500 ease-out"
                >
                  <Image
                    src={showSlideshow}
                    alt=""
                    fill
                    className="object-cover"
                    sizes="400px"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.style.display = "none";
                    }}
                  />
                </div>
              );
            }
            return (
              <div className="absolute inset-0 w-full h-full rounded-t-full bg-zinc-200 flex items-center justify-center transition-opacity duration-500">
                <span className="text-zinc-500 text-xs text-center px-4">
                  Hover over a link
                </span>
              </div>
            );
          })()}
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
