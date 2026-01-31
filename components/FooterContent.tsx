"use client";

import Link from "next/link";
import React, { useState, useEffect } from "react";
import BackToTopButton from "./BackToTopButton";
import { getSanityImageUrl } from "@/lib/sanity-image";
import Image from "next/image";
import { getFooterSettings, FooterSettingsData } from "@/lib/footer-settings";

// Helper function to render social media icon based on platform
const renderSocialIcon = (platform: string) => {
  switch (platform.toLowerCase()) {
    case "facebook":
      return (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
        </svg>
      );
    case "instagram":
      return (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
        </svg>
      );
    case "linkedin":
      return (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
        </svg>
      );
    case "youtube":
      return (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
        </svg>
      );
    default:
      return null;
  }
};

interface FooterContentProps {
  footerData?: FooterSettingsData | null;
}

function FooterContent({ footerData: initialFooterData }: FooterContentProps) {
  const [footerData, setFooterData] = useState<FooterSettingsData | null>(initialFooterData || null);

  // Fetch footer settings on mount if not provided as prop
  useEffect(() => {
    if (!initialFooterData) {
      const fetchFooterSettings = async () => {
        try {
          console.log("[FooterContent] Fetching footer settings from Sanity...");
          const data = await getFooterSettings();
          console.log("[FooterContent] Footer settings fetched successfully:", data);
          setFooterData(data);
        } catch (error) {
          console.error("[FooterContent] Failed to fetch footer settings:", error);
        }
      };
      fetchFooterSettings();
    } else {
      console.log("[FooterContent] Using provided footer data:", initialFooterData);
    }
  }, [initialFooterData]);
  // Fallback values to maintain UI if data is not available (matches footer design: Address, Quick Links, Property links)
  const addressSection = footerData?.addressSection || {
    heading: "Address",
    location: "Perth, Australia",
    contacts: [
      { phoneNumber: "+61 424 715 722", email: "paiman@pradevelopments.com.au" },
      { phoneNumber: "+61 412 040 520", email: "zia@pradevelopments.com.au" },
    ],
    socialMediaLinks: [
      { platform: "facebook", url: "https://www.facebook.com/pradevelopments?mibextid=9R9pXO" },
      { platform: "instagram", url: "https://www.instagram.com/pra_developments/" },
      { platform: "linkedin", url: "https://www.linkedin.com/company/pra-developments/" },
      { platform: "youtube", url: "https://www.youtube.com/@PRADevelopments" },
    ],
  };

  const linkColumns = footerData?.linkColumns || [
    {
      heading: "Quick Links",
      topMargin: false,
      links: [
        { label: "About Us", url: "/about" },
        { label: "How We Build", url: "/how-we-build" },
        { label: "Sell Your Land", url: "/sell-your-land" },
        { label: "Work With Us", url: "/work-with-us" },
        { label: "Resources", url: "/resources" },
        { label: "Contact Us", url: "/contact-us" },
      ],
    },
    {
      heading: undefined,
      topMargin: true,
      links: [
        { label: "Townhouses", url: "/townhouses-in-perth" },
        { label: "Properties", url: "/properties" },
        { label: "New Build Homes", url: "/new-build-homes-in-perth" },
        { label: "2-Bedroom Houses in Perth", url: "/2-bedroom-houses-in-perth" },
        { label: "3 Bedroom Houses in Perth", url: "/3-bedroom-houses-in-perth" },
        { label: "4-Bedroom Houses in Perth", url: "/4-bedroom-houses-in-perth" },
      ],
    },
    {
      heading: undefined,
      topMargin: true,
      links: [
        { label: "Investment Properties", url: "/investment-properties-in-perth" },
        { label: "New Developments", url: "/new-developments-in-perth" },
        { label: "Properties In Perth", url: "/properties-in-perth" },
      ],
    },
  ];

  const largeLogo = footerData?.largeLogo || { enabled: true, text: "pra" };

  const bottomSection = footerData?.bottomSection || {
    copyright: {
      companyName: "PRA Developments",
      designerCredit: "Design by Digital Neighbour",
    },
    backToTop: {
      enabled: true,
      label: "BACK TO TOP",
    },
    legalLinks: [
      { label: "ACCESSIBILITY", url: "/accessibility" },
      { label: "LEGAL", url: "/legal" },
      { label: "PRIVACY POLICY", url: "/privacy-policy" },
    ],
  };

  // Calculate column spans based on number of columns
  const addressColSpan = 2;
  const linkColSpan = linkColumns.length > 0 ? Math.floor(3 / linkColumns.length) : 1;

  return (
    <footer className="bg-[#303030] text-white urw-bold">
      <div className="max-w-full px-4 py-12">
        {/* Main Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8 mb-8 relative">
          {/* Column 1: Address */}
          <div className="md:col-span-2 border-b border-gray-600 md:border-b-0 pb-6 md:pb-0">
            {addressSection.heading && (
              <h3 className="text-3xl md:text-4xl font-bold mb-4 leading-tight">
                {addressSection.heading}
              </h3>
            )}
            <div className="space-y-4">
              {addressSection.location && (
                <p className="text-base md:text-lg mb-4 leading-tight">{addressSection.location}</p>
              )}
              {addressSection.contacts?.map((contact, index) => (
                <div key={index} className={index > 0 ? "mt-6 space-y-1" : "space-y-1"}>
                  {contact.phoneNumber && (
                    <div>
                      <a
                        href={`tel:${contact.phoneNumber}`}
                        className="text-xl md:text-2xl font-bold hover:text-yellow-400 transition-colors block leading-tight"
                      >
                        {contact.phoneNumber}
                      </a>
                    </div>
                  )}
                  {contact.email && (
                    <div>
                      <a
                        href={`mailto:${contact.email}`}
                        className="text-base md:text-lg underline hover:text-yellow-400 transition-colors block leading-tight"
                      >
                        {contact.email}
                      </a>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Social Media Icons */}
            {addressSection.socialMediaLinks &&
              addressSection.socialMediaLinks.length > 0 && (
                <div className="flex space-x-3 mt-8">
                  {addressSection.socialMediaLinks.map((social, index) => {
                    const iconUrl =
                      social.customIcon &&
                      getSanityImageUrl(social.customIcon);
                    return (
                      <a
                        key={index}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-14 h-14 bg-[#303030] border border-white/70 rounded-xl flex items-center justify-center hover:bg-white hover:text-yellow-400 transition-colors"
                      >
                        {iconUrl ? (
                          <Image
                            src={iconUrl}
                            alt={social.platform}
                            width={24}
                            height={24}
                            className="w-6 h-6 object-contain"
                          />
                        ) : (
                          renderSocialIcon(social.platform)
                        )}
                      </a>
                    );
                  })}
                </div>
              )}
          </div>

          {/* Link Columns */}
          {linkColumns.map((column, colIndex) => (
            <div
              key={colIndex}
              className={`md:col-span-1 space-y-4 border-b border-gray-600 md:border-b-0 pb-6 md:pb-0`}
            >
              {column.heading && (
                <h3 className="text-3xl md:text-3xl font-semibold mb-6">
                  {column.heading}
                </h3>
              )}
              <div className={`space-y-2 ${column.topMargin ? "md:mt-16" : ""}`}>
                {column.links.map((link, linkIndex) => {
                  const isExternal =
                    link.isExternal ||
                    link.url.startsWith("http") ||
                    link.url.startsWith("//");
                  if (isExternal) {
                    return (
                      <a
                        key={linkIndex}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-lg md:text-xl block relative group cursor-pointer"
                      >
                        <span className="relative inline-block">{link.label}</span>
                        <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-white transition-all duration-300 group-hover:w-full pointer-events-none"></span>
                      </a>
                    );
                  }
                  return (
                    <Link
                      key={linkIndex}
                      href={link.url}
                      className="text-lg md:text-xl block relative group cursor-pointer"
                    >
                      <span className="relative inline-block">{link.label}</span>
                      <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-white transition-all duration-300 group-hover:w-full pointer-events-none"></span>
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}

          {/* Vertical Divider Lines */}
          <div className="hidden md:block absolute top-0 left-2/5 w-px h-full bg-gray-600"></div>
          <div className="hidden md:block absolute top-0 left-3/5 w-px h-full bg-gray-600"></div>
          <div className="hidden md:block absolute top-0 left-4/5 w-px h-full bg-gray-600"></div>
        </div>

        {/* Divider Line */}
        <div className="border-t border-gray-600 mb-8"></div>

        {/* Large Logo */}
        {largeLogo.enabled && largeLogo.text && (
          <div className="text-center overflow-hidden">
            <div className="text-8xl md:text-[500px] select-none leading-none pb-2 md:pb-4">
              {largeLogo.text}
            </div>
          </div>
        )}

        {/* Divider Line */}
        <div className="border-t border-gray-600 mt-4 md:mt-6 mb-8"></div>

        {/* Bottom Footer Section */}
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          {/* Left Side - Copyright */}
          {bottomSection.copyright && (
            <div className="text-lg md:text-xl text-white urw-bold text-center md:text-left">
              © {new Date().getFullYear()}{" "}
              {bottomSection.copyright.companyName}
              {bottomSection.copyright.designerCredit && (
                <>
                  {" | "}
                  {(() => {
                    const credit = bottomSection.copyright.designerCredit;
                    const parts = credit.split("Digital Neighbour");
                    if (parts.length > 1) {
                      return (
                        <>
                          {parts[0]}
                          <a
                            href="https://www.digitalneighbour.co.nz/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-bold no-underline hover:text-yellow-400 transition-colors"
                          >
                            Digital Neighbour
                          </a>
                          {parts[1]}
                        </>
                      );
                    }
                    return credit;
                  })()}
                </>
              )}
            </div>
          )}

          {/* Middle - Back to Top */}
          {bottomSection.backToTop?.enabled && (
            <BackToTopButton label={bottomSection.backToTop.label} />
          )}

          {/* Right Side - Legal Links */}
          {bottomSection.legalLinks && bottomSection.legalLinks.length > 0 && (
            <div className="flex space-x-4 text-sm">
              {bottomSection.legalLinks.map((link, index) => (
                <Link
                  key={index}
                  href={link.url}
                  className="text-white hover:text-gray-300 transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </footer>
  );
}

export default FooterContent;

