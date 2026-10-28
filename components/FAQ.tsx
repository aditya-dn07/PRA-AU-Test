"use client";
import { getRichField } from "@/lib/rich-text";
import RichContent from "@/components/RichContent";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import faqData from "../data/faq.json";
import { getFAQSection, FAQSectionData } from "@/lib/faq-section";

interface FAQItem {
  id?: number | null;
  question: string;
  answer: string;
  answerRich?: import("sanity").PortableTextBlock[];
}

export interface FAQProps {
  page?: keyof typeof faqData;
  customTitle?: string;
  customQuestions?: FAQItem[];
  initialData?: FAQSectionData | null;
}

const FAQ: React.FC<FAQProps> = ({
  page = "general",
  customTitle,
  customQuestions,
  initialData,
}) => {
  const [expandedItem, setExpandedItem] = useState<number | null>(null);
  const [faqSection, setFAQSection] = useState<FAQSectionData | null>(
    initialData ?? null
  );

  useEffect(() => {
    if (initialData !== undefined) return;
    getFAQSection().then(setFAQSection).catch(console.error);
  }, [initialData]);

  // Determine which FAQs to display
  const getFAQItems = (): FAQItem[] => {
    // If customQuestions prop is provided, use it (for backward compatibility)
    if (customQuestions) {
      return customQuestions.map((q, i) => ({
        id: q.id ?? i + 1,
        question: q.question,
        answer: q.answer,
      answerRich: getRichField(q, "answer"),
      }));
    }

    // If Sanity data exists
    if (faqSection) {
      // If showAllFAQs is true, use all FAQs from general section
      if (faqSection.showAllFAQs) {
        return faqData.general.questions;
      }
      
      // If customFAQs exist, map them with IDs
      if (faqSection.customFAQs && faqSection.customFAQs.length > 0) {
        return faqSection.customFAQs.map((faq, index) => ({
          id: index + 1,
          question: faq.question,
          answer: faq.answer,
      answerRich: getRichField(faq, "answer"),
        }));
      }
    }

    // Fallback to page-based or general FAQs
    return faqData[page]?.questions || faqData.general.questions;
  };

  // Determine title
  const getTitle = (): string => {
    // If customTitle prop is provided, use it (for backward compatibility)
    if (customTitle) {
      return customTitle;
    }

    // If Sanity data exists and has title
    if (faqSection?.title) {
      return faqSection.title;
    }

    // Fallback to page-based or general title
    return faqData[page]?.title || faqData.general.title;
  };

  const faqItems: FAQItem[] = getFAQItems();
  const title = getTitle();

  const toggleExpanded = (id: number) => {
    setExpandedItem(expandedItem === id ? null : id);
  };

  return (
    <section className="pt-8 pb-16 md:py-16 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">
          {/* Left Column - Vertical Heading */}
          <div className="flex flex-col md:justify-start col-span-1">
            <motion.div 
              className="space-y-2"
              initial={{ x: -100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ 
                duration: 0.8, 
                ease: "easeOut",
                delay: 0.2 
              }}
            >
              <h2 className="text-4xl md:text-6xl font-bold md:mb-8 text-zinc-700 urw-bold">
                {title}
              </h2>
            </motion.div>
          </div>

          {/* Right Column - FAQ Items */}
          <div className="space-y-0 col-span-2">
            {faqItems.map((item, index) => (
              <div key={index}>
                <div
                  className="py-6 cursor-pointer group"
                  onClick={() => toggleExpanded(item.id ?? index)}
                  role="button"
                  tabIndex={0}
                  aria-expanded={expandedItem === (item.id ?? index)}
                  onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); toggleExpanded(item.id ?? index); } }}
                >
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-medium text-zinc-800 pr-8 urw-bold">
                      {item.question}
                    </h3>
                    <div className="flex-shrink-0">
                      <div
                        className={`w-6 h-6 transition-transform duration-200 ${
                          expandedItem === (item.id ?? index) ? "rotate-45" : ""
                        }`}
                      >
                        <Image
                          src="/plus.svg"
                          alt="Expand"
                          width={24}
                          height={24}
                          className="text-zinc-800"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Answer */}
                <div
                  className={`overflow-hidden transition-all duration-300 ease-in-out ${
                    expandedItem === (item.id ?? index)
                      ? "max-h-[500px] opacity-100"
                      : "max-h-0 opacity-0"
                  }`}
                >
                  <div className="pb-6 pt-2">
                    <p className="text-zinc-700 leading-relaxed sentient-light md:text-[18px]">
                      {<RichContent value={getRichField(item, "answer")} fallback={item.answer} />}
                    </p>
                  </div>
                </div>

                {/* Divider */}
                {index < faqItems.length - 1 && (
                  <div className="border-t border-gray-200" />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;


// custom faq example

// import FAQ from "@/components/FAQ";

// const customQuestions = [
//   {
//     id: 1,
//     question: "What makes your townhouses special?",
//     answer: "Our townhouses feature modern design, energy efficiency, and premium finishes."
//   },
//   {
//     id: 2,
//     question: "Are pets allowed?",
//     answer: "Yes, we welcome pets in our townhouse developments."
//   }
// ];

// <FAQ 
//   customTitle="Townhouse FAQs" 
//   customQuestions={customQuestions} 
// />