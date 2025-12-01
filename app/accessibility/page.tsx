"use client";

import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import {
  getAccessibilityPageData,
  extractTextFromBlocks,
  AccessibilityPageData,
} from "@/lib/accessibility-page";
import { getSanityImageUrl } from "@/lib/sanity-image";
import { getPageSEOSettings } from "@/lib/page-seo";
import PageStructuredData from "@/components/SEO/PageStructuredData";

export default function AccessibilityPage() {
  const [pageData, setPageData] = useState<AccessibilityPageData | null>(null);
  const [seoSettings, setSeoSettings] = useState<any>(null);

  useEffect(() => {
    async function fetchData() {
      const [data, seoData] = await Promise.all([
        getAccessibilityPageData(),
        getPageSEOSettings("accessibilitySEOSettings"),
      ]);
      setPageData(data);
      setSeoSettings(seoData);
    }
    fetchData();
  }, []);

  const bannerTitle = pageData?.bannerSection?.title || "Accessibility";
  const breadcrumbLabel =
    pageData?.bannerSection?.breadcrumbLabel || "Accessibility";
  const bannerBackground = pageData?.bannerSection?.backgroundImage
    ? getSanityImageUrl(pageData.bannerSection.backgroundImage)
    : "/about/banner-bg.webp";

  // Fallback sections matching the original structure
  const fallbackSections = [
    {
      heading: "Our Commitment to Accessibility",
      content: [
        "PRA Developments is committed to ensuring digital accessibility for people with disabilities. We are continually improving the user experience for everyone and applying the relevant accessibility standards to achieve these goals.",
      ],
      items: null,
    },
    {
      heading: "Accessibility Standards",
      content: [
        "We aim to conform to Level AA of the Web Content Accessibility Guidelines (WCAG) 2.1. These guidelines explain how to make web content more accessible for people with disabilities and user-friendly for everyone.",
        "The guidelines have three levels of accessibility (A, AA, and AAA). We've chosen Level AA as the target for our website.",
      ],
      items: null,
    },
    {
      heading: "Measures We've Taken",
      content: null,
      items: [
        "Ensuring our website is keyboard navigable",
        "Providing alternative text for images",
        "Maintaining sufficient color contrast ratios",
        "Ensuring text is readable and resizable",
        "Providing clear and consistent navigation",
        "Making forms accessible to screen readers",
      ],
    },
    {
      heading: "Ongoing Efforts",
      content: [
        "We are actively working to increase the accessibility and usability of our website. We regularly review our site and make improvements to ensure we meet accessibility standards. Our team is dedicated to providing an inclusive experience for all users.",
      ],
      items: null,
    },
    {
      heading: "Feedback",
      content: [
        "We welcome your feedback on the accessibility of our website. If you encounter any accessibility barriers, please let us know:",
      ],
      items: [
        "Phone: +64 27 269 6357 or +64 27 247 0511",
        "Email: paiman@pradevelopments.co.nz or arman@pradevelopments.co.nz",
      ],
    },
    {
      heading: "Physical Accessibility",
      content: [
        "In addition to our digital accessibility commitment, PRA Developments is dedicated to ensuring that our physical properties and developments meet or exceed accessibility standards. We design our homes and developments with universal design principles in mind, creating spaces that are accessible and usable by people of all abilities.",
      ],
      items: null,
    },
  ];

  const sections =
    pageData?.contentSection?.sections && pageData.contentSection.sections.length > 0
      ? pageData.contentSection.sections
      : fallbackSections;

  return (
    <>
      <PageStructuredData structuredData={seoSettings?.structuredData} />
      <Navbar />

      {/* Banner Section */}
      <section
        className="relative h-[30vh] md:h-[50vh] w-full bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('${bannerBackground}')`,
        }}
      >
        <div className="absolute inset-0 bg-black/40 bg-opacity-40 flex flex-col items-center justify-center">
          <h1 className="text-4xl md:text-6xl lg:text-7xl urw-bold text-white text-center">
            {bannerTitle}
          </h1>
        </div>

        {/* Bottom Section with Divider and Breadcrumb */}
        <div className="absolute bottom-0 left-0 right-0 pb-8">
          {/* Divider Line */}
          <div className="w-full h-[1px] bg-white/30 mb-6"></div>

          {/* Breadcrumb */}
          <nav className="flex items-center justify-center space-x-2 text-white text-sm">
            <Link href="/" className="block relative group">
              <span className="relative z-10">Home</span>
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-white transition-all duration-300 group-hover:w-full"></span>
            </Link>
            <span className="text-gray-300">/</span>
            <span>{breadcrumbLabel}</span>
          </nav>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="space-y-8">
            {sections.map((section, index) => {
              const isH2 = index === 0;
              const HeadingTag = isH2 ? "h2" : "h3";
              const headingClasses = isH2
                ? "text-3xl md:text-4xl font-bold text-zinc-700 urw-bold mb-6"
                : "text-2xl md:text-3xl font-semibold text-zinc-700 urw-bold mb-4";

              // Extract text from block content or use items
              let contentTexts: string[] = [];
              if (section.items && section.items.length > 0) {
                contentTexts = section.items;
              } else if (section.content) {
                const extractedText = extractTextFromBlocks(section.content);
                if (extractedText) {
                  // Split by sentences for better formatting
                  contentTexts = extractedText
                    .split(/(?<=[.!?])\s+/)
                    .filter((s) => s.trim().length > 0);
                }
              }

              // Fallback to hardcoded content if no Sanity data
              if (contentTexts.length === 0 && fallbackSections[index]) {
                if (fallbackSections[index].items) {
                  contentTexts = fallbackSections[index].items || [];
                } else if (fallbackSections[index].content) {
                  contentTexts = fallbackSections[index].content || [];
                }
              }

              return (
                <div key={index}>
                  <HeadingTag className={headingClasses}>
                    {section.heading || fallbackSections[index]?.heading || ""}
                  </HeadingTag>
                  {section.items && section.items.length > 0 ? (
                    <ul className="space-y-3 text-lg md:text-xl leading-relaxed text-zinc-700 sentient-light list-disc list-inside">
                      {section.items.map((item, itemIndex) => {
                        // Check if item contains phone or email links
                        if (item.includes("Phone:") || item.includes("Email:")) {
                          const parts = item.split(/(\+64[^a-z]+|paiman@[^\s]+|arman@[^\s]+)/gi);
                          return (
                            <li key={itemIndex}>
                              {parts.map((part, partIndex) => {
                                if (part.match(/^\+64/)) {
                                  return (
                                    <a
                                      key={partIndex}
                                      href={`tel:${part.replace(/\s/g, "")}`}
                                      className="underline hover:text-yellow-400"
                                    >
                                      {part}
                                    </a>
                                  );
                                }
                                if (part.match(/^paiman@|^arman@/)) {
                                  return (
                                    <a
                                      key={partIndex}
                                      href={`mailto:${part}`}
                                      className="underline hover:text-yellow-400"
                                    >
                                      {part}
                                    </a>
                                  );
                                }
                                return <span key={partIndex}>{part}</span>;
                              })}
                            </li>
                          );
                        }
                        return <li key={itemIndex}>{item}</li>;
                      })}
                    </ul>
                  ) : (
                    contentTexts.map((text, textIndex) => (
                      <p
                        key={textIndex}
                        className={`text-lg md:text-xl leading-relaxed text-zinc-700 sentient-light ${
                          textIndex < contentTexts.length - 1 ? "mb-4" : ""
                        }`}
                      >
                        {text}
                      </p>
                    ))
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}

