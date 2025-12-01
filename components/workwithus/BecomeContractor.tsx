"use client";

import React, { useState } from "react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import type { WorkWithUsBecomeContractorSection } from "@/lib/work-with-us-page";

interface ContractorFormData {
  companyName: string;
  trade: string;
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  city: string;
  teamSize: string;
  yearsTrading: string;
  healthSafetyPolicy: string;
  additionalNotes: string;
}

interface BecomeContractorProps {
  data?: WorkWithUsBecomeContractorSection | null;
}

const BecomeContractor: React.FC<BecomeContractorProps> = ({ data }) => {
  const [formData, setFormData] = useState<ContractorFormData>({
    companyName: "",
    trade: "",
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
    city: "",
    teamSize: "",
    yearsTrading: "",
    healthSafetyPolicy: "",
    additionalNotes: "",
  });

  const rightSectionRef = useRef(null);
  const isRightSectionInView = useInView(rightSectionRef, { once: true, margin: "-100px" });

  const heading = data?.title || "Become a Contractor";
  const description =
    data?.description ||
    "At PRA Developments we are continuously looking for dedicated and skilled builders and contractors to help us bring our visions to life. So, if you are a construction professional committed to excellence and quality, we invite you to register your company's interest with us. Please take a moment to complete the form below, and our team will get back to you soon.";
  const buttonText = data?.callToActionButtonText || "CALL NOW";

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    // Handle form submission here
  };

  return (
    <section className="py-16 px-4 bg-gray-100">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-[55%_45%] gap-12 lg:gap-16">
          {/* Left Column - Contractor Form */}
          <div className="bg-white py-8 px-6 md:px-16 shadow-sm order-2 lg:order-1">
            <h2 className="text-xl md:text-2xl font-bold mb-8 text-zinc-700 urw-bold">
              Apply Now
            </h2>

            <form onSubmit={handleSubmit} className="space-y-6 sentient-light">
              {/* Company Name and Trade Fields */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <input
                    type="text"
                    name="companyName"
                    value={formData.companyName}
                    onChange={handleInputChange}
                    placeholder="Name of Company*"
                    required
                    className="w-full px-0 py-2 border-0 border-b border-gray-300 focus:border-gray-500 focus:outline-none bg-transparent placeholder-gray-500"
                  />
                </div>
                <div>
                  <input
                    type="text"
                    name="trade"
                    value={formData.trade}
                    onChange={handleInputChange}
                    placeholder="What is your trade?*"
                    required
                    className="w-full px-0 py-2 border-0 border-b border-gray-300 focus:border-gray-500 focus:outline-none bg-transparent placeholder-gray-500"
                  />
                </div>
              </div>

              {/* First Name and Last Name Fields */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleInputChange}
                    placeholder="First Name*"
                    required
                    className="w-full px-0 py-2 border-0 border-b border-gray-300 focus:border-gray-500 focus:outline-none bg-transparent placeholder-gray-500"
                  />
                </div>
                <div>
                  <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleInputChange}
                    placeholder="Last Name*"
                    required
                    className="w-full px-0 py-2 border-0 border-b border-gray-300 focus:border-gray-500 focus:outline-none bg-transparent placeholder-gray-500"
                  />
                </div>
              </div>

              {/* Phone and Email Fields */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="Phone*"
                    required
                    className="w-full px-0 py-2 border-0 border-b border-gray-300 focus:border-gray-500 focus:outline-none bg-transparent placeholder-gray-500"
                  />
                </div>
                <div>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="Contact Email*"
                    required
                    className="w-full px-0 py-2 border-0 border-b border-gray-300 focus:border-gray-500 focus:outline-none bg-transparent placeholder-gray-500"
                  />
                </div>
              </div>

              {/* City Field */}
              <div>
                <input
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleInputChange}
                  placeholder="What city do you operate in?*"
                  required
                  className="w-full px-0 py-2 border-0 border-b border-gray-300 focus:border-gray-500 focus:outline-none bg-transparent placeholder-gray-500"
                />
              </div>

              {/* Team Size Field */}
              <div>
                <input
                  type="text"
                  name="teamSize"
                  value={formData.teamSize}
                  onChange={handleInputChange}
                  placeholder="What's your team size and current availability?*"
                  required
                  className="w-full px-0 py-2 border-0 border-b border-gray-300 focus:border-gray-500 focus:outline-none bg-transparent placeholder-gray-500"
                />
              </div>

              {/* Years Trading Field */}
              <div>
                <input
                  type="text"
                  name="yearsTrading"
                  value={formData.yearsTrading}
                  onChange={handleInputChange}
                  placeholder="How many years has the company been trading?"
                  className="w-full px-0 py-2 border-0 border-b border-gray-300 focus:border-gray-500 focus:outline-none bg-transparent placeholder-gray-500"
                />
              </div>

              {/* Health & Safety Policy Dropdown */}
              <div>
                <select
                  name="healthSafetyPolicy"
                  value={formData.healthSafetyPolicy}
                  onChange={handleInputChange}
                  className="w-full px-0 py-2 border-0 border-b border-gray-300 focus:border-gray-500 focus:outline-none bg-transparent text-gray-500 appearance-none"
                >
                  <option value="">Does your company have a Health & Safety Policy?</option>
                  <option value="yes">Yes</option>
                  <option value="no">No</option>
                  <option value="in-progress">In Progress</option>
                </select>
              </div>

              {/* Additional Notes Field */}
              <div>
                <textarea
                  name="additionalNotes"
                  value={formData.additionalNotes}
                  onChange={handleInputChange}
                  placeholder="Additional Notes"
                  rows={1}
                  className="w-full px-0 py-2 border-0 border-b border-gray-300 focus:border-gray-500 focus:outline-none bg-transparent placeholder-gray-500 resize-none"
                />
              </div>

              {/* Required Fields Note and Submit Button */}
              <div className="flex items-center justify-between">
                <p className="text-sm text-red-500">Field with * required</p>
                <button
                  type="submit"
                  className="bg-yellow-400 text-zinc-800 hover:text-white font-semibold py-3 px-6 rounded-full transition-colors duration-200 flex items-center justify-center urw-bold tracking-[0.1em] uppercase"
                >
                  SUBMIT
                  <svg
                    className="ml-2 w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </button>
              </div>
            </form>
          </div>

          {/* Right Column - Call to Action */}
          <div className="flex flex-col justify-start text-center order-1 lg:order-2">
            <div ref={rightSectionRef} className="space-y-6">
              {/* BECOME A CONTRACTOR Label */}
              {/* <motion.div 
                className="mb-6"
                initial={{ opacity: 0, y: 50 }}
                animate={isRightSectionInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                transition={{ duration: 0.6, delay: 0 }}
              >
                <h3 className="text-[12px] tracking-[0.2em] uppercase font-medium text-gray-900 urw-bold">
                  BECOME A CONTRACTOR
                  <span className="block h-1 w-20 bg-[#ffcb05] mt-2 mx-auto"></span>
                </h3>
              </motion.div> */}

              {/* Main Heading */}
              <motion.h2 
                className="text-4xl md:text-6xl font-bold mb-8 text-zinc-700 urw-bold md:text-left text-center"
                initial={{ opacity: 0, y: 50 }}
                animate={isRightSectionInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                {heading}
              </motion.h2>

              {/* Description */}
              <motion.p 
                className="text-zinc-700 leading-relaxed text-lg md:text-[22px] md:text-left text-center sentient-light"
                initial={{ opacity: 0, y: 50 }}
                animate={isRightSectionInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                {description}
              </motion.p>

              {/* Call Now Button */}
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={isRightSectionInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                transition={{ duration: 0.6, delay: 0.6 }}
              >
                <button className="bg-[#ffcb05] text-zinc-800 hover:text-white font-semibold py-3 px-8 rounded-full transition-colors duration-200 urw-bold tracking-[0.1em] uppercase">
                  {buttonText}
                </button>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BecomeContractor;
