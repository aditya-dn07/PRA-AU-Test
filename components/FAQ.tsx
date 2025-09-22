"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import faqData from "../data/faq.json";

interface FAQItem {
  id: number;
  question: string;
  answer: string;
}

interface FAQProps {
  page?: keyof typeof faqData;
  customTitle?: string;
  customQuestions?: FAQItem[];
}

const FAQ: React.FC<FAQProps> = ({ 
  page = "general", 
  customTitle, 
  customQuestions 
}) => {
  const [expandedItem, setExpandedItem] = useState<number | null>(null);

  // Get FAQ data based on page or use custom questions
  const faqItems: FAQItem[] = customQuestions || faqData[page]?.questions || faqData.general.questions;
  const title = customTitle || faqData[page]?.title || faqData.general.title;

  const toggleExpanded = (id: number) => {
    setExpandedItem(expandedItem === id ? null : id);
  };

  return (
    <section className="py-16 px-4 bg-white">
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
              <div key={item.id}>
                <div
                  className="py-6 cursor-pointer group"
                  onClick={() => toggleExpanded(item.id)}
                >
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-medium text-zinc-800 pr-8 urw-bold">
                      {item.question}
                    </h3>
                    <div className="flex-shrink-0">
                      <div
                        className={`w-6 h-6 transition-transform duration-200 ${
                          expandedItem === item.id ? "rotate-45" : ""
                        }`}
                      >
                        <Image
                          src="/plus.svg"
                          alt="Expand"
                          width={24}
                          height={24}
                          className="text-gray-800"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Answer */}
                <div
                  className={`overflow-hidden transition-all duration-300 ease-in-out ${
                    expandedItem === item.id
                      ? "max-h-[500px] opacity-100"
                      : "max-h-0 opacity-0"
                  }`}
                >
                  <div className="pb-6 pt-2">
                    <p className="text-zinc-700 leading-relaxed sentient-light md:text-[18px]">
                      {item.answer}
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