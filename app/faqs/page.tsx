"use client";

import Navbar from "@/components/Navbar";
import Link from "next/link";
import { useState, useEffect } from "react";
import {
  getFAQPageData,
  type FAQPageData,
  type FAQCategory,
} from "@/lib/faq-page";
import { getSanityImageUrl } from "@/lib/sanity-image";
import { getPageSEOSettings } from "@/lib/page-seo";
import PageStructuredData from "@/components/SEO/PageStructuredData";

export default function FAQsPage() {
  const [data, setData] = useState<FAQPageData | null>(null);
  const [seoSettings, setSeoSettings] = useState<any>(null);
  const [openQuestions, setOpenQuestions] = useState<{ [key: string]: boolean }>({});

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [pageData, seoData] = await Promise.all([
          getFAQPageData(),
          getPageSEOSettings("faqPageSEOSettings"),
        ]);
        setData(pageData);
        setSeoSettings(seoData);
      } catch (error) {
        console.error("Failed to fetch FAQ page data:", error);
      }
    };

    fetchData();
  }, []);

  const banner = data?.bannerSection;
  const content = data?.contentSection;
  const bannerTitle = banner?.title || "Frequently Asked Questions";
  const breadcrumbLabel = banner?.breadcrumbLabel || "FAQs";
  const bannerBackground =
    (banner?.backgroundImage && getSanityImageUrl(banner.backgroundImage)) ||
    "/footer/banner-bg.webp";

  const toggleQuestion = (categoryIndex: number, questionIndex: number) => {
    const key = `${categoryIndex}-${questionIndex}`;
    setOpenQuestions((prev) => ({ ...prev, [key]: !prev[key] }));
  };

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
        <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center">
          <h1 className="text-4xl md:text-6xl lg:text-7xl urw-bold text-white text-center px-4">
            {bannerTitle}
          </h1>
        </div>

        {/* Bottom Section with Divider and Breadcrumb */}
        <div className="absolute bottom-0 left-0 right-0 pb-8">
          <div className="w-full h-[1px] bg-white/30 mb-6"></div>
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

      {/* Main Content */}
      <section className="bg-white py-16 px-4 lg:px-8">
        <div className="max-w-5xl mx-auto">
          {/* Main Heading */}
          <h2 className="text-4xl md:text-5xl font-bold text-zinc-700 mb-6 urw-bold text-center">
            {content?.mainHeading || "Townhouse FAQs – Perth Buyers"}
          </h2>

          {/* Intro Text */}
          {content?.introText && (
            <p className="text-gray-700 leading-relaxed sentient-light text-base md:text-lg text-center mb-12 max-w-4xl mx-auto">
              {content.introText}
            </p>
          )}

          {/* Quick Answer Section */}
          {content?.quickAnswerHeading && (
            <div className="bg-gray-50 border-l-4 border-[#96796e] p-6 md:p-8 mb-12 rounded-r-lg">
              <h3 className="text-xl md:text-2xl font-bold text-zinc-700 mb-3 urw-bold">
                {content.quickAnswerHeading}
              </h3>
              {content.quickAnswerQuestion && (
                <p className="text-lg font-semibold text-zinc-600 mb-2">
                  {content.quickAnswerQuestion}
                </p>
              )}
              {content.quickAnswerText && (
                <p className="text-gray-700 sentient-light text-base md:text-lg leading-relaxed">
                  {content.quickAnswerText}
                </p>
              )}
            </div>
          )}

          {/* FAQ Categories */}
          {content?.faqCategories && content.faqCategories.length > 0 && (
            <div className="space-y-12">
              {content.faqCategories.map((category, categoryIndex) => (
                <div key={categoryIndex}>
                  <h3 className="text-2xl md:text-3xl font-bold text-zinc-700 mb-6 urw-bold">
                    {category.categoryTitle}
                  </h3>
                  <div className="space-y-4">
                    {category.questions?.map((question, questionIndex) => {
                      const key = `${categoryIndex}-${questionIndex}`;
                      const isOpen = openQuestions[key] || false;

                      return (
                        <div
                          key={questionIndex}
                          className="border border-gray-200 rounded-lg overflow-hidden"
                        >
                          <button
                            onClick={() => toggleQuestion(categoryIndex, questionIndex)}
                            className="w-full flex items-center justify-between p-4 md:p-5 bg-white hover:bg-gray-50 transition-colors text-left"
                          >
                            <span className="text-base md:text-lg font-semibold text-zinc-700 pr-4">
                              {question.question}
                            </span>
                            <svg
                              className={`w-5 h-5 text-[#96796e] flex-shrink-0 transition-transform duration-300 ${
                                isOpen ? "rotate-180" : ""
                              }`}
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M19 9l-7 7-7-7"
                              />
                            </svg>
                          </button>
                          {isOpen && (
                            <div className="px-4 md:px-5 pb-4 md:pb-5 bg-gray-50">
                              <p className="text-gray-700 sentient-light text-base md:text-lg leading-relaxed">
                                {question.answer}
                              </p>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* CTA Section */}
          {content?.ctaSection && (
            <div className="mt-16 bg-gradient-to-r from-[#96796e] to-[#7a6359] rounded-lg p-8 md:p-12 text-center text-white">
              {content.ctaSection.heading && (
                <h3 className="text-3xl md:text-4xl font-bold mb-2 urw-bold">
                  {content.ctaSection.heading}
                </h3>
              )}
              {content.ctaSection.subheading && (
                <p className="text-xl md:text-2xl mb-4 sentient-light">
                  {content.ctaSection.subheading}
                </p>
              )}
              {content.ctaSection.description && (
                <p className="text-base md:text-lg mb-8 sentient-light max-w-2xl mx-auto">
                  {content.ctaSection.description}
                </p>
              )}
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                {content.ctaSection.primaryButtonText && content.ctaSection.primaryButtonUrl && (
                  <Link
                    href={content.ctaSection.primaryButtonUrl}
                    className="inline-block px-8 py-3 bg-white text-[#96796e] font-semibold rounded-md hover:bg-gray-100 transition-colors"
                  >
                    {content.ctaSection.primaryButtonText}
                  </Link>
                )}
                {content.ctaSection.secondaryButtonText && content.ctaSection.secondaryButtonUrl && (
                  <Link
                    href={content.ctaSection.secondaryButtonUrl}
                    className="inline-block px-8 py-3 border-2 border-white text-white font-semibold rounded-md hover:bg-white/10 transition-colors"
                  >
                    {content.ctaSection.secondaryButtonText}
                  </Link>
                )}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
