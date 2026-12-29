"use client";

import { AU_GENERAL_ENQUIRY_PHONE, australianTelHref } from "@/lib/link-url";
import { useState, useEffect } from "react";
import Banner from "@/components/footer-pages/Banner";
import Navbar from "@/components/Navbar";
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
        "Email: paiman@pradevelopments.com.au or arman@pradevelopments.com.au",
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

      <Banner compact heading={bannerTitle} breadcrumbLabel={breadcrumbLabel}
        backgroundImage={bannerBackground} />

      {/* Content Section */}
      <section className="bg-white px-4 py-12 sm:px-8 md:py-16">
        <div className="mx-auto max-w-3xl break-words">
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
                          if (/\+64\s*\d/.test(item)) {
                            return <li key={itemIndex}><a className="underline" href={australianTelHref(AU_GENERAL_ENQUIRY_PHONE)}>
                          Australian general enquiries ({AU_GENERAL_ENQUIRY_PHONE})
                        </a></li>;
                          }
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
                                      className="underline hover:text-[#ffcb05]"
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
                                      className="underline hover:text-[#ffcb05]"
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
          <p className="mt-8"><Link className="underline" href="/contact-us">Contact the Australian team about accessibility</Link></p>
        </div>
      </section>

    </>
  );
}

