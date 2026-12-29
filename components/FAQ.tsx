"use client";
import { getRichField } from "@/lib/rich-text";

import React, { useState, useEffect } from "react";
import FAQAccordion from "@/components/faqs/FAQAccordion";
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
          <div className="min-w-0 lg:col-span-2">
            <FAQAccordion entries={faqItems} />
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
