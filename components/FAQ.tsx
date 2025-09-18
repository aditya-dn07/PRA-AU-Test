"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";

interface FAQItem {
  id: number;
  question: string;
  answer: string;
}

const FAQ: React.FC = () => {
  const [expandedItem, setExpandedItem] = useState<number | null>(null);

  const faqItems: FAQItem[] = [
    {
      id: 1,
      question: "What is the process of buying a home with PRA Developments' Property Developers in Christchurch?",
      answer: "Buying a home with us is quite simple. Start by exploring the properties available on our website. When you find the perfect home that you are interested in, get in touch with us or our sales team to learn more about our existing and upcoming projects. Once you’ve selected a property, draft a sales agreement with our team. Have your solicitor review the agreement and recommend any necessary conditions. After fulfilling any additional requirements like finance or insurance, your solicitor will confirm the contract as unconditional. Submit the agreed deposit, and upon confirmation, you’ll be given the keys. A pre-settlement inspection can be arranged within three days of settlement.",
    },
    {
      id: 2,
      question: "How do PRA Developments build their properties?",
      answer: "As High End Property Developers, we at PRA Developments are dedicated to constructing properties that showcase modern designs, high-quality materials, and innovative techniques. Our thorough process ensures that each home is built to be both durable and stylish, incorporating energy-efficient solutions and smart technology. From the initial concept to the final details, we prioritise excellence and precision, creating homes that elevate your lifestyle.",
    },
    {
      id: 3,
      question: "How is PRA Developments different from other Property Developers in Christchurch?",
      answer: "PRA Developments stands out in Christchurch for its focus on contemporary design and sustainable building practices. We emphasise high-quality materials and energy-efficient solutions, aiming to create long term value for homeowners. Our developments often feature innovative layouts and modern amenities, catering to diverse needs. We also help guide our clients through every step of the process to ensure satisfaction.",
    },
    {
      id: 4,
      question: "How do PRA Developments' High End Property Developers keep the properties weather-tight?",
      answer: "To keep our homes weather-tight, our developers use high-quality, weather-resistant materials and advanced construction techniques. This includes installing effective insulation, weather-resistant membranes, and high-performance windows and doors. We ensure proper sealing and ventilation to prevent moisture ingress and thermal loss, creating a comfortable and energy-efficient living environment regardless of weather conditions.",
    },
    {
      id: 5,
      question: "What are the rental potentials of properties at PRA Developments?",
      answer: "With a rising population and high demand, rental properties in Christchurch offer great potential for investors. Factors like being near amenities, schools, and transportation can further boost rental yields. In popular neighbourhoods, rental returns are competitive, making it a lucrative market for investors seeking consistent income and property value growth.",
    },
    {
      id: 6,
      question: "What are the current real estate trends according to property developers in Christchurch?",
      answer: "Currently, Christchurch’s real estate market is experiencing steady demand with a focus on sustainable and modern properties. There’s a notable interest in new builds and eco-friendly homes. Urban areas are seeing growth in high-density housing, while suburban areas are appealing for families seeking more space. Overall, property values are stable, with a trend towards both luxury and affordable housing options.",
    },
  ];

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
                Frequently Asked Questions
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
