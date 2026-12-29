"use client";

import { AU_GENERAL_ENQUIRY_PHONE, AU_PUBLIC_ENQUIRY_CONTACTS, australianTelHref, getAustralianPolicyContact } from "@/lib/link-url";
import { useState, useEffect } from "react";
import Banner from "@/components/footer-pages/Banner";
import PolicyContactLinks from "@/components/footer-pages/PolicyContactLinks";
import Navbar from "@/components/Navbar";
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
        "All content on this website, including but not limited to text, graphics, logos, images, audio clips, digital downloads, and software, is the property of PRA Developments or its content suppliers and is protected by Australian and international copyright laws.",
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
        "These terms and conditions are governed by and construed in accordance with the laws of Western Australia. Any disputes relating to these terms shall be subject to the exclusive jurisdiction of the courts of Western Australia.",
      ],
      items: null,
    },
    {
      heading: "Contact Information",
      content: ["If you have any questions about these legal terms, please contact us:"],
      items: [
        "PRA Developments",
        "Perth, Western Australia",
        `Phone: ${AU_PUBLIC_ENQUIRY_CONTACTS.map(({ phoneNumber }) => phoneNumber).join(" or ")}`,
        `Email: ${AU_PUBLIC_ENQUIRY_CONTACTS.map(({ email }) => email).join(" or ")}`,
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

      <Banner compact heading={bannerTitle} breadcrumbLabel={breadcrumbLabel}
        backgroundImage={bannerBackground} />

      {/* Content Section */}
      <section className="bg-white px-4 py-12 sm:px-8 md:py-16">
        <div className="mx-auto max-w-3xl break-words">
          <div className="space-y-8">
            {sections.map((section, index) => {
              const sectionHeading = section.heading || fallbackSections[index]?.heading || "";
              const isContactSection = /\bcontact\b/i.test(sectionHeading);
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
                    {sectionHeading}
                  </HeadingTag>
                  {listItems ? (
                    <ul
                      className={`space-y-3 text-lg md:text-xl leading-relaxed text-zinc-700 sentient-light list-disc list-inside ${
                        index === 3 ? "mb-4" : ""
                      }`}
                    >
                      {listItems.map((item, itemIndex) => {
                        const contact = isContactSection ? getAustralianPolicyContact(item) : null;
                        if (contact) {
                          return <li key={itemIndex}><PolicyContactLinks contact={contact} /></li>;
                        }
                        if (/\+64\s*\d/.test(item)) {
                          return <li key={itemIndex}><a className="underline" href={australianTelHref(AU_GENERAL_ENQUIRY_PHONE)}>
                          Australian general enquiries ({AU_GENERAL_ENQUIRY_PHONE})
                        </a></li>;
                        }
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
                    contentTexts.map((text, textIndex) => {
                      const contact = isContactSection ? getAustralianPolicyContact(text) : null;
                      return (
                        <p
                          key={textIndex}
                          className={`text-lg md:text-xl leading-relaxed text-zinc-700 sentient-light ${
                            textIndex < contentTexts.length - 1 ? "mb-4" : ""
                          }`}
                        >
                          {contact ? <PolicyContactLinks contact={contact} /> : text}
                        </p>
                      );
                    })
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

    </>
  );
}

