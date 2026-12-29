import { AU_GENERAL_ENQUIRY_PHONE, AU_PUBLIC_ENQUIRY_CONTACTS, australianTelHref, getAustralianPolicyContact } from "@/lib/link-url";
import PolicyContactLinks from "@/components/footer-pages/PolicyContactLinks";
import { getRichField } from "@/lib/rich-text";
import RichContent from "@/components/RichContent";

import Banner from "@/components/footer-pages/Banner";
import Navbar from "@/components/Navbar";
import Link from "next/link";
import {
  getPrivacyPolicyPageData,
  extractTextFromBlocks,
  PrivacyPolicyContentSectionItem,
} from "@/lib/privacy-policy-page";
import { getSanityImageUrl } from "@/lib/sanity-image";
import { getPageSEOSettings } from "@/lib/page-seo";
import PageStructuredData from "@/components/SEO/PageStructuredData";

const normalizedSectionHeading = (heading?: string | null) =>
  heading?.trim().replace(/\s+/g, " ").toLowerCase() ?? "";

export default async function PrivacyPolicyPage() {
  const [pageData, seoSettings] = await Promise.all([
    getPrivacyPolicyPageData(),
    getPageSEOSettings("privacyPolicySEOSettings"),
  ]);

  const bannerTitle = pageData?.bannerSection?.title || "Privacy Policy";
  const breadcrumbLabel =
    pageData?.bannerSection?.breadcrumbLabel || "Privacy Policy";
  const bannerBackground = pageData?.bannerSection?.backgroundImage
    ? getSanityImageUrl(pageData.bannerSection.backgroundImage)
    : "/about/banner-bg.webp";

  const policyDate = pageData?.contentSection?.lastUpdated;
  const lastUpdatedDate = policyDate && Number.isFinite(Date.parse(policyDate))
    ? new Date(policyDate).toLocaleDateString("en-AU", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : null;

  // Fallback sections matching the original structure
  const fallbackSections = [
    {
      heading: null,
      content: [
        "PRA Developments (\"we\", \"our\", or \"us\") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website and interact with our services.",
      ],
      items: null,
    },
    {
      heading: "Information We Collect",
      content: [
        "We may collect information about you in a variety of ways. The information we may collect includes:",
        "Personal Information: When you contact us, inquire about properties, or use our services, we may collect personal information such as your name, email address, phone number, postal address, and any other information you voluntarily provide to us.",
        "Automatically Collected Information: When you visit our website, we may automatically collect certain information about your device, including information about your web browser, IP address, time zone, and some of the cookies that are installed on your device.",
      ],
      items: null,
    },
    {
      heading: "How We Use Your Information",
      content: ["We use the information we collect for various purposes, including:"],
      items: [
        "To provide, maintain, and improve our services",
        "To respond to your inquiries and provide customer support",
        "To send you information about properties and services that may interest you",
        "To communicate with you about updates, changes, or new offerings",
        "To analyze and improve our website and user experience",
        "To comply with legal obligations and enforce our terms and conditions",
      ],
    },
    {
      heading: "Information Sharing and Disclosure",
      content: [
        "We do not sell, trade, or rent your personal information to third parties. We may share your information in the following circumstances:",
      ],
      items: [
        "Service Providers: We may share information with third-party service providers who perform services on our behalf, such as website hosting, data analysis, and email services.",
        "Legal Requirements: We may disclose your information if required to do so by law or in response to valid requests by public authorities.",
        "Business Transfers: If we are involved in a merger, acquisition, or asset sale, your information may be transferred as part of that transaction.",
      ],
    },
    {
      heading: "Cookies and Tracking Technologies",
      content: [
        "We may use cookies and similar tracking technologies to track activity on our website and hold certain information. Cookies are files with a small amount of data which may include an anonymous unique identifier. You can instruct your browser to refuse all cookies or to indicate when a cookie is being sent.",
      ],
      items: null,
    },
    {
      heading: "Data Security",
      content: [
        "We implement appropriate technical and organizational security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the Internet or electronic storage is 100% secure, and we cannot guarantee absolute security.",
      ],
      items: null,
    },
    {
      heading: "Your Rights",
      content: [
        "Under the Privacy Act 1988 (Australia), you have certain rights regarding your personal information, including:",
      ],
      items: [
        "The right to access your personal information",
        "The right to request correction of inaccurate or incomplete information",
        "The right to request deletion of your personal information",
        "The right to object to processing of your personal information",
        "The right to withdraw consent at any time",
      ],
    },
    {
      heading: "Children's Privacy",
      content: [
        "Our website is not intended for children under the age of 18. We do not knowingly collect personal information from children. If you are a parent or guardian and believe your child has provided us with personal information, please contact us.",
      ],
      items: null,
    },
    {
      heading: "Changes to This Privacy Policy",
      content: [
        "We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the \"Last Updated\" date. You are advised to review this Privacy Policy periodically for any changes.",
      ],
      items: null,
    },
    {
      heading: "Contact Us",
      content: [
        "If you have any questions or concerns about this Privacy Policy or our data practices, please contact us:",
      ],
      items: [
        "PRA Developments",
        "Perth, Western Australia",
        `Phone: ${AU_PUBLIC_ENQUIRY_CONTACTS.map(({ phoneNumber }) => phoneNumber).join(" or ")}`,
        `Email: ${AU_PUBLIC_ENQUIRY_CONTACTS.map(({ email }) => email).join(" or ")}`,
      ],
    },
  ];

  const configuredSections =
    pageData?.contentSection?.sections && pageData.contentSection.sections.length > 0
      ? pageData.contentSection.sections
      : fallbackSections.filter((section) => section.heading);

  const seenSections = new Set<string>();
  const rawSections = configuredSections.filter((section) => {
    const identity = JSON.stringify(section, function (key, value) {
      if (key === "_key" && (this === section || ["block", "span"].includes(this._type))) return undefined;
      if (this === section && key === "heading") return normalizedSectionHeading(value);
      return typeof value === "string" ? value.trim().replace(/\s+/g, " ") : value;
    });
    if (seenSections.has(identity)) return false;
    seenSections.add(identity);
    return true;
  });

  // Process sections to handle nested structure for "Information We Collect".
  // Only merge "Personal Information" and "Automatically Collected Information" when they
  // appear immediately AFTER "Information We Collect". If they appear before or elsewhere,
  // render them as standalone sections so they always appear on the page.
  const processedSections: (typeof rawSections[0] & { subSections?: typeof rawSections })[] = [];
  const skipIndices = new Set<number>();

  // First pass: mark indices that are sub-sections of "Information We Collect" (only when they follow it)
  for (let i = 0; i < rawSections.length; i++) {
    if (rawSections[i].heading !== "Information We Collect") continue;
    let j = i + 1;
    while (j < rawSections.length) {
      const nextHeading = rawSections[j].heading;
      if (
        nextHeading === "Personal Information" ||
        nextHeading === "Automatically Collected Information"
      ) {
        skipIndices.add(j);
        j++;
      } else {
        break;
      }
    }
  }

  // Second pass: build processed list; only skip indices that were merged as sub-sections
  for (let i = 0; i < rawSections.length; i++) {
    if (skipIndices.has(i)) continue;

    const section = rawSections[i];

    if (section.heading === "Information We Collect") {
      const subSections: Array<PrivacyPolicyContentSectionItem & { heading: string }> = [];
      let nextIndex = i + 1;
      while (
        nextIndex < rawSections.length &&
        (rawSections[nextIndex].heading === "Personal Information" ||
          rawSections[nextIndex].heading === "Automatically Collected Information")
      ) {
        const nextSection = rawSections[nextIndex];
        if (nextSection.heading) {
          subSections.push(nextSection as PrivacyPolicyContentSectionItem & { heading: string });
        }
        nextIndex++;
      }
      processedSections.push({ ...section, subSections });
    } else {
      // Render every other section (including "Personal Information" / "Automatically Collected Information" when not merged)
      processedSections.push(section);
    }
  }

  const sections = processedSections;
  const renderedContactHeadings = new Set<string>();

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
            {/* Last Updated and Intro */}
            <div>
              {lastUpdatedDate && (
                <p className="text-lg md:text-xl leading-relaxed text-zinc-700 sentient-light mb-4">
                  <strong>Last Updated:</strong> {lastUpdatedDate}
                </p>
              )}
              {/* Intro paragraph from Sanity */}
              <p className="text-lg md:text-xl leading-relaxed text-zinc-700 sentient-light">
                {<RichContent value={getRichField(pageData?.contentSection, "introText")} fallback={pageData?.contentSection?.introText ||
                  fallbackSections[0].content[0]} />}
              </p>
            </div>

            {/* All sections from Sanity (starting from index 0, not 1) */}
            {sections.map((section, index) => {
              const actualIndex = index;
              const sectionHeading = section.heading?.trim() || "";
              const isContactSection = /\bcontact\b/i.test(sectionHeading);
              const headingKey = normalizedSectionHeading(sectionHeading);
              const showHeading = sectionHeading && (!isContactSection || !renderedContactHeadings.has(headingKey));
              if (isContactSection) renderedContactHeadings.add(headingKey);
              const HeadingTag = "h2";
              const headingClasses =
                "text-3xl md:text-4xl font-bold text-zinc-700 urw-bold mb-4";

              // Extract text from block content or use items
              let contentTexts: string[] = [];
              let listItems: string[] | null = null;

              if (section.items && section.items.length > 0) {
                listItems = section.items;
              } else if (section.content) {
                const extractedText = section.content.every((entry) => typeof entry === "string")
                  ? section.content.join("\n\n")
                  : extractTextFromBlocks(section.content);
                if (extractedText) {
                  // Split by sentences for better formatting
                  contentTexts = extractedText
                    .split(/(?<=[.!?])\s+/)
                    .filter((s) => s.trim().length > 0);
                }
              }

              // Match the heading so a missing CMS section cannot inherit another section's wording.
              const fallbackSection = headingKey && fallbackSections.find(
                ({ heading }) => normalizedSectionHeading(heading) === headingKey
              );
              if (contentTexts.length === 0 && !listItems && fallbackSection) {
                if (fallbackSection.items) {
                  listItems = fallbackSection.items || [];
                } else if (fallbackSection.content) {
                  contentTexts = fallbackSection.content || [];
                }
              }

              // Special handling for "Information We Collect" section with nested sub-sections.
              // Show sub-sections (Personal Information, Automatically Collected) first, then the intro paragraph,
              // so "Personal Information" appears right under the heading instead of after another paragraph.
              if (sectionHeading === "Information We Collect" && (section as any).subSections) {
                const introParagraph = contentTexts.length > 0 ? contentTexts[0] : null;
                return (
                  <div key={actualIndex}>
                    <HeadingTag className={headingClasses}>{sectionHeading}</HeadingTag>
                    <div className="space-y-4">
                      {(section as any).subSections.map((subSection: any, subIndex: number) => {
                        const subContent = extractTextFromBlocks(subSection.content || []);
                        const fallbackSubContent =
                          subSection.heading === "Personal Information"
                            ? "When you contact us, inquire about properties, or use our services, we may collect personal information such as your name, email address, phone number, postal address, and any other information you voluntarily provide to us."
                            : "When you visit our website, we may automatically collect certain information about your device, including information about your web browser, IP address, time zone, and some of the cookies that are installed on your device.";
                        return (
                          <div key={subIndex}>
                            <h3 className="text-xl md:text-2xl font-semibold text-zinc-700 urw-bold mb-2">
                              {subSection.heading}
                            </h3>
                            <p className="text-lg md:text-xl leading-relaxed text-zinc-700 sentient-light">
                              {subContent || fallbackSubContent}
                            </p>
                          </div>
                        );
                      })}
                    </div>
                    {introParagraph && (
                      <p className="text-lg md:text-xl leading-relaxed text-zinc-700 sentient-light mt-4">
                        {introParagraph}
                      </p>
                    )}
                  </div>
                );
              }

              return (
                <div key={actualIndex}>
                  {showHeading && (
                    <HeadingTag className={headingClasses}>{sectionHeading}</HeadingTag>
                  )}
                  {listItems ? (
                    <ul
                      className={`space-y-3 text-lg md:text-xl leading-relaxed text-zinc-700 sentient-light list-disc list-inside ${
                        sectionHeading === "Contact Us" ? "space-y-2" : ""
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
                        // Contact Us: make all phone numbers and emails clickable (any +country code, any email)
                        const hasPhoneOrEmail =
                          /\+[\d\s\-]{8,}/.test(item) ||
                          /[^\s]+@[^\s]+/.test(item) ||
                          item.includes("Phone:") ||
                          item.includes("Email:");
                        if (hasPhoneOrEmail) {
                          const phoneOrEmailRegex =
                            /(\+\d{2,3}\s*[\d\s\-]+|[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})/g;
                          const parts = item.split(phoneOrEmailRegex);
                          return (
                            <li key={itemIndex}>
                              {parts.map((part, partIndex) => {
                                const p = part.trim();
                                if (p && p.match(/^\+\d{2,3}/)) {
                                  return (
                                    <a
                                      key={partIndex}
                                      href={`tel:${p.replace(/\s/g, "")}`}
                                      className="underline hover:text-[#ffcb05]"
                                    >
                                      {part}
                                    </a>
                                  );
                                }
                                if (p && p.match(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)) {
                                  return (
                                    <a
                                      key={partIndex}
                                      href={`mailto:${p}`}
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
                        // Check if item has bold text (like "Service Providers:")
                        if (item.includes(":")) {
                          const [boldPart, ...restParts] = item.split(":");
                          return (
                            <li key={itemIndex}>
                              <strong>{boldPart}:</strong>
                              {restParts.join(":")}
                            </li>
                          );
                        }
                        return <li key={itemIndex}>{item}</li>;
                      })}
                    </ul>
                  ) : (
                    contentTexts.map((text, textIndex) => {
                      const contact = isContactSection ? getAustralianPolicyContact(text) : null;
                      const linkClass =
                        "underline hover:text-[#ffcb05]";
                      const phoneOrEmailRegex =
                        /(\+\d{2,3}\s*[\d\s\-]+|[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})/g;
                      const shouldLinkify =
                        sectionHeading === "Contact Us" &&
                        (/\+\d{2,3}/.test(text) || /@/.test(text));
                      return (
                        <p
                          key={textIndex}
                          className={`text-lg md:text-xl leading-relaxed text-zinc-700 sentient-light ${
                            textIndex < contentTexts.length - 1 ? "mb-4" : ""
                          }`}
                        >
                          {contact ? <PolicyContactLinks contact={contact} />
                          : /\+64\s*\d/.test(text) ? <a className="underline" href={australianTelHref(AU_GENERAL_ENQUIRY_PHONE)}>
                          Australian general enquiries ({AU_GENERAL_ENQUIRY_PHONE})
                        </a> : shouldLinkify
                            ? text.split(phoneOrEmailRegex).map((part, i) => {
                                const p = part.trim();
                                if (p && p.match(/^\+\d{2,3}/))
                                  return (
                                    <a
                                      key={i}
                                      href={`tel:${p.replace(/\s/g, "")}`}
                                      className={linkClass}
                                    >
                                      {part}
                                    </a>
                                  );
                                if (
                                  p &&
                                  p.match(
                                    /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                                  )
                                )
                                  return (
                                    <a
                                      key={i}
                                      href={`mailto:${p}`}
                                      className={linkClass}
                                    >
                                      {part}
                                    </a>
                                  );
                                return <span key={i}>{part}</span>;
                              })
                            : text}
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

