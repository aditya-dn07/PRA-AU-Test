"use client";

import React, { useState, useEffect, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import {
  getFAQPageData,
  type FAQPageData,
  type FAQQuestion,
  type PortableTextBlock,
} from "@/lib/faq-page";
import { getSanityImageUrl } from "@/lib/sanity-image";
import { getPageSEOSettings, type PageSEOSettings } from "@/lib/page-seo";
import PageStructuredData from "@/components/SEO/PageStructuredData";
import faqPageFallback from "@/data/faq-page.json";

interface FAQItem {
  id: number;
  question: string;
  answer: string | PortableTextBlock[];
}

function toFAQItems(faqs: FAQQuestion[] | undefined): FAQItem[] {
  if (!faqs || faqs.length === 0) return [];
  return faqs.map((q, i) => ({
    id: i + 1,
    question: q.question,
    answer: q.answer,
  }));
}

/** Render Sanity portable text (blocks with optional lists, bold, italic) */
function renderPortableText(blocks: unknown): React.ReactNode {
  if (!blocks || !Array.isArray(blocks)) return null;
  const listClass =
    "list-disc list-inside space-y-2 text-zinc-700 leading-relaxed sentient-light md:text-[18px] mb-3 ml-4";
  const paragraphClass =
    "text-zinc-700 leading-relaxed sentient-light md:text-[18px] mb-3 last:mb-0";

  const result: React.ReactNode[] = [];
  let listItems: Array<{ listItem: string; nodes: React.ReactNode }> = [];
  let currentList: "bullet" | "number" | null = null;

  function flushList() {
    if (listItems.length === 0) return;
    const ListTag = currentList === "number" ? "ol" : "ul";
    result.push(
      <ListTag key={`list-${result.length}`} className={listClass}>
        {listItems.map((item, i) => (
          <li key={i}>{item.nodes}</li>
        ))}
      </ListTag>
    );
    listItems = [];
    currentList = null;
  }

  function renderSpan(child: { _type?: string; text?: string; marks?: string[] }, key: number) {
    if (child._type !== "span" || child.text == null) return null;
    const marks = child.marks || [];
    const isBold = marks.includes("strong");
    const isItalic = marks.includes("em");
    let content: React.ReactNode = child.text;
    if (isBold && isItalic) content = <span className="font-bold italic">{child.text}</span>;
    else if (isBold) content = <span className="font-bold">{child.text}</span>;
    else if (isItalic) content = <span className="italic">{child.text}</span>;
    return <span key={key}>{content}</span>;
  }

  for (let i = 0; i < blocks.length; i++) {
    const block = blocks[i] as PortableTextBlock;
    if (block._type !== "block" || !block.children) continue;

    const listItem = block.listItem;
    if (listItem === "bullet" || listItem === "number") {
      if (listItem !== currentList) {
        flushList();
        currentList = listItem;
      }
      listItems.push({
        listItem,
        nodes: (
          <>
            {block.children.map((child, j) => renderSpan(child, j))}
          </>
        ),
      });
      continue;
    }

    flushList();
    result.push(
      <p key={block._key ?? i} className={paragraphClass}>
        {block.children.map((child, j) => renderSpan(child, j))}
      </p>
    );
  }
  flushList();
  return <>{result}</>;
}

export default function FAQsPage() {
  const [data, setData] = useState<FAQPageData | null>(null);
  const [seoSettings, setSeoSettings] = useState<PageSEOSettings | null>(null);
  const [expandedItem, setExpandedItem] = useState<number | null>(null);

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

  const faqItems: FAQItem[] = useMemo(() => {
    const fromSanity = data?.contentSection?.faqs;
    if (fromSanity && fromSanity.length > 0) {
      return toFAQItems(fromSanity);
    }
    const fromFallback = (faqPageFallback as { contentSection?: { faqs?: FAQQuestion[] } })
      .contentSection?.faqs;
    return toFAQItems(fromFallback);
  }, [data?.contentSection?.faqs]);

  const banner = data?.bannerSection;
  const title = banner?.title || "Frequently Asked Questions";
  const subtitle = "Have Questions?";
  const breadcrumbLabel = banner?.breadcrumbLabel || "FAQs";
  const sectionTitle = data?.contentSection?.mainHeading || "Questions";
  const backgroundImage =
    (banner?.backgroundImage && getSanityImageUrl(banner.backgroundImage)) ||
    "/footer/banner-bg.webp";

  const toggleExpanded = (id: number) => {
    setExpandedItem((prev) => (prev === id ? null : id));
  };

  return (
    <>
      <PageStructuredData structuredData={seoSettings?.structuredData} />
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-[50vh] md:h-[60vh] lg:h-[70vh] w-full overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src={backgroundImage}
            alt="FAQ Background"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-black/50" />
        </div>

        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center text-center text-white px-4">
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-4xl mx-auto"
          >
            <p className="text-lg md:text-2xl mb-4 sentient-light">
              {subtitle}
            </p>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 urw-bold text-[#ffcb05]">
              {title}
            </h1>
            <div className="w-20 h-1 bg-[#ffcb05] mx-auto" />
          </motion.div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 pb-6 md:pb-8 z-10">
          <div className="w-full h-[1px] bg-white/30 mb-4 md:mb-6" />
          <nav className="flex items-center justify-center space-x-2 text-white text-sm md:text-base">
            <Link href="/" className="block relative group">
              <span className="relative z-10">Home</span>
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-white transition-all duration-300 group-hover:w-full" />
            </Link>
            <span className="text-gray-300">/</span>
            <span className="text-[#ffcb05]">{breadcrumbLabel}</span>
          </nav>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 md:py-24 px-4 bg-white relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">
            <div className="flex flex-col md:justify-start col-span-1">
              <motion.div
                className="space-y-2"
                initial={{ x: -100, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{
                  duration: 0.8,
                  ease: "easeOut",
                  delay: 0.2,
                }}
              >
                <h2 className="text-4xl md:text-6xl font-bold md:mb-8 text-zinc-700 urw-bold">
                  {sectionTitle}
                </h2>
                <div className="w-20 h-1 bg-[#ffcb05] hidden md:block" />
              </motion.div>
            </div>

            <div className="space-y-0 col-span-2">
              {faqItems.length === 0 ? (
                <div className="py-6">
                  <p className="text-zinc-700 sentient-light">
                    No FAQs available. Please add FAQs in Sanity Studio.
                  </p>
                </div>
              ) : (
                faqItems.map((item, index) => (
                  <div key={item.id}>
                    <div
                      className="py-6 cursor-pointer group"
                      onClick={() => toggleExpanded(item.id)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          toggleExpanded(item.id);
                        }
                      }}
                      role="button"
                      tabIndex={0}
                      aria-expanded={expandedItem === item.id}
                    >
                      <div className="flex items-center justify-between">
                        <h3 className="text-lg md:text-xl font-medium text-zinc-800 pr-8 urw-bold group-hover:text-[#ffcb05] transition-colors">
                          {item.question}
                        </h3>
                        <div className="flex-shrink-0">
                          <div
                            className={`w-6 h-6 transition-all duration-200 ${
                              expandedItem === item.id
                                ? "rotate-45"
                                : "group-hover:scale-110"
                            }`}
                          >
                            <Image
                              src="/plus.svg"
                              alt={expandedItem === item.id ? "Collapse" : "Expand"}
                              width={24}
                              height={24}
                              className="filter brightness-0"
                            />
                          </div>
                        </div>
                      </div>
                    </div>

                    <div
                      className={`overflow-hidden transition-all duration-300 ease-in-out ${
                        expandedItem === item.id
                          ? "max-h-[1000px] opacity-100"
                          : "max-h-0 opacity-0"
                      }`}
                    >
                      <div className="pb-6 pt-2">
                        {typeof item.answer === "string" ? (
                          <p className="text-zinc-700 leading-relaxed sentient-light md:text-[18px]">
                            {item.answer}
                          </p>
                        ) : (
                          <div className="faq-answer-content">
                            {renderPortableText(item.answer)}
                          </div>
                        )}
                      </div>
                    </div>

                    {index < faqItems.length - 1 && (
                      <div className="border-t border-gray-200" />
                    )}
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
