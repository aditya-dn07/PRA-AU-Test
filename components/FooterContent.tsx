"use client";
import { AU_PUBLIC_ENQUIRY_CONTACTS, australianTelHref, publishedAustralianPhone } from "@/lib/link-url";
import { getRichField } from "@/lib/rich-text";
import RichContent from "@/components/RichContent";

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
    default:
      return null;
  }
};

interface FooterContentProps {
  footerData?: FooterSettingsData | null;
  showOffPlanPreview?: boolean;
}

function FooterContent({ footerData: initialFooterData, showOffPlanPreview }: FooterContentProps) {
  const [footerData, setFooterData] = useState<FooterSettingsData | null>(initialFooterData || null);

  // Fetch footer settings on mount if not provided as prop
  useEffect(() => {
    if (initialFooterData === undefined) {
      const fetchFooterSettings = async () => {
        try {
          const data = await getFooterSettings();
          setFooterData(data);
        } catch (error) {
          console.error("[FooterContent] Failed to fetch footer settings:", error);
        }
      };
      fetchFooterSettings();
    } else {
    }
  }, [initialFooterData]);
  // Fallback values to maintain UI if data is not available (matches footer design: Address, Quick Links, Property links)
  const addressSection = footerData?.addressSection || {
    heading: "Address",
    location: "Perth, Australia",
    contacts: AU_PUBLIC_ENQUIRY_CONTACTS,
    socialMediaLinks: [
      { platform: "facebook", url: "https://www.facebook.com/pradevelopments?mibextid=9R9pXO" },
      { platform: "instagram", url: "https://www.instagram.com/pra_developments/" },
      { platform: "linkedin", url: "https://www.linkedin.com/company/pra-developments/" },
    ],
  };

  const configuredColumns = footerData?.linkColumns || [
    {
      heading: "Quick Links",
      topMargin: false,
      links: [
        { label: "About Us", url: "/about" },
        { label: "How We Build", url: "/how-we-build" },
        { label: "Sell Your Land", url: "/sell-your-land" },
        { label: "Work With Us", url: "/work-with-us" },
        { label: "Resources", url: "/resources" },
        { label: "FAQs", url: "/faqs" },
        { label: "Contact Us", url: "/contact-us" },
      ],
    },
    {
      heading: undefined,
      topMargin: true,
      links: [
        { label: "Townhouses", url: "/perth-townhouse-developers" },
        { label: "Properties", url: "/#properties-section" },
        { label: "New Build Homes", url: "/perth-homes" },
        { label: "2-Bedroom Houses in Perth", url: "/perth-2-bedroom-properties" },
        { label: "3 Bedroom Houses in Perth", url: "/perth-3-bedroom-properties" },
        { label: "4-Bedroom Houses in Perth", url: "/perth-4-bedroom-properties" },
      ],
    },
    {
      heading: undefined,
      topMargin: true,
      links: [
        { label: "Investment Properties", url: "/perth-investment-properties" },
        { label: "New Developments", url: "/belmont-developments" },
        { label: "Properties In Perth", url: "/perth-homes" },
      ],
    },
  ];

  const previewColumnIndex = configuredColumns.findIndex(({ links }) => links.some(({ url }) =>
    url === "/properties" || url === "/#properties-section" || url === "/perth-homes"
  ));
  const linkColumns = showOffPlanPreview ? configuredColumns.map((column, index) =>
    index === (previewColumnIndex >= 0 ? previewColumnIndex : 0) && !column.links.some(({ url }) => url === "/off-the-plan")
      ? { ...column, links: [...column.links, { label: "Off the Plan", url: "/off-the-plan", isExternal: false }] }
      : column
  ) : configuredColumns;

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

  return (
    <footer className="bg-[#303030] text-white urw-bold">
      <div className="mx-auto w-full px-4 py-12">
        {/* Main Content Grid */}
        <div className="relative mb-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5 lg:gap-8">
          {/* Column 1: Address */}
          <div className="min-w-0 border-b border-gray-600 pb-5 sm:col-span-2 lg:border-b-0 lg:pb-0">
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
                  {australianTelHref(publishedAustralianPhone(contact.phoneNumber)) && (
                    <div>
                      <a
                        href={australianTelHref(publishedAustralianPhone(contact.phoneNumber))}
                        className="text-xl md:text-2xl font-bold hover:text-[#ffcb05] transition-colors block leading-tight"
                      >
                        {publishedAustralianPhone(contact.phoneNumber)}
                      </a>
                    </div>
                  )}
                  {contact.email && (
                    <div>
                      <a
                        href={`mailto:${contact.email}`}
                        className="text-base md:text-lg break-words underline hover:text-[#ffcb05] transition-colors block leading-tight"
                      >
                        {contact.email}
                      </a>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Social Media Icons (YouTube excluded per design) */}
            {addressSection.socialMediaLinks &&
              addressSection.socialMediaLinks.length > 0 && (
                <div className="flex space-x-3 mt-8">
                  {addressSection.socialMediaLinks
                    .filter(
                      (s) => s.platform?.toLowerCase() !== "youtube"
                    )
                    .map((social, index) => {
                    const iconUrl =
                      social.customIcon &&
                      getSanityImageUrl(social.customIcon);
                    return (
                      <a
                        key={index}
                        href={social.url}
                        aria-label={social.platform}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-14 h-14 bg-[#303030] border border-white/70 rounded-xl flex items-center justify-center hover:bg-white hover:text-[#ffcb05] transition-colors"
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
              className="min-w-0 space-y-4 border-b border-gray-600 pb-5 lg:border-b-0 lg:pb-0"
            >
              {column.heading && (
                <h3 className="text-3xl md:text-3xl font-semibold mb-6">
                  {column.heading}
                </h3>
              )}
              <div className={`space-y-2 ${column.topMargin ? "lg:mt-16" : ""}`}>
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
                      href={link.url ?? "#"}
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
          {linkColumns.length === 3 && (
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden lg:block">
              <div className="absolute inset-y-0 left-2/5 w-px bg-gray-600" />
              <div className="absolute inset-y-0 left-3/5 w-px bg-gray-600" />
              <div className="absolute inset-y-0 left-4/5 w-px bg-gray-600" />
            </div>
          )}
        </div>

        {/* Divider Line */}
        <div className="border-t border-gray-600" aria-hidden />

        {/* Large Logo - equal padding above/below so text is visually centered between lines */}
        {largeLogo.enabled && largeLogo.text && (
          <div className="flex justify-center items-center w-full overflow-hidden py-8 md:py-10">
            <div className="text-[clamp(5rem,25vw,25rem)] select-none leading-none text-center w-full">
              {<RichContent value={getRichField(largeLogo, "text")} fallback={largeLogo.text} />}
            </div>
          </div>
        )}

        {/* Divider Line */}
        <div className="border-t border-gray-600 mb-8" aria-hidden />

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
                            className="font-bold no-underline hover:text-[#ffcb05] transition-colors"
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
            <div className="flex flex-wrap justify-center gap-4 text-sm">
              {bottomSection.legalLinks.map((link, index) => (
                <Link
                  key={index}
                  href={link.url ?? "#"}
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

