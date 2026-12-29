"use client";
import { useHeaderSettings } from "@/components/HeaderSettingsProvider";
import { useDialog } from "@/lib/use-dialog";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect, useMemo, useRef } from "react";
import Sidebar from "./Sidebar";
import {
  getHeaderSettings,
  HeaderSettingsData,
  NavigationLink,
  DropdownItem,
  SubDropdownItem,
} from "@/lib/header-settings";
import { getNewZealandWalkthroughLabel } from "@/lib/walkthroughs";
import { AU_GENERAL_ENQUIRY_PHONE, australianTelHref, publishedAustralianPhone } from "@/lib/link-url";
import { getSanityImageUrl } from "@/lib/sanity-image";

export default function Navbar({ overHero = false }: { overHero?: boolean } = {}) {
  const initialHeaderSettings = useHeaderSettings();
  const [headerSettings, setHeaderSettings] =
    useState<HeaderSettingsData | null>(initialHeaderSettings ?? null);
  const [openDropdowns, setOpenDropdowns] = useState<{
    [key: number]: boolean;
  }>({});
  const [openSubDropdowns, setOpenSubDropdowns] = useState<{
    [key: string]: boolean;
  }>({});
  const dropdownTimeouts = useRef<Partial<Record<string, ReturnType<typeof setTimeout>>>>({});
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);

  // Standalone usage can fetch; the app supplies settings from the server.
  useEffect(() => {
    if (initialHeaderSettings !== undefined) {
      setHeaderSettings(initialHeaderSettings);
      return;
    }
    const fetchHeaderSettings = async () => {
      try {
        const settings = await getHeaderSettings();
        setHeaderSettings(settings);
      } catch (error) {
        console.error("Failed to fetch header settings:", error);
      }
    };
    fetchHeaderSettings();
  }, [initialHeaderSettings]);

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
              label: "FAQs",
              url: "/faqs",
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

  const settings = headerSettings || defaultSettings;
  const logoUrl = settings.logo?.asset
    ? getSanityImageUrl(settings.logo)
    : "/main-logo-black.png";
  const logoAlt = settings.logoAlt || "PRA Developments Logo";
  const links = settings.navigationLinks?.length ? settings.navigationLinks : defaultSettings.navigationLinks ?? [];
  const hasContact = links.some((link) => link.url === "/contact-us" ||
    link.dropdownItems?.some((item) => item.url === "/contact-us"));
  const navigationLinks = hasContact ? links : links.map((link) => link.url === "/resources" && link.hasDropdown ? {
    ...link,
    dropdownItems: [
      ...(link.dropdownItems ?? []),
      { label: "Contact Us", url: "/contact-us", isExternal: false, hasSubDropdown: false },
    ],
  } : link);
  const callUsButton = settings.callUsButton || {
    enabled: true,
    actionType: "redirect" as const,
    label: "Contact Us",
    url: "/contact-us",
  };

  const callHref = australianTelHref(publishedAustralianPhone(callUsButton.phoneNumber ||
    (callUsButton.url?.startsWith("tel:") ? callUsButton.url : undefined)))
    || australianTelHref(AU_GENERAL_ENQUIRY_PHONE);

  // Dynamic dropdown handlers
  const handleDropdownMouseEnter = (index: number) => {
    const key = `dropdown-${index}`;
    clearTimeout(dropdownTimeouts.current[key]);
    delete dropdownTimeouts.current[key];
    setOpenDropdowns((prev) => ({ ...prev, [index]: true }));
  };

  const handleDropdownMouseLeave = (index: number) => {
    const key = `dropdown-${index}`;
    clearTimeout(dropdownTimeouts.current[key]);
    dropdownTimeouts.current[key] = setTimeout(() => {
      delete dropdownTimeouts.current[key];
      setOpenDropdowns((prev) => {
        const newState = { ...prev };
        delete newState[index];
        return newState;
      });
      setOpenSubDropdowns((prev) => {
        const newState = { ...prev };
        Object.keys(newState).forEach((k) => {
          if (k.startsWith(`${index}-`)) {
            delete newState[k];
          }
        });
        return newState;
      });
    }, 150);
  };

  const handleSubDropdownMouseEnter = (
    parentIndex: number,
    itemIndex: number
  ) => {
    const key = `${parentIndex}-${itemIndex}`;
    const timeoutKey = `subdropdown-${key}`;
    clearTimeout(dropdownTimeouts.current[timeoutKey]);
    delete dropdownTimeouts.current[timeoutKey];
    setOpenSubDropdowns((prev) => ({ ...prev, [key]: true }));
  };

  const handleSubDropdownMouseLeave = (
    parentIndex: number,
    itemIndex: number
  ) => {
    const key = `${parentIndex}-${itemIndex}`;
    const timeoutKey = `subdropdown-${key}`;
    clearTimeout(dropdownTimeouts.current[timeoutKey]);
    dropdownTimeouts.current[timeoutKey] = setTimeout(() => {
      delete dropdownTimeouts.current[timeoutKey];
      setOpenSubDropdowns((prev) => {
        const newState = { ...prev };
        delete newState[key];
        return newState;
      });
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
      Object.values(timeouts).forEach((timeout) => clearTimeout(timeout));
    };
  }, []);



  const menuDialog = useDialog(isSidebarOpen, handleSidebarToggle);
  const navLinkClass = `group relative block overflow-hidden uppercase ${overHero
    ? "urw-bold text-sm tracking-wide text-white"
    : "text-xs font-bold tracking-widest text-black"}`;
  const dropdownPanelClass = "rounded-lg bg-white/95 py-2 shadow-lg";
  const dropdownItemClass = "block px-4 py-3 text-sm leading-5 text-zinc-800 transition-colors duration-200 hover:bg-zinc-50 hover:text-black";

  const renderNavLink = (link: NavigationLink, index: number) => {
    if (
      link.hasDropdown &&
      link.dropdownItems &&
      link.dropdownItems.length > 0
    ) {
      return (
        <div
          key={index}
          className="relative"
          onMouseEnter={() => handleDropdownMouseEnter(index)}
          onMouseLeave={() => handleDropdownMouseLeave(index)}
          onFocus={() => handleDropdownMouseEnter(index)}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) handleDropdownMouseLeave(index);
          }}
          onKeyDown={(event) => {
            if (event.key !== "Escape") return;
            event.preventDefault();
            event.currentTarget.querySelector<HTMLElement>("[data-nav-trigger]")?.focus();
            setOpenDropdowns({});
            setOpenSubDropdowns({});
          }}
        >
          {link.url ? (
            <Link
              href={link.url}
              data-nav-trigger
              aria-expanded={!!openDropdowns[index]}
              className={`${navLinkClass} cursor-pointer`}
            >
              <span className="block transition-transform duration-300 group-hover:-translate-y-full">
                {link.label}
              </span>
              <span aria-hidden="true" className="block absolute inset-0 transition-transform duration-300 translate-y-full group-hover:translate-y-0">
                {link.label}
              </span>
            </Link>
          ) : (
            <button className={`${navLinkClass} cursor-pointer`} type="button" data-nav-trigger aria-expanded={!!openDropdowns[index]} onFocus={() => handleDropdownMouseEnter(index)} onClick={() => handleDropdownMouseEnter(index)}>
              <span className="block transition-transform duration-300 group-hover:-translate-y-full">
                {link.label}
              </span>
              <span aria-hidden="true" className="block absolute inset-0 transition-transform duration-300 translate-y-full group-hover:translate-y-0">
                {link.label}
              </span>
            </button>
          )}

          {openDropdowns[index] && (
            <div className="absolute top-full left-0 z-50 w-48 pt-2 urw-bold">
              <div className={dropdownPanelClass}>
                {link.dropdownItems!.map(
                  (item: DropdownItem, itemIndex: number) => {
                    if (
                      item.hasSubDropdown &&
                      item.subDropdownItems &&
                      item.subDropdownItems.length > 0
                    ) {
                      const subKey = `${index}-${itemIndex}`;
                      return (
                        <div
                          key={itemIndex}
                          className="relative"
                          onMouseEnter={() =>
                            handleSubDropdownMouseEnter(index, itemIndex)
                          }
                          onMouseLeave={() =>
                            handleSubDropdownMouseLeave(index, itemIndex)
                          }
                          onFocus={() => handleSubDropdownMouseEnter(index, itemIndex)}
                          onBlur={(event) => {
                            if (!event.currentTarget.contains(event.relatedTarget)) {
                              handleSubDropdownMouseLeave(index, itemIndex);
                            }
                          }}
                        >
                          <button className={`${dropdownItemClass} w-full cursor-pointer text-left`} type="button" aria-expanded={!!openSubDropdowns[subKey]} onClick={() => handleSubDropdownMouseEnter(index, itemIndex)}>
                            {item.label}
                          </button>

                          {openSubDropdowns[subKey] && (
                            <div className="absolute top-0 right-full z-50 pr-1 min-[1440px]:right-auto min-[1440px]:left-full min-[1440px]:pr-0 min-[1440px]:pl-1">
                              <div className={`${dropdownPanelClass} w-48`}>
                                {item.subDropdownItems!.map(
                                  (
                                    subItem: SubDropdownItem,
                                    subIndex: number
                                  ) => (
                                    <Link
                                      key={subIndex}
                                      href={subItem.url ?? "#"}
                                      target={
                                        subItem.isExternal
                                          ? "_blank"
                                          : undefined
                                      }
                                      rel={
                                        subItem.isExternal
                                          ? "noopener noreferrer"
                                          : undefined
                                      }
                                      className={dropdownItemClass}
                                    >
                                      {getNewZealandWalkthroughLabel(subItem.url) ?? subItem.label}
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
                        href={item.url ?? "#"}
                        target={item.isExternal ? "_blank" : undefined}
                        rel={
                          item.isExternal ? "noopener noreferrer" : undefined
                        }
                        className={dropdownItemClass}
                      >
                        {getNewZealandWalkthroughLabel(item.url) ?? item.label}
                      </Link>
                    );
                  }
                )}
              </div>
            </div>
          )}
        </div>
      );
    }

    return (
      <Link
        key={index}
        href={link.url ?? "#"}
        className={navLinkClass}
      >
        <span className="block transition-transform duration-300 group-hover:-translate-y-full">
          {link.label}
        </span>
        <span aria-hidden="true" className="block absolute inset-0 transition-transform duration-300 translate-y-full group-hover:translate-y-0">
          {link.label}
        </span>
      </Link>
    );
  };

  const logo = (
    <Link href="/" className="flex items-center">
      <Image
        src={overHero ? "/main-logo.png" : logoUrl}
        alt={logoAlt}
        width={400}
        height={400}
        className={overHero ? "h-10 w-auto md:h-16" : "h-10 w-auto md:h-14"}
      />
    </Link>
  );

  const navLinks = (
    <div data-nav-links className={`hidden items-center lg:flex ${overHero
      ? "justify-center gap-6 xl:gap-10 2xl:gap-14"
      : "gap-5 xl:gap-8"}`}>
      {navigationLinks.map((link, index) => renderNavLink(link, index))}
    </div>
  );

  const callAction = callUsButton.enabled !== false && (
    <Link href={callHref || "/contact-us"} className={overHero
      ? "group inline-flex min-h-11 items-center gap-2 justify-self-end whitespace-nowrap rounded-full bg-white px-5 text-xs uppercase tracking-[0.2em] text-black urw-bold transition-colors hover:bg-[#ffcb05] lg:min-h-12 lg:px-6"
      : "hidden min-h-11 items-center whitespace-nowrap rounded-full bg-[#ffcb05] px-5 text-xs uppercase tracking-wide text-black urw-bold hover:bg-[#e6b800] md:inline-flex"}>
      {callHref ? "Call Us" : "Contact Us"}
      {overHero && (
        <svg aria-hidden="true" className="size-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
        </svg>
      )}
    </Link>
  );

  const menuButton = (
    <button type="button" aria-label="Open navigation menu" aria-expanded={isSidebarOpen}
      onClick={handleSidebarToggle}
      className={`grid size-11 place-items-center transition-colors ${overHero
        ? "text-white hover:text-zinc-200"
        : "text-black hover:text-gray-600"}`}>
      <svg aria-hidden="true" className="size-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
      </svg>
    </button>
  );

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
              <Sidebar headerLinks={navigationLinks} onNavigate={handleSidebarToggle} />
            </div>
          </div>

          {/* Close button */}
          <button
            aria-label="Close navigation menu"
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

      <nav aria-label="Main navigation" data-hero-navigation={overHero || undefined}
        className={overHero ? "text-white" : "border-b border-gray-200 bg-white"}>
        {overHero ? (
          <>
            <div className="flex justify-center py-5 md:py-8">{logo}</div>
            <div className="border-y border-white/30">
              <div className="grid h-16 grid-cols-[1fr_auto] items-center px-4 sm:px-6 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] lg:px-8">
                {menuButton}
                {navLinks}
                {callAction}
              </div>
            </div>
          </>
        ) : (
          <div className="mx-auto flex h-20 w-full max-w-[100rem] items-center justify-between px-4 sm:px-6 lg:px-8">
            {logo}
            {navLinks}
            <div className="flex items-center gap-4">
              {callAction}
              {menuButton}
            </div>
          </div>
        )}
      </nav>
    </>
  );
}
