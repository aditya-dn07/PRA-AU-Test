import { useHeaderSettings } from "@/components/HeaderSettingsProvider";
import React, { useState, useMemo, useEffect, useCallback, useId } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { getHeaderSettings, type NavigationLink, type SidebarNavigationLink, type SidebarSettings } from '@/lib/header-settings';
import { getSanityImageUrl } from '@/lib/sanity-image';
import { getNewZealandWalkthroughLabel } from '@/lib/walkthroughs';

const SLIDESHOW_INTERVAL_MS = 4000;
const EMPTY_NAV_LINKS: SidebarNavigationLink[] = [];

const Sidebar = ({ headerLinks = [], onNavigate }: { headerLinks?: NavigationLink[]; onNavigate?: () => void }) => {
  const menuId = useId();
  const [expandedLink, setExpandedLink] = useState<number | null>(null);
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
    <div className="flex min-h-dvh bg-[#8C7368]">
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
      <div className="flex w-full flex-col justify-between px-6 pb-8 pt-24 sm:px-8 md:mt-16 md:w-1/2 md:pt-8">
        {/* Navigation Links */}
        <div className="flex-1 flex flex-col justify-center">
          <nav className="space-y-5" aria-label="Sidebar navigation">
            {navigationLinks.map((link, index) => {
              const dropdown = headerLinks.find((headerLink) => headerLink.hasDropdown && (
                headerLink.url === link.url ||
                (!headerLink.url && headerLink.label.toLowerCase().replace(/ us$/, "") === link.label.toLowerCase())
              ))?.dropdownItems;
              const expanded = expandedLink === index;
              const panelId = `${menuId}-${index}`;
              const activateImage = () => {
                setHoveredLinkIndex(index);
                setLastHoveredLinkIndex(index);
              };
              return (
                <div key={`link-${index}`} onMouseEnter={activateImage} onMouseLeave={() => setHoveredLinkIndex(null)}>
                  <div className="flex items-center gap-2">
                    <Link
                      href={link.url}
                      target={link.isExternal ? "_blank" : undefined}
                      rel={link.isExternal ? "noopener noreferrer" : undefined}
                      className="block min-w-0 wrap-break-word text-3xl font-light text-white urw-bold transition-colors hover:text-gray-200 sm:text-4xl md:text-5xl xl:text-6xl"
                      onNavigate={onNavigate}
                    >
                      {link.label}
                    </Link>
                    {dropdown?.length ? (
                      <button
                        type="button"
                        className="grid size-11 shrink-0 place-items-center rounded-full text-white focus-visible:outline-2 focus-visible:outline-white"
                        aria-label={`${link.label} links`}
                        aria-expanded={expanded}
                        aria-controls={panelId}
                        onClick={() => setExpandedLink(expanded ? null : index)}
                      >
                        <svg aria-hidden="true" viewBox="0 0 20 20" className={`size-5 transition-transform ${expanded ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="m5 8 5 5 5-5" />
                        </svg>
                      </button>
                    ) : null}
                  </div>
                  {dropdown?.length ? (
                    <ul id={panelId} hidden={!expanded} className="mt-2 border-l border-white/50 pl-3 text-base text-white">
                      {dropdown.map((item) => (
                        <li key={item.label}>
                          {item.hasSubDropdown && item.subDropdownItems?.length ? (
                            <details>
                              <summary className="min-h-11 cursor-pointer py-3">{item.label}</summary>
                              <ul className="border-l border-white/50 pl-3">
                                {item.subDropdownItems.map((subItem) => (
                                  <li key={subItem.url}>
                                    <Link href={subItem.url} target={subItem.isExternal ? "_blank" : undefined}
                                      rel={subItem.isExternal ? "noopener noreferrer" : undefined}
                                      className="block min-h-11 py-3 hover:underline" onNavigate={onNavigate}>
                                      {getNewZealandWalkthroughLabel(subItem.url) ?? subItem.label}
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            </details>
                          ) : (
                            <Link href={item.url} target={item.isExternal ? "_blank" : undefined}
                              rel={item.isExternal ? "noopener noreferrer" : undefined}
                              className="block min-h-11 py-3 hover:underline" onNavigate={onNavigate}>
                              {item.label}
                            </Link>
                          )}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              );
            })}
          </nav>
        </div>

        {/* Contact Us Link */}
        <div className="mt-auto pt-6">
          <Link
            href={contactLink.url || "/contact-us"}
            target={contactLink.isExternal ? "_blank" : undefined}
            rel={contactLink.isExternal ? "noopener noreferrer" : undefined}
            onNavigate={onNavigate}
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
