"use client";

import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import {
  getLegalPageData,
  extractTextFromBlocks,
  LegalPageData,
} from "@/lib/legal-page";
import { getSanityImageUrl } from "@/lib/sanity-image";
import { getPageSEOSettings } from "@/lib/page-seo";
import PageStructuredData from "@/components/SEO/PageStructuredData";

export default function LegalPage() {
  const [pageData, setPageData] = useState<LegalPageData | null>(null);
  const [seoSettings, setSeoSettings] = useState<any>(null);

  useEffect(() => {
    async function fetchData() {
      const [data, seoData] = await Promise.all([
        getLegalPageData(),
        getPageSEOSettings("legalSEOSettings"),
      ]);
      setPageData(data);
      setSeoSettings(seoData);
    }
    fetchData();
  }, []);

  const bannerTitle = pageData?.bannerSection?.title || "Legal";
  const breadcrumbLabel = pageData?.bannerSection?.breadcrumbLabel || "Legal";
  const bannerBackground = pageData?.bannerSection?.backgroundImage
    ? getSanityImageUrl(pageData.bannerSection.backgroundImage)
    : "/about/banner-bg.webp";

  // Fallback sections matching the original structure
  const fallbackSections = [
    {
      heading: "Legal Information",
      content: [
        "This page contains important legal information regarding the use of this website and our services. Please read the following terms carefully.",
      ],
      items: null,
    },
    {
      heading: "Terms and Conditions",
      content: [
        "By accessing and using this website, you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by the above, please do not use this service.",
        "PRA Developments reserves the right to modify these terms at any time. Your continued use of the website after any such changes constitutes your acceptance of the new terms.",
      ],
      items: null,
    },
    {
      heading: "Intellectual Property",
      content: [
        "All content on this website, including but not limited to text, graphics, logos, images, audio clips, digital downloads, and software, is the property of PRA Developments or its content suppliers and is protected by New Zealand and international copyright laws.",
        "You may not reproduce, distribute, modify, create derivative works of, publicly display, publicly perform, republish, download, store, or transmit any of the material on our website without prior written consent from PRA Developments.",
      ],
      items: null,
    },
    {
      heading: "Disclaimer",
      content: [
        "The information on this website is provided on an \"as is\" basis. To the fullest extent permitted by law, PRA Developments:",
        "Property information, images, and specifications are subject to change without notice. All dimensions, measurements, and descriptions are approximate and provided for guidance purposes only.",
      ],
      items: [
        "Excludes all representations and warranties relating to this website and its contents",
        "Excludes all liability for damages arising out of or in connection with your use of this website",
        "Does not guarantee that the website will be available at all times or error-free",
      ],
    },
    {
      heading: "Limitation of Liability",
      content: [
        "PRA Developments shall not be liable for any indirect, incidental, special, consequential, or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses, resulting from your use of the website or services.",
      ],
      items: null,
    },
    {
      heading: "Governing Law",
      content: [
        "These terms and conditions are governed by and construed in accordance with the laws of New Zealand. Any disputes relating to these terms shall be subject to the exclusive jurisdiction of the courts of New Zealand.",
      ],
      items: null,
    },
    {
      heading: "Contact Information",
      content: ["If you have any questions about these legal terms, please contact us:"],
      items: [
        "PRA Developments",
        "Christchurch, New Zealand",
        "Phone: +64 27 269 6357 or +64 27 247 0511",
        "Email: paiman@pradevelopments.co.nz or arman@pradevelopments.co.nz",
      ],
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
              let listItems: string[] | null = null;

              if (section.items && section.items.length > 0) {
                listItems = section.items;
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
              if (contentTexts.length === 0 && !listItems && fallbackSections[index]) {
                if (fallbackSections[index].items) {
                  listItems = fallbackSections[index].items || [];
                } else if (fallbackSections[index].content) {
                  contentTexts = fallbackSections[index].content || [];
                }
              }

              return (
                <div key={index}>
                  <HeadingTag className={headingClasses}>
                    {section.heading || fallbackSections[index]?.heading || ""}
                  </HeadingTag>
                  {listItems ? (
                    <ul
                      className={`space-y-3 text-lg md:text-xl leading-relaxed text-zinc-700 sentient-light list-disc list-inside ${
                        index === 3 ? "mb-4" : ""
                      }`}
                    >
                      {listItems.map((item, itemIndex) => {
                        // Check if item contains phone or email links
                        if (
                          item.includes("Phone:") ||
                          item.includes("Email:") ||
                          item.includes("+64")
                        ) {
                          const parts = item.split(
                            /(\+64[^a-z\s]+|paiman@[^\s]+|arman@[^\s]+)/gi,
                          );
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

