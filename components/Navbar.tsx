"use client";
import { useHeaderSettings } from "@/components/HeaderSettingsProvider";
import { useDialog } from "@/lib/use-dialog";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect, useMemo } from "react";
import Sidebar from "./Sidebar";
import {
  getHeaderSettings,
  HeaderSettingsData,
  NavigationLink,
  DropdownItem,
  SubDropdownItem,
} from "@/lib/header-settings";
import { getSanityImageUrl } from "@/lib/sanity-image";

export default function Navbar() {
  const initialHeaderSettings = useHeaderSettings();
  const [headerSettings, setHeaderSettings] =
    useState<HeaderSettingsData | null>(initialHeaderSettings ?? null);
  const [openDropdowns, setOpenDropdowns] = useState<{
    [key: number]: boolean;
  }>({});
  const [openSubDropdowns, setOpenSubDropdowns] = useState<{
    [key: string]: boolean;
  }>({});
  const [dropdownTimeouts, setDropdownTimeouts] = useState<{
    [key: string]: NodeJS.Timeout | null;
  }>({});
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
  const navigationLinks = settings.navigationLinks || [];
  const callUsButton = settings.callUsButton || {
    enabled: true,
    actionType: "redirect" as const,
    label: "Contact Us",
    url: "/contact-us",
  };

  // Dynamic dropdown handlers
  const handleDropdownMouseEnter = (index: number) => {
    const key = `dropdown-${index}`;
    if (dropdownTimeouts[key]) {
      clearTimeout(dropdownTimeouts[key]!);
      setDropdownTimeouts((prev) => ({ ...prev, [key]: null }));
    }
    setOpenDropdowns((prev) => ({ ...prev, [index]: true }));
  };

  const handleDropdownMouseLeave = (index: number) => {
    const key = `dropdown-${index}`;
    const timeout = setTimeout(() => {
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
    setDropdownTimeouts((prev) => ({ ...prev, [key]: timeout }));
  };

  const handleSubDropdownMouseEnter = (
    parentIndex: number,
    itemIndex: number
  ) => {
    const key = `${parentIndex}-${itemIndex}`;
    const timeoutKey = `subdropdown-${key}`;
    if (dropdownTimeouts[timeoutKey]) {
      clearTimeout(dropdownTimeouts[timeoutKey]!);
      setDropdownTimeouts((prev) => ({ ...prev, [timeoutKey]: null }));
    }
    setOpenSubDropdowns((prev) => ({ ...prev, [key]: true }));
  };

  const handleSubDropdownMouseLeave = (
    parentIndex: number,
    itemIndex: number
  ) => {
    const key = `${parentIndex}-${itemIndex}`;
    const timeoutKey = `subdropdown-${key}`;
    const timeout = setTimeout(() => {
      setOpenSubDropdowns((prev) => {
        const newState = { ...prev };
        delete newState[key];
        return newState;
      });
    }, 150);
    setDropdownTimeouts((prev) => ({ ...prev, [timeoutKey]: timeout }));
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
    return () => {
      Object.values(dropdownTimeouts).forEach((timeout) => {
        if (timeout) clearTimeout(timeout);
      });
    };
  }, [dropdownTimeouts]);



  const menuDialog = useDialog(isSidebarOpen, handleSidebarToggle);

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
          onMouseLeave={() => handleDropdownMouseLeave(index)} onFocus={() => handleDropdownMouseEnter(index)}
        >
          {link.url ? (
            <Link
              href={link.url}
              className="group relative overflow-hidden text-black font-bold tracking-widest text-xs uppercase cursor-pointer block"
            >
              <span className="block transition-transform duration-300 group-hover:-translate-y-full">
                {link.label}
              </span>
              <span className="block absolute inset-0 transition-transform duration-300 translate-y-full group-hover:translate-y-0">
                {link.label}
              </span>
            </Link>
          ) : (
            <button className="group relative overflow-hidden text-black font-bold tracking-widest text-xs uppercase cursor-pointer" type="button" aria-expanded={!!openDropdowns[index]} onFocus={() => handleDropdownMouseEnter(index)} onClick={() => handleDropdownMouseEnter(index)}>
              <span className="block transition-transform duration-300 group-hover:-translate-y-full">
                {link.label}
              </span>
              <span className="block absolute inset-0 transition-transform duration-300 translate-y-full group-hover:translate-y-0">
                {link.label}
              </span>
            </button>
          )}

          {openDropdowns[index] && (
            <div
              className="absolute top-full left-0 mt-2 w-48 bg-white border border-gray-200 rounded-lg shadow-lg z-50 urw-bold"
              onMouseEnter={() => handleDropdownMouseEnter(index)}
              onMouseLeave={() => handleDropdownMouseLeave(index)} onFocus={() => handleDropdownMouseEnter(index)}
            >
              <div className="py-2">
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
                        >
                          <button className="block px-4 py-3 text-sm text-zinc-700 hover:bg-zinc-50 hover:text-black transition-colors duration-200 cursor-pointer" type="button" aria-expanded={!!openSubDropdowns[subKey]} onFocus={() => handleSubDropdownMouseEnter(index, itemIndex)}>
                            {item.label}
                            <svg
                              className="inline-block ml-2 w-4 h-4"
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

                          {openSubDropdowns[subKey] && (
                            <div
                              className="absolute top-0 left-full ml-1 w-40 bg-white border border-gray-200 rounded-lg shadow-lg z-50"
                              onMouseEnter={() =>
                                handleSubDropdownMouseEnter(index, itemIndex)
                              }
                              onMouseLeave={() =>
                                handleSubDropdownMouseLeave(index, itemIndex)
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
                                      className="block px-4 py-3 text-sm text-zinc-700 hover:bg-zinc-50 hover:text-black transition-colors duration-200"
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
                        href={item.url ?? "#"}
                        target={item.isExternal ? "_blank" : undefined}
                        rel={
                          item.isExternal ? "noopener noreferrer" : undefined
                        }
                        className="block px-4 py-3 text-sm text-zinc-700 hover:bg-zinc-50 hover:text-black transition-colors duration-200"
                      >
                        {item.label}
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
        className="group relative overflow-hidden text-black font-bold tracking-widest text-xs uppercase"
      >
        <span className="block transition-transform duration-300 group-hover:-translate-y-full">
          {link.label}
        </span>
        <span className="block absolute inset-0 transition-transform duration-300 translate-y-full group-hover:translate-y-0">
          {link.label}
        </span>
      </Link>
    );
  };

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

      <nav className="bg-white border-b border-gray-200">
        <div className="w-full px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <div className="flex items-center">
              <Link href="/" className="flex items-center space-x-3">
                <Image
                  src={logoUrl}
                  alt={logoAlt}
                  width={400}
                  height={400}
                  className="h-10 md:h-14 w-auto"
                />
              </Link>
            </div>

            {/* Navigation Links */}
            <div className="hidden md:flex items-center space-x-8">
              {navigationLinks.map((link, index) => renderNavLink(link, index))}
            </div>

            {/* Right Side - Contact Button and Hamburger */}
            <div className="flex items-center space-x-4">
              {/* Contact Button (redirect or call) */}
              {callUsButton.enabled &&
                (callUsButton.actionType === "call"
                  ? callUsButton.phoneNumber && (
                      <button
                        onClick={() =>
                          window.open(
                            `tel:${callUsButton.phoneNumber}`,
                            "_self"
                          )
                        }
                        className="hidden bg-[#ffcb05] text-black px-6 py-3 rounded-full text-[12px] font-semibold urw-bold uppercase transition-colors duration-200 md:flex items-center space-x-2 group tracking-[0.2em] hover:bg-[#e6b800]"
                      >
                        <span>{callUsButton.label || "CALL US"}</span>
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                          strokeWidth="2"
                          stroke="currentColor"
                          className="w-4 h-4 text-black group-hover:text-white transition-all duration-300 group-hover:translate-x-2 group-hover:opacity-0 group-hover:animate-[slideIn_0.3s_ease-in-out_0.3s_forwards]"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"
                          />
                        </svg>
                      </button>
                    )
                  : (callUsButton.url || "/contact-us") && (
                      <Link
                        href={callUsButton.url || "/contact-us"}
                        className="hidden bg-[#ffcb05] text-black px-6 py-3 rounded-full text-[12px] font-semibold urw-bold uppercase transition-colors duration-200 md:flex items-center space-x-2 group tracking-[0.2em] hover:bg-[#e6b800]"
                      >
                        <span>{callUsButton.label || "Contact Us"}</span>
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                          strokeWidth="2"
                          stroke="currentColor"
                          className="w-4 h-4 text-black group-hover:text-white transition-all duration-300 group-hover:translate-x-2 group-hover:opacity-0 group-hover:animate-[slideIn_0.3s_ease-in-out_0.3s_forwards]"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"
                          />
                        </svg>
                      </Link>
                    ))}

              {/* Hamburger Menu */}
              <button
                aria-label="Open navigation menu"
                    aria-expanded={isSidebarOpen}
                    onClick={handleSidebarToggle}
                className="text-black hover:text-gray-600 transition-colors"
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
                    d="M4 6h16M4 12h16"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
}
